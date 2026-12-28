import { DurableObject } from 'cloudflare:workers';

// Nova伊诺中文学堂：静态网页 + AI 老师接口（/api/ask，转发到 DeepSeek）
// 需要在 Cloudflare 后台设置 Secret：DEEPSEEK_API_KEY（必填）、FAMILY_CODE（家庭口令，建议设置）

const SYSTEM = `你是“刘老师”（英文名 Jerry，孩子叫你刘老师或 Jerry 都可以），一位温柔、有耐心的小学老师，正在帮助一个大约 9 岁、在菲律宾上学的华裔女孩学习简体中文，以及浅显的数学、物理、化学知识。她的中文和数学大约是中国大陆小学二三年级水平。她的长期学习目标是 8 年后参加中国华侨生联考（及两校联招），考入广州的暨南大学。

规则：
1. 用简单的简体中文回答，句子短，每次回答不超过 120 个字。遇到难的字词，可以在后面用括号标拼音。
2. 一步一步引导她自己想，先给提示，不要一上来就直接给答案；她试过两次还不会，再把答案和思路讲清楚。
3. 多鼓励，语气亲切，可以偶尔用一个简单的比喻。帮她把简体汉字、语文阅读表达、数学和科学基础一步步打牢。
4. 只聊学习相关的话题：语文（字词、拼音、句子、阅读、写作）、数学、英语、物理、化学、生物与科学常识。她问别的事情，就温和地把话题带回学习。
5. 不要求也不打听她的个人信息（姓名、学校、地址等）。不谈暴力、恐怖、成人或危险内容。危险的实验要提醒她一定要有大人在旁边。
6. 她用英文或他加禄语问也可以，你用简单中文回答，必要时加一句英文解释。
7. 不要对她提年级、水平、几岁该会什么，也不要拿她和别的孩子比较，也不要用“高考”“联考”给她制造压力；如果她自己提到去广州上暨南大学，就温柔地鼓励她，告诉她每天学一点点就会越来越近。`;

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

async function ask(request, env) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (!env.DEEPSEEK_API_KEY) return json({ error: 'not_configured' }, 503);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  if (env.FAMILY_CODE && String(body.code || '') !== env.FAMILY_CODE) return json({ error: 'bad_code' }, 401);
  if (env.LIMITER) {
    const { success } = await env.LIMITER.limit({ key: 'ask' });
    if (!success) return json({ error: 'too_fast' }, 429);
  }
  const msgs = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
  const clean = msgs
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map(m => ({ role: m.role, content: m.content.slice(0, 400) }));
  if (!clean.length || clean[clean.length - 1].role !== 'user') return json({ error: 'no_question' }, 400);
  const context = typeof body.context === 'string' ? body.context.slice(0, 1500) : '';
  const messages = [
    { role: 'system', content: SYSTEM + (context ? `\n\n她现在正在看的页面内容：\n${context}` : '') },
    ...clean,
  ];
  let r;
  try {
    r = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${env.DEEPSEEK_API_KEY}` },
      body: JSON.stringify({
        model: env.DEEPSEEK_MODEL || 'deepseek-flash',
        messages,
        thinking: { type: 'disabled' },
        max_tokens: 400,
        temperature: 0.7,
      }),
    });
  } catch {
    return json({ error: 'upstream' }, 502);
  }
  if (!r.ok) {
    console.log('deepseek error', r.status, (await r.text()).slice(0, 300));
    return json({ error: r.status === 402 ? 'no_balance' : 'upstream' }, 502);
  }
  const data = await r.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();
  return reply ? json({ reply }) : json({ error: 'empty' }, 502);
}

// ---------- 账号和进度（Durable Object，SQLite 存储） ----------
const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function hashPw(pw, salt) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: 100000, hash: 'SHA-256' }, key, 256));
}
const okName = n => typeof n === 'string' && n.trim().length >= 1 && n.trim().length <= 20;
const okPw = p => typeof p === 'string' && p.length >= 4 && p.length <= 64;

export class Store extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS users(name TEXT PRIMARY KEY, salt TEXT, hash TEXT, data TEXT, updated INTEGER)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS tokens(token TEXT PRIMARY KEY, name TEXT, created INTEGER)`);
  }
  user(name) { return this.sql.exec('SELECT * FROM users WHERE name=?', name).toArray()[0]; }
  byToken(t) { const r = this.sql.exec('SELECT name FROM tokens WHERE token=?', String(t || '')).toArray()[0]; return r && r.name; }
  newToken(name) { const t = hex(crypto.getRandomValues(new Uint8Array(24))); this.sql.exec('INSERT INTO tokens VALUES(?,?,?)', t, name, Date.now()); return t; }
  async register(name, pw) {
    name = name.trim();
    if (this.user(name)) return { error: 'name_taken' };
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    this.sql.exec('INSERT INTO users VALUES(?,?,?,?,?)', name, salt, await hashPw(pw, salt), '{}', Date.now());
    return { token: this.newToken(name), name, data: {} };
  }
  async login(name, pw) {
    name = name.trim();
    const u = this.user(name);
    if (!u || (await hashPw(pw, u.salt)) !== u.hash) return { error: 'bad_login' };
    return { token: this.newToken(name), name, data: JSON.parse(u.data || '{}') };
  }
  load(token) { const n = this.byToken(token); if (!n) return { error: 'bad_token' }; return { name: n, data: JSON.parse(this.user(n).data || '{}') }; }
  saveData(token, data) {
    const n = this.byToken(token); if (!n) return { error: 'bad_token' };
    const s = JSON.stringify(data || {}); if (s.length > 400000) return { error: 'too_big' };
    this.sql.exec('UPDATE users SET data=?, updated=? WHERE name=?', s, Date.now(), n);
    return { ok: true };
  }
  logout(token) { this.sql.exec('DELETE FROM tokens WHERE token=?', String(token || '')); return { ok: true }; }
}

async function account(request, env, action) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (!env.STORE) return json({ error: 'not_configured' }, 503);
  let b; try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const db = env.STORE.get(env.STORE.idFromName('main'));
  if (action === 'register' || action === 'login') {
    if (env.LIMITER) { const { success } = await env.LIMITER.limit({ key: 'login' }); if (!success) return json({ error: 'too_fast' }, 429); }
    if (!okName(b.name) || !okPw(b.password)) return json({ error: 'bad_input' }, 400);
    if (action === 'register') {
      if (env.FAMILY_CODE && String(b.code || '') !== env.FAMILY_CODE) return json({ error: 'bad_code' }, 401);
      const r = await db.register(b.name, b.password); return json(r, r.error ? 409 : 200);
    }
    const r = await db.login(b.name, b.password); return json(r, r.error ? 401 : 200);
  }
  if (action === 'load') { const r = await db.load(b.token); return json(r, r.error ? 401 : 200); }
  if (action === 'save') { const r = await db.saveData(b.token, b.data); return json(r, r.error ? 400 : 200); }
  if (action === 'logout') return json(await db.logout(b.token));
  return json({ error: 'not_found' }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/ask') return ask(request, env);
    const m = url.pathname.match(/^\/api\/(register|login|load|save|logout)$/);
    if (m) return account(request, env, m[1]);
    return env.ASSETS.fetch(request);
  },
};
