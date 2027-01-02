{
const S=window.STORIES;
const COL={'数学':'var(--math)','物理':'var(--phy)','化学':'var(--chem)'};
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- 图片 ---------- */
const T=(x,y,s,t,c='#fff',a='middle')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}" font-family="Arial,sans-serif" font-weight="bold">${t}</text>`;
const PIC={
s1:`<svg viewBox="0 0 300 160"><g fill="#7a4a1d">${[0,1,2].map(g=>[0,1,2,3].map(i=>`<ellipse cx="${55+g*95+(i%2)*22}" cy="${85+Math.floor(i/2)*30}" rx="10" ry="14"/>`).join('')).join('')}</g><g fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5">${[0,1,2].map(g=>`<rect x="${36+g*95}" y="62" width="62" height="70" rx="14"/>`).join('')}</g>${['哥哥','姐姐','弟弟'].map((n,g)=>T(67+g*95,152,15,n)).join('')}${T(150,36,24,'12 ÷ 3 = 4')}</svg>`,
s2:`<svg viewBox="0 0 300 160"><ellipse cx="90" cy="26" rx="60" ry="16" fill="#1b2240" opacity=".45"/><ellipse cx="220" cy="22" rx="50" ry="14" fill="#1b2240" opacity=".45"/><g fill="#1b2240">${[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>`<g transform="translate(${70+c*40} ${62+r*24})"><circle r="5"/><circle cx="8" r="4"/><circle cx="-8" r="6"/></g>`).join('')).join('')}</g>${T(28,110,17,'4行')}${T(150,155,17,'每行 5 只 · 5 × 4 = 20')}</svg>`,
s3:`<svg viewBox="0 0 300 160"><circle cx="50" cy="40" r="22" fill="#ffd23f"/><line x1="0" y1="130" x2="300" y2="130" stroke="#fff" stroke-width="3"/><g stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"><circle cx="140" cy="62" r="10" fill="#fff"/><line x1="140" y1="72" x2="140" y2="104"/><line x1="140" y1="104" x2="130" y2="130"/><line x1="140" y1="104" x2="150" y2="130"/><line x1="140" y1="82" x2="126" y2="96"/><line x1="140" y1="82" x2="154" y2="96"/></g><path d="M140 130 L270 138 L272 146 L140 134Z" fill="#1b2240" opacity=".6"/><line x1="58" y1="48" x2="135" y2="70" stroke="#ffd23f" stroke-dasharray="5 4" stroke-width="2"/>${T(230,122,16,'影子')}</svg>`,
s4:`<svg viewBox="0 0 300 160"><path d="M30 60 H270 L250 150 H50Z" fill="#bfe6ff"/><g transform="translate(100 52)"><ellipse rx="22" ry="12" fill="#ffd23f"/><circle cx="16" cy="-12" r="9" fill="#ffd23f"/><path d="M24 -12 l9 3 -9 3z" fill="#ff5a36"/></g><rect x="170" y="48" width="50" height="16" rx="4" fill="#b07a3d"/><g transform="translate(110 132) rotate(-12)"><rect width="34" height="5" fill="#666"/><rect x="-4" y="-3" width="6" height="11" fill="#666"/></g><ellipse cx="200" cy="138" rx="16" ry="10" fill="#888"/>${T(100,30,15,'浮 ↑')}${T(160,122,15,'沉 ↓','#1b2240')}</svg>`,
s5:`<svg viewBox="0 0 300 160"><circle cx="40" cy="36" r="20" fill="#ffd23f"/><g fill="#fff"><circle cx="200" cy="34" r="18"/><circle cx="225" cy="28" r="22"/><circle cx="250" cy="36" r="16"/><rect x="190" y="34" width="70" height="18" rx="9"/></g><g fill="#bfe6ff">${[0,1,2,3].map(i=>`<path d="M${205+i*15} ${66+(i%2)*12} q4 8 0 12 q-4 -4 0 -12z"/>`).join('')}</g><ellipse cx="110" cy="138" rx="80" ry="14" fill="#bfe6ff"/><g fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"><path d="M110 120 Q120 70 180 50"/></g>${T(125,80,14,'水蒸气↑')}${T(110,143,14,'池塘','#1b2240')}${T(262,100,14,'雨↓')}</svg>`,
s6:`<svg viewBox="0 0 300 160"><path d="M120 150 L130 80 H170 L180 150Z" fill="#fff" opacity=".9"/><rect x="132" y="66" width="36" height="16" rx="4" fill="#fff" opacity=".9"/><path d="M124 150 L130 112 H170 L176 150Z" fill="#ff5a36"/><g fill="#ff5a36" opacity=".9">${[[150,50,10],[136,34,7],[164,30,8],[150,16,6],[124,54,6],[178,52,7],[142,62,5],[160,60,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${T(60,110,15,'小苏打')}${T(240,110,15,'白醋')}</svg>`,
s7:`<svg viewBox="0 0 300 160"><circle cx="150" cy="80" r="66" fill="#fff"/><circle cx="150" cy="80" r="66" fill="none" stroke="#1b2240" stroke-width="5"/>${[...Array(12)].map((_,i)=>{const a=(i+1)*Math.PI/6-Math.PI/2;return T(150+Math.cos(a)*52,85+Math.sin(a)*52,14,i+1,'#1b2240')}).join('')}<line x1="150" y1="80" x2="${150+Math.cos(25/60*2*Math.PI-Math.PI/2)*48}" y2="${80+Math.sin(25/60*2*Math.PI-Math.PI/2)*48}" stroke="#ff5a36" stroke-width="4" stroke-linecap="round"/><line x1="150" y1="80" x2="${150+Math.cos((7+25/60)/12*2*Math.PI-Math.PI/2)*30}" y2="${80+Math.sin((7+25/60)/12*2*Math.PI-Math.PI/2)*30}" stroke="#1b2240" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="80" r="5" fill="#1b2240"/>${T(258,40,15,'7:25')}</svg>`,
s8:`<svg viewBox="0 0 300 160"><rect x="95" y="25" width="110" height="110" fill="#9be38f" stroke="#7a4a1d" stroke-width="6" stroke-dasharray="4 6"/><g fill="#ff5a36">${[[150,80,8],[130,65,5],[170,95,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${T(150,18,15,'5 米')}${T(150,155,15,'5 米')}${T(70,85,15,'5 米')}${T(232,85,15,'5 米')}</svg>`,
s9:`<svg viewBox="0 0 300 160"><rect x="70" y="70" width="160" height="70" rx="8" fill="#b07a3d"/><ellipse cx="150" cy="105" rx="30" ry="18" fill="#5a3a16"/><path d="M70 85 Q150 60 230 85" stroke="#ffd23f" stroke-width="4" fill="none"/><path d="M70 85 Q150 110 230 85" stroke="#ffd23f" stroke-width="2" fill="none" opacity=".6"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M120 40 q10 -10 20 0"/><path d="M110 28 q20 -18 40 0"/><path d="M160 40 q10 -10 20 0"/></g>${T(240,40,16,'嗡嗡')}</svg>`,
s10:`<svg viewBox="0 0 300 160"><path d="M80 30 A50 50 0 0 0 80 130" fill="none" stroke="#ff5a36" stroke-width="26"/><rect x="80" y="17" width="40" height="26" fill="#ff5a36"/><rect x="80" y="117" width="40" height="26" fill="#2f7df6"/>${T(100,36,14,'N')}${T(100,136,14,'S')}<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><rect x="140" y="22" width="40" height="16" rx="8"/><rect x="140" y="122" width="40" height="16" rx="8"/><rect x="190" y="22" width="40" height="16" rx="8"/></g>${T(240,90,15,'回形针')}</svg>`,
s11:`<svg viewBox="0 0 300 160"><path d="M100 30 L110 145 H190 L200 30Z" fill="#fff" opacity=".9"/><path d="M103 60 L110 145 H190 L197 60Z" fill="#bfe6ff"/><g fill="#fff">${[...Array(18)].map((_,i)=>`<circle cx="${118+(i*37)%66}" cy="${72+(i*23)%64}" r="2.5"/>`).join('')}</g><line x1="180" y1="15" x2="150" y2="120" stroke="#7a4a1d" stroke-width="6" stroke-linecap="round"/>${T(250,70,15,'糖')}${T(250,95,13,'不见了?')}</svg>`,
s13:`<svg viewBox="0 0 300 160"><path d="M150 40 L150 130 M90 130 H210" stroke="#fff" stroke-width="5"/><path d="M60 60 H240" stroke="#fff" stroke-width="5"/><path d="M60 60 L40 100 H80Z M240 60 L220 100 H260Z" fill="#fff" opacity=".85"/>${T(60,94,16,'3x+4','#1b2240')}${T(240,94,18,'25','#1b2240')}${T(150,155,16,'x = 7')}</svg>`,
s14:`<svg viewBox="0 0 300 160">${['#ff3b30','#ff9500','#ffcc00','#34c759','#00c7be','#007aff','#af52de'].map((c,i)=>`<path d="M${30+i*8} 150 A${120-i*8} ${120-i*8} 0 0 1 ${270-i*8} 150" fill="none" stroke="${c}" stroke-width="8"/>`).join('')}<circle cx="262" cy="30" r="16" fill="#ffd23f"/></svg>`,
s15:`<svg viewBox="0 0 300 160"><circle cx="40" cy="80" r="22" fill="#ffd23f"/><path d="M62 80 L130 80" stroke="#ffd23f" stroke-width="3" stroke-dasharray="6 5"/><circle cx="190" cy="80" r="55" fill="#1b2240"/><path d="M190 25 A55 55 0 0 0 190 135Z" fill="#9be38f"/><line x1="175" y1="18" x2="205" y2="142" stroke="#fff" stroke-width="2"/>${T(160,84,13,'白天','#1b2240')}${T(220,84,13,'黑夜')}</svg>`,
s16:`<svg viewBox="0 0 300 160"><rect x="70" y="30" width="160" height="100" rx="12" fill="#fff"/><circle cx="110" cy="80" r="26" fill="#ff5a36"/>${T(110,88,22,'8折')}${T(185,70,18,'150 元','#888')}<line x1="150" y1="64" x2="220" y2="64" stroke="#888" stroke-width="2"/>${T(185,105,24,'120 元','#1b2240')}</svg>`,
s17:`<svg viewBox="0 0 300 160"><path d="M40 115 L260 75" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M150 95 L130 140 H170Z" fill="#1b2240"/><circle cx="70" cy="90" r="16" fill="#ffd23f"/><circle cx="185" cy="60" r="22" fill="#ffd23f"/>${T(70,60,13,'妮妮')}${T(185,28,13,'爸爸')}${T(150,155,13,'支点')}</svg>`,
s18:`<svg viewBox="0 0 300 160">${[['#ff7eb6','酸'],['#7b4dff','中'],['#2ec4b6','碱']].map(([c,t],i)=>`<path d="M${50+i*80} 50 L${56+i*80} 140 H${104+i*80} L${110+i*80} 50Z" fill="#fff" opacity=".9"/><path d="M${53+i*80} 80 L${56+i*80} 140 H${104+i*80} L${107+i*80} 80Z" fill="${c}"/>${T(80+i*80,40,16,t)}`).join('')}</svg>`,
s12:`<svg viewBox="0 0 300 160"><rect x="40" y="70" width="170" height="16" rx="3" fill="#9aa0a6"/><path d="M210 70 L250 78 L210 86Z" fill="#9aa0a6"/><rect x="30" y="58" width="12" height="40" rx="3" fill="#9aa0a6"/><g fill="#a0461e">${[[70,74,6],[95,80,8],[120,72,5],[150,79,7],[180,75,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${T(110,125,16,'铁 + 水 + 氧气 → 铁锈')}</svg>`
};
const TEACHER=`<svg viewBox="0 0 80 80" class="tav" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="#ffd23f"/><circle cx="40" cy="44" r="22" fill="#ffd9b3"/><path d="M18 40 Q20 16 40 16 Q60 16 62 40 Q56 26 40 26 Q24 26 18 40Z" fill="#3a2a1a"/><g fill="none" stroke="#1b2240" stroke-width="2.5"><circle cx="31" cy="44" r="6"/><circle cx="49" cy="44" r="6"/><line x1="37" y1="44" x2="43" y2="44"/></g><path d="M32 56 Q40 62 48 56" stroke="#e0412a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const teach=(html,id='')=>`<div class="teacher"${id?` id="${id}"`:''}>${TEACHER}<div class="bub"><b>刘老师</b>${html}</div></div>`;

/* ---------- 存储 ---------- */
const KEY='ywkx-v2';
let P={st:{},ls:{},done:{},math:{r:0,t:0},words:{r:0,t:0}};
try{Object.assign(P,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
P.ls=P.ls||{};P.done=P.done||{};P.ex=P.ex||{};P.read=P.read||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}window.__sync&&window.__sync()};
const starsOf=s=>{const a=P.st[s.id]||{};return s.qs.filter((q,i)=>a[i]&&a[i].first===q[2]).length};
const totalQ=S.reduce((n,s)=>n+s.qs.length,0);
const total=()=>S.reduce((n,s)=>n+starsOf(s),0);

/* ---------- 朗读 ---------- */
/* 只用普通话男声：优先 zh-CN（其次 zh-TW）男声，排除粤语 */
let VOICE=null,VOICE_MALE=false;
const MALE_V=/Yunxi|Yunjian|Yunyang|Yunze|Yunhao|Yunfeng|Kangkang|Yunjhe|Zhiwei|Binbin|Bobo|Li-?mu|Yu-?shu|Reed|Eddy|Rocko|Grandpa|Male|男|云希|云健|云扬|云泽|康康|彬彬|波波/i;
const FEM_V=/Xiaoxiao|Xiaoyi|Xiaohan|Xiaomo|Xiaoxuan|Xiaorui|Xiaoshuang|Xiaoyan|Ting-?ting|Huihui|Yaoyao|Lili|Mei-?jia|Flo|Sandy|Shelley|Grandma|Female|女|晓晓|晓伊|婷婷|慧慧|瑶瑶/i;
function pickVoice(){try{const vs=speechSynthesis.getVoices();if(!vs.length)return;
  const yue=v=>/HK|yue|Cantonese|粤|粵|廣東|广东|Sin-?ji|Aasing|Hiu|Wan ?Lung/i.test(v.lang+' '+v.name);
  const zh=vs.filter(v=>/^(zh|cmn)/i.test(v.lang.replace('_','-'))&&!yue(v));
  const score=v=>(MALE_V.test(v.name)?30:0)-(FEM_V.test(v.name)?15:0)+(/zh-CN|cmn-Hans|zh-Hans/i.test(v.lang.replace('_','-'))?10:0)+(/普通话|Mandarin|Natural|Online|Google/i.test(v.name)?2:0)+(v.localService?1:0);
  zh.sort((a,b)=>score(b)-score(a));VOICE=zh[0]||null;VOICE_MALE=!!(VOICE&&MALE_V.test(VOICE.name))}catch(e){}}
try{pickVoice();speechSynthesis.addEventListener('voiceschanged',pickVoice)}catch(e){}
/* iPhone/iPad 需要先点一下才能朗读：第一次点击时“解锁”语音 */
addEventListener('pointerdown',function un(){try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}removeEventListener('pointerdown',un,true)},true);
function say(t){try{const u=new SpeechSynthesisUtterance(t);if(!VOICE)pickVoice();if(VOICE){u.voice=VOICE;u.lang=VOICE.lang}else u.lang='zh-CN';u.rate=.88;u.pitch=VOICE_MALE?1:.78;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
const plain=t=>t.replace(/<[^>]+>/g,'').replace(/[\[\]🕰️🌟▶📚]/g,'').replace(/&gt;/g,'大于').replace(/&lt;/g,'小于').replace(/&amp;/g,'和');

const app=$('app');
let filter='全部';
let CTX='首页';
const para=(t,s)=>t.replace(/\[([^\]]+)\]/g,(m,w)=>{const x=s.words.find(v=>v[0]===w);return `<mark data-say="${w}"><ruby>${w}<rt>${x?x[1]:''}</rt></ruby></mark>`});
const bindSay=root=>root.querySelectorAll('[data-say]').forEach(e=>e.onclick=()=>say(e.dataset.say));

/* ---------- 首页 ---------- */
function order(lv){const L=LS.filter(l=>l.lv===lv);const by=k=>L.filter(l=>l.sub===k);const y=by('语文'),m=by('数学'),k=by('科学'),e=by('英语'),b=by('生物'),out=[];for(let i=0;i<Math.max(y.length,m.length,k.length,e.length,b.length);i++){if(y[i])out.push(y[i]);if(m[i])out.push(m[i]);if(k[i])out.push(k[i]);if(e[i])out.push(e[i]);if(b[i])out.push(b[i])}return out}
const LVS=()=>[...new Set(LS.map(l=>l.lv))].sort((a,b)=>a-b);
function path(){return LVS().flatMap(order)}
function home(){
  CTX='目录页：她正在选择要学的课。';
  const all=path(),nx=all.find(l=>!P.done[l.id]);
  app.innerHTML=`<header class="hero"><div class="wrap"><div><h1>Nova伊诺中文学堂</h1><p>跟着刘老师，从第 1 级一路学到第 12 级，涵盖语文、数学、英语、科学与生物。每一课先听老师讲、再跟老师一起做例题、最后自己试一试；还有课外阅读馆、打字和小游戏陪你稳步成长。</p><a class="cont alt2" href="#reading">课外阅读馆</a> <a class="cont alt2" href="#exams">考卷中心</a> <a class="cont alt2" href="#roadmap">学习路线</a> <a class="cont alt2" href="#notes">复习本</a> <a class="cont alt2" href="#games">玩小游戏</a> <a class="cont alt2" href="#typing-sec">学打字</a> <span class="stars">已学完 ${all.filter(l=>P.done[l.id]).length} / ${all.length} 课</span>${nx?`<p style="margin:16px 0 0"><a class="cont" href="#l-${nx.id}">继续学习：第${nx.lv}级 · ${nx.t} →</a></p>`:''}</div>${teach('你好！我是刘老师，英文名叫 Jerry。从上往下，一课一课学就好。哪里不懂，就点右下角的“问刘老师”，可以打字，也可以按麦克风说话。')}</div></header>
  <main class="wrap"><nav class="lvjump" aria-label="快速跳转级别">${LVS().map(lv=>`<a href="#lv-${lv}">第${lv}级</a>`).join('')}</nav>
  <section class="lvsec" id="typing-sec"><h2 class="h2">辅助课 · 学打字 <small>${TY.filter((L,k)=>P.type[k+1]).length}/${TY.length}</small></h2><p class="note" style="margin-top:0">想在电脑上打中文？先学这一门。会了以后，随时可以回来玩打字游戏。</p>
    <ol class="path">${TY.map((L,k)=>`<li class="${P.type[k+1]?'ok':''}"><a href="#type-${k+1}" style="--c:#0f9b8e"><span class="num">${k+1}</span><span class="tag">打字</span><span class="pt">${L.t}</span><span class="st">${P.type[k+1]?'学会了 ✓':''}</span></a></li>`).join('')}
    <li><a href="#game-rain" style="--c:#0f9b8e"><span class="num">玩</span><span class="tag">游戏</span><span class="pt">字母雨</span></a></li><li><a href="#game-bubble" style="--c:#0f9b8e"><span class="num">玩</span><span class="tag">游戏</span><span class="pt">拼音泡泡</span></a></li></ol></section>
  ${LVS().map(lv=>{const L=order(lv),d=L.filter(l=>P.done[l.id]).length,st=S.filter(x=>x.lv===lv);let n=0;
    return `<section class="lvsec" id="lv-${lv}"><h2 class="h2">第${lv}级 · ${LVN[lv]} <small>${d}/${L.length}</small></h2>
    <ol class="path">${L.map(l=>`<li class="${P.done[l.id]?'ok':''}${nx===l?' now':''}"><a href="#l-${l.id}" style="--c:${SUBC[l.sub]}"><span class="num">${++n}</span><span class="tag">${l.sub}</span><span class="pt">${l.t}</span><span class="st">${P.done[l.id]?'学完了 ✓':nx===l?'下一课':''}</span></a></li>`).join('')}
    ${st.length?`<li class="sep">选读故事</li>${st.map(x=>`<li class="opt"><a href="#${x.id}" style="--c:${COL[x.sub]}"><span class="num">读</span><span class="tag">${x.sub}</span><span class="pt">${x.title}</span><span class="st">${P.st[x.id]&&Object.keys(P.st[x.id]).length?'读过了':''}</span></a></li>`).join('')}`:''}
    <li class="sep">练一练（想练就练）</li>
    <li class="opt"><a href="#math-${lv}" style="--c:var(--math)"><span class="num">练</span><span class="tag">练习</span><span class="pt">口算练习：${EXG[lv].join('、')}</span></a></li>
    <li class="opt"><a href="#words-${lv}" style="--c:var(--red)"><span class="num">练</span><span class="tag">练习</span><span class="pt">字词练习：拼音、偏旁、组词、选词填空</span></a></li>
    <li class="opt"><a href="#notes-${lv}" style="--c:var(--blue)"><span class="num">记</span><span class="tag">复习</span><span class="pt">第${lv}级复习本：所有要点和例子</span></a></li>
    </ol>
    <details class="testme"><summary>这一级学完了，想做考卷测一测？（分科卷 + 综合期末卷，支持打印）</summary><p class="note" style="margin:6px 0 10px">不限时间。做完自动打分、错题逐道讲解，并列出需要回去复习的课；也可以去 <a href="#exams">考卷中心</a> 刷阶段综合大卷。</p><ol class="path">${EXS.map((sb,k)=>LS.some(l=>l.lv===lv&&l.sub===sb)?`<li class="opt"><a href="#exam-${lv}-${k}" style="--c:${SUBC[sb]}"><span class="num">卷</span><span class="tag">${sb}</span><span class="pt">第${lv}级${sb}单元卷</span><span class="st">${P.ex[lv+sb]!=null?'最高 '+P.ex[lv+sb]+' 分':''}</span></a></li>`:'').join('')}<li class="opt"><a href="#exam-${lv}-all" style="--c:var(--navy)"><span class="num">综</span><span class="tag">综合卷</span><span class="pt">第${lv}级全科综合期末卷</span><span class="st">${P.ex[lv+'全科综合']!=null?'最高 '+P.ex[lv+'全科综合']+' 分':''}</span></a></li></ol></details>
    </section>`}).join('')}
  <section class="lvsec" id="games"><h2 class="h2">玩一玩</h2><p>学累了？来玩个小游戏，也能长本领。</p>
  <div class="tiles">${Object.entries(GAMES).map(([k,g])=>`<a class="tile" href="#game-${k}" style="--c:${g.c}"><span class="big fun">${g.t}</span><span>${g.d}${g.best()?`<br><small>${g.best()}</small>`:''}</span></a>`).join('')}</div></section>
  <p class="note">点黄色的词可以听发音，拼音可以在顶上开关。</p></main>`;
}

/* ---------- 故事页 ---------- */
function story(s){
  const i=S.indexOf(s),L=s.lesson;
  CTX=`故事《${s.title}》（${s.sub}）：${plain(s.text.join(''))}\n老师小课「${L.t}」：${L.pts.join(' ')}\n题目：${s.qs.map((q,k)=>(k+1)+'. '+q[0]+' 选项：'+q[1].join('/')).join('；')}`;
  const lessonHtml=`<p class="lt">${L.t}</p><ol>${L.pts.map(p=>`<li>${p}</li>`).join('')}</ol><p class="try">试一试：${L.try}</p><button class="alt sm" id="sayL">听老师讲</button>`;
  app.innerHTML=`<main class="wrap" style="--c:${COL[s.sub]}"><div class="story">
  <section><div class="pane"><div class="pic">${PIC[s.id]}</div><span class="tag">${s.sub}</span><h2>${s.title}</h2>
  <div class="row"><button class="go" id="read">读给我听</button><button class="alt" id="stop">停一停</button></div>
  <div class="text">${s.text.map(t=>`<p>${para(t,s)}</p>`).join('')}</div></div>
  <div class="pane" style="margin-top:18px"><h3 class="sec">刘老师小课</h3>${teach(lessonHtml)}</div></section>
  <aside><div class="pane"><h3 class="sec">生词卡</h3><div class="words">${s.words.map(w=>`<button class="word" data-say="${w[0]}"><span class="py">${w[1]}</span><span class="hz">${w[0]}</span><span class="en">${w[2]}</span></button>`).join('')}</div>
  <h3 class="sec">会写的字</h3><div class="zis">${s.zi.map(zCard).join('')}</div>
  <h3 class="sec">想一想</h3><div id="qs"></div></div></aside></div>
  <div class="nav"><a href="#lv-${s.lv}">← 回到目录</a></div></main>`;
  $('read').onclick=()=>say(s.title+'。'+plain(s.text.join('')));
  $('stop').onclick=hush;
  $('sayL').onclick=()=>say(L.t+'。'+L.pts.join('')+'试一试：'+L.try);
  bindSay(app);quiz(s);scrollTo(0,0);
}
const zCard=z=>`<button class="zi" data-say="${z[0]}"><span class="py">${z[1]}</span><span class="hz">${z[0]}</span><span class="info">偏旁：${z[2]}<br>${z[3]}</span></button>`;

function quiz(s){
  const a=P.st[s.id]||(P.st[s.id]={});
  const box=$('qs');
  box.innerHTML=s.qs.map((q,i)=>{const st=a[i];return `<div class="q"><p>${i+1}. ${q[0]}</p><div class="opts">${q[1].map((o,j)=>{let c='';if(st&&st.last===j)c=j===q[2]?'right':'wrong';if(st&&st.solved&&j===q[2])c='right';return `<button data-q="${i}" data-o="${j}" class="${c}">${'ABC'[j]}. ${o}</button>`}).join('')}</div>${st?(st.solved?`<div class="fb ok">答对了！${q[3]}</div>`:teach(`“${q[1][st.last]}”不对哦。老师告诉你：${q[3]}<br>再回到故事里找一找，然后选一次。`)):''}</div>`}).join('')
  +(s.qs.every((q,i)=>a[i]&&a[i].solved)?`<div class="done fun">这篇得到 ${starsOf(s)} / ${s.qs.length} 颗星<br><button class="alt" id="redo" style="margin-top:8px">重新做</button></div>`:'');
  box.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.q,j=+b.dataset.o,q=s.qs[i];const st=a[i]||(a[i]={first:j});if(st.solved)return;st.last=j;if(j===q[2]){st.solved=true;say('答对了')}save();quiz(s)});
  const r=$('redo');if(r)r.onclick=()=>{P.st[s.id]={};save();quiz(s)};
}

/* ---------- 数字工具 ---------- */
const D='零一二三四五六七八九';
function cn(n){if(n<10)return D[n];if(n<20)return '十'+(n%10?D[n%10]:'');return D[Math.floor(n/10)]+'十'+(n%10?D[n%10]:'')}
function koujue(a,b){const s=Math.min(a,b),l=Math.max(a,b),p=a*b;return cn(s)+cn(l)+(p<10?'得':'')+(p===10?'一十':cn(p))}

/* ---------- 口算出题 ---------- */
const NAMES=['小明','小红','乐乐','妞妞','豆豆','小美'];
const THINGS=[['苹果','个'],['铅笔','支'],['贴纸','张'],['饼干','块'],['气球','个'],['故事书','本']];
const GEN={
'20以内加减':()=>{if(Math.random()<.5){const a=rnd(2,9),b=rnd(2,9);return{q:`${a} + ${b} = ?`,ans:[a+b],how:a+b>10?`凑十法：把 ${b} 分成 ${10-a} 和 ${b-(10-a)}，${a} + ${10-a} = 10，再加 ${b-(10-a)}，等于 ${a+b}。`:`${a} 再数 ${b} 个，就是 ${a+b}。`}}const a=rnd(11,18),b=rnd(2,9);if(b>a%10)return{q:`${a} − ${b} = ?`,ans:[a-b],how:`破十法：${a} 是 10 和 ${a-10}。先用 10 − ${b} = ${10-b}，再加上 ${a-10}，等于 ${a-b}。`};return{q:`${a} − ${b} = ?`,ans:[a-b],how:`个位 ${a%10} − ${b} = ${a%10-b}，再加上十，等于 ${a-b}。`}},
'100以内加减':()=>{if(Math.random()<.5){const a=rnd(12,68),b=rnd(11,99-a),o=a%10+b%10;return{q:`${a} + ${b} = ?`,ans:[a+b],how:`先算个位：${a%10} + ${b%10} = ${o}${o>=10?'，满十向十位进 1，个位写 '+(o-10):''}。再算十位：${Math.floor(a/10)} + ${Math.floor(b/10)}${o>=10?' + 1（进位）':''} = ${Math.floor(a/10)+Math.floor(b/10)+(o>=10?1:0)}。所以等于 ${a+b}。`}}const a=rnd(30,99),b=rnd(11,a-5),br=a%10<b%10;return{q:`${a} − ${b} = ?`,ans:[a-b],how:br?`个位 ${a%10} 不够减 ${b%10}，从十位借 1 当 10：${10+a%10} − ${b%10} = ${10+a%10-b%10}。十位借走 1 剩 ${Math.floor(a/10)-1}，${Math.floor(a/10)-1} − ${Math.floor(b/10)} = ${Math.floor(a/10)-1-Math.floor(b/10)}。所以等于 ${a-b}。`:`个位：${a%10} − ${b%10} = ${a%10-b%10}；十位：${Math.floor(a/10)} − ${Math.floor(b/10)} = ${Math.floor(a/10)-Math.floor(b/10)}。所以等于 ${a-b}。`}},
'乘法口诀':()=>{const a=rnd(2,9),b=rnd(2,9);return{q:`${a} × ${b} = ?`,ans:[a*b],how:`背口诀：“${koujue(a,b)}”，所以 ${a} × ${b} = ${a*b}。`}},
'除法':()=>{const b=rnd(2,9),c=rnd(2,9),a=b*c;return{q:`${a} ÷ ${b} = ?`,ans:[c],how:`想：几乘 ${b} 等于 ${a}？口诀“${koujue(b,c)}”，所以 ${a} ÷ ${b} = ${c}。`}},
'有余数的除法':()=>{const b=rnd(3,9),c=rnd(2,9),r=rnd(1,b-1),a=b*c+r;return{q:`${a} ÷ ${b} = ? …… ?`,ans:[c,r],labels:['商','余数'],how:`想 ${b} 的口诀，找最接近 ${a} 又不超过 ${a} 的数：${b} × ${c} = ${b*c}。${a} − ${b*c} = ${r}，所以商是 ${c}，余数是 ${r}。记住：余数一定比除数 ${b} 小。`}},
'认钟表':()=>{const h=rnd(1,12),m=pick([0,5,10,15,20,30,40,45,50]);const d=rnd(1,3);return{q:`现在是 ${h} 点${m?' '+m+' 分':'整'}，再过 ${d} 小时是几点？（只填几点）`,ans:[(h+d-1)%12+1],how:`分针不动，时针往后走 ${d} 大格：${h} + ${d} = ${h+d}${h+d>12?'，过了 12 点要减去 12，得 '+(h+d-12):''}。所以是 ${(h+d-1)%12+1} 点${m?' '+m+' 分':''}。`}},
'应用题':()=>{const n=pick(NAMES),[t,u]=pick(THINGS);const k=rnd(0,6);
  if(k===0){const a=rnd(12,45),b=rnd(8,30);return{q:`${n}有 ${a} ${u}${t}，妈妈又给了 ${b} ${u}，现在一共有多少${u}？`,ans:[a+b],how:`关键词“一共”：把两部分合起来，用加法。${a} + ${b} = ${a+b}（${u}）。`}}
  if(k===1){const a=rnd(30,80),b=rnd(8,a-10);return{q:`树上有 ${a} 只小鸟，飞走了 ${b} 只，还剩多少只？`,ans:[a-b],how:`关键词“飞走”“还剩”：从总数里去掉一部分，用减法。${a} − ${b} = ${a-b}（只）。`}}
  if(k===2){const a=rnd(3,9),b=rnd(2,9);return{q:`每盒有 ${a} ${u}${t}，${b} 盒一共有多少${u}？`,ans:[a*b],how:`“每盒 ${a} ${u}”，有 ${b} 盒，就是 ${b} 个 ${a} 相加，用乘法：${a} × ${b} = ${a*b}（${u}）。`}}
  if(k===3){const b=rnd(2,9),c=rnd(2,9);return{q:`${b*c} ${u}${t}平均分给 ${b} 个小朋友，每人分几${u}？`,ans:[c],how:`关键词“平均分”：用除法。${b*c} ÷ ${b} = ${c}（${u}）。口诀“${koujue(b,c)}”。`}}
  if(k===4){const a=rnd(10,40),b=rnd(3,20);return{q:`${n}有 ${a} 本书，哥哥比${n}多 ${b} 本，哥哥有多少本？`,ans:[a+b],how:`“比${n}多 ${b} 本”，哥哥的书 = ${n}的书 + 多的 ${b} 本：${a} + ${b} = ${a+b}（本）。`}}
  if(k===5){const a=rnd(20,60),b=rnd(5,18);return{q:`一根绳子长 ${a} 米，剪去 ${b} 米，还剩多少米？`,ans:[a-b],how:`“剪去”“还剩”用减法：${a} − ${b} = ${a-b}（米）。`}}
  const a=rnd(2,9);return{q:`一个正方形花坛，每条边长 ${a} 米，它的周长是多少米？`,ans:[a*4],how:`正方形有 4 条一样长的边，周长 = 边长 × 4：${a} × 4 = ${a*4}（米）。`}}
};
const r1=x=>Math.round(x*100)/100;
const ansTxt=c=>c.labels?c.labels.map((l,k)=>l+' '+c.ans[k]).join('，'):String(c.ans[0]);
Object.assign(GEN,{
'三位数乘一位数':()=>{const a=rnd(102,489),b=rnd(2,9);return{q:`${a} × ${b} = ?`,ans:[a*b],how:`竖式从个位乘起：${a%10} × ${b} = ${a%10*b}，满几十就向前一位进几；再乘十位、百位。结果是 ${a*b}。可以估一估：${a} 接近 ${Math.round(a/100)*100}，${Math.round(a/100)*100} × ${b} = ${Math.round(a/100)*100*b}，答案应该在它附近。`}},
'小数加减':()=>{const a=rnd(11,99)/10,b=rnd(11,99)/10;if(Math.random()<.5)return{q:`${a} + ${b} = ?`,ans:[r1(a+b)],how:`小数点对齐，从最低位算起：${a} + ${b} = ${r1(a+b)}。`};const x=Math.max(a,b),y=Math.min(a,b);return{q:`${x} − ${y} = ?`,ans:[r1(x-y)],how:`小数点对齐，从最低位算起，不够减就退位：${x} − ${y} = ${r1(x-y)}。`}},
'小数乘法':()=>{const a=rnd(11,59)/10,b=rnd(2,9);return{q:`${a} × ${b} = ?`,ans:[r1(a*b)],how:`先按整数算：${Math.round(a*10)} × ${b} = ${Math.round(a*10)*b}。${a} 有一位小数，所以积也点一位小数：${r1(a*b)}。`}},
'解方程':()=>{const x=rnd(2,20),a=rnd(2,9);if(Math.random()<.5)return{q:`${a}x = ${a*x}，x = ?`,ans:[x],how:`等号两边同时除以 ${a}：x = ${a*x} ÷ ${a} = ${x}。检验：${a} × ${x} = ${a*x}。`};const b=rnd(3,30);return{q:`x + ${b} = ${x+b}，x = ?`,ans:[x],how:`等号两边同时减去 ${b}：x = ${x+b} − ${b} = ${x}。`}},
'百分数':()=>{const n=pick([40,60,80,120,200,300,500]),p=pick([10,20,25,50,75]);return{q:`${n} 的 ${p}% 是多少？`,ans:[r1(n*p/100)],how:`求一个数的百分之几，用乘法：${n} × ${p}% = ${n} × ${p/100} = ${r1(n*p/100)}。`}},
'圆的周长':()=>{const r=rnd(1,10);return{q:`半径 ${r} 厘米的圆，周长是多少厘米？（π 取 3.14）`,ans:[r1(6.28*r)],how:`C = 2πr = 2 × 3.14 × ${r} = ${r1(6.28*r)}（厘米）。`}},
'圆的面积':()=>{const r=rnd(1,10);return{q:`半径 ${r} 米的圆，面积是多少平方米？（π 取 3.14）`,ans:[r1(3.14*r*r)],how:`S = πr² = 3.14 × ${r} × ${r} = ${r1(3.14*r*r)}（平方米）。`}}
});
const sg=n=>n<0?`(${n})`:String(n);
Object.assign(GEN,{
'有理数运算':()=>{const a=rnd(-20,20),b=rnd(-20,20),k=rnd(0,2);if(k===0)return{q:`${a} + ${sg(b)} = ?`,ans:[a+b],neg:1,how:`${b<0?`加上一个负数，等于减去它的绝对值：${a} + ${sg(b)} = ${a} − ${-b}`:`${a} + ${b}`} = ${a+b}。同号相加取相同符号，异号相加用大的绝对值减小的，取绝对值大的那个数的符号。`};if(k===1)return{q:`${a} − ${sg(b)} = ?`,ans:[a-b],neg:1,how:`减去一个数，等于加上它的相反数：${a} − ${sg(b)} = ${a} + ${sg(-b)} = ${a-b}。`};const x=rnd(-9,9),y=rnd(-9,9);return{q:`${sg(x)} × ${sg(y)} = ?`,ans:[x*y],neg:1,how:`先算绝对值：${Math.abs(x)} × ${Math.abs(y)} = ${Math.abs(x*y)}。再定符号：同号得正，异号得负。所以等于 ${x*y}。`}},
'一元一次方程':()=>{const x=rnd(-10,12),a=pick([2,3,4,5,-2,-3]),b=rnd(-15,15),c=a*x+b;return{q:`${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${c}，x = ?`,ans:[x],neg:1,how:`移项：把 ${b<0?'−':'+'}${Math.abs(b)} 移到右边要变号，${a}x = ${c} ${b<0?'+':'−'} ${Math.abs(b)} = ${c-b}。系数化为 1：两边同时除以 ${a}，x = ${x}。`}},
'乘方和平方根':()=>{const n=rnd(2,20);if(Math.random()<.5)return{q:`${n}² = ?`,ans:[n*n],how:`${n}² 表示 ${n} × ${n} = ${n*n}。`};return{q:`√${n*n} = ?`,ans:[n],how:`想：哪个正数的平方等于 ${n*n}？${n} × ${n} = ${n*n}，所以 √${n*n} = ${n}。`}},
'勾股定理':()=>{const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[7,24,25]]);if(Math.random()<.5)return{q:`直角三角形两条直角边是 ${a} 和 ${b}，斜边是多少？`,ans:[c],how:`勾股定理：斜边² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}，所以斜边 = √${c*c} = ${c}。`};return{q:`直角三角形斜边是 ${c}，一条直角边是 ${a}，另一条直角边是多少？`,ans:[b],how:`另一条直角边² = ${c}² − ${a}² = ${c*c} − ${a*a} = ${b*b}，所以它等于 √${b*b} = ${b}。`}},
'一次函数':()=>{const k=pick([-3,-2,2,3,4]),b=rnd(-6,6),x=rnd(-5,6);return{q:`一次函数 y = ${k}x ${b<0?'−':'+'} ${Math.abs(b)}，当 x = ${x} 时，y = ?`,ans:[k*x+b],neg:1,how:`把 x = ${x} 代进去：y = ${k} × ${sg(x)} ${b<0?'−':'+'} ${Math.abs(b)} = ${k*x} ${b<0?'−':'+'} ${Math.abs(b)} = ${k*x+b}。`}},
'一元二次方程':()=>{let p=rnd(-6,6),q=rnd(-6,6);if(p===q)q=p+rnd(1,4);const lo=Math.min(p,q),hi=Math.max(p,q),B=-(p+q),C=p*q;const t=(v,x)=>v===0?'':` ${v<0?'−':'+'} ${Math.abs(v)===1&&x?'':Math.abs(v)}${x}`;const f=v=>v===0?'x':`(x${t(-v,'')})`;return{q:`解方程 x²${t(B,'x')}${t(C,'')} = 0`,ans:[lo,hi],labels:['较小的根','较大的根'],neg:1,how:`因式分解：找两个数，它们的乘积是 ${C}，和是 ${B}，这两个数是 ${-lo} 和 ${-hi}。方程化成 ${f(lo)}${f(hi)} = 0，所以 x = ${lo} 或 x = ${hi}。`}},
'对数运算':()=>{const [b,e]=pick([[2,2],[2,3],[2,4],[2,5],[3,2],[3,3],[5,2],[10,2],[10,3]]);const N=Math.pow(b,e);return{q:`${b===10?'lg ':'log'+({2:'₂',3:'₃',5:'₅'}[b]||b)}${N} = ?`,ans:[e],how:`想：${b} 的几次方等于 ${N}？因为 ${b} 的 ${e} 次方等于 ${N}，所以答案是 ${e}。`}},
'向量数量积':()=>{const x1=rnd(-4,5),y1=rnd(-4,5),x2=rnd(-4,5),y2=rnd(-4,5);return{q:`已知向量 a=(${x1}, ${y1})，b=(${x2}, ${y2})，求 a · b`,ans:[x1*x2+y1*y2],neg:1,how:`数量积 a · b = ${x1}×${sg(x2)} + ${y1}×${sg(y2)} = ${x1*x2} + ${sg(y1*y2)} = ${x1*x2+y1*y2}。`}},
'等差数列':()=>{const a1=rnd(1,10),d=rnd(2,6),n=rnd(5,10),an=a1+(n-1)*d;return{q:`等差数列首项 a₁=${a1}，公差 d=${d}，求第 ${n} 项 a_${n}`,ans:[an],how:`通项公式 a_n = a₁ + (n−1)d = ${a1} + ${n-1}×${d} = ${a1} + ${(n-1)*d} = ${an}。`}},
'等比数列':()=>{const a1=rnd(1,4),q=pick([2,3]),n=q===2?rnd(4,6):rnd(3,4),an=a1*Math.pow(q,n-1);return{q:`等比数列首项 a₁=${a1}，公比 q=${q}，求第 ${n} 项 a_${n}`,ans:[an],how:`通项公式 a_n = a₁·q^(n−1) = ${a1} × ${q}^${n-1} = ${an}。`}},
'简单求导':()=>{const a=rnd(1,5),b=rnd(-6,6),x=rnd(1,4),ans=2*a*x+b;return{q:`函数 f(x) = ${a===1?'':a}x² ${b<0?'−':'+'} ${Math.abs(b)}x，求 f′(${x})`,ans:[ans],neg:1,how:`先求导：f′(x) = ${2*a}x ${b<0?'−':'+'} ${Math.abs(b)}。代入 x = ${x}：${2*a}×${x} ${b<0?'−':'+'} ${Math.abs(b)} = ${ans}。`}}
});
const mn=t=>t.replace(/(^|[^\w])-(\d)/g,'$1−$2');
for(const k in GEN){const f=GEN[k];GEN[k]=()=>{const c=f();c.q=mn(c.q);c.how=mn(c.how);return c}}
const LV=Object.keys(GEN);
let M={lv:LV[0],cur:null,tries:0,streak:0,L:1};

function math(lv){
  if(lv!==M.L){M.L=lv;M.lv=EXG[lv][0];M.cur=null}
  app.innerHTML=`<main class="wrap"><p class="crumb"><a href="#lv-${lv}">目录</a> › 第${lv}级</p><h2 class="h2">第${lv}级 · 口算练习</h2>
  <div class="filters">${EXG[lv].map(l=>`<button data-l="${l}" aria-pressed="${l===M.lv}">${l}</button>`).join('')}</div>
  <div class="practice"><div class="pane"><div id="mq"></div></div><div id="mt"></div></div>
  <p class="note">一共做了 ${P.math.t} 题，答对 ${P.math.r} 题。题目每次都不一样，可以一直练。</p>
  <div class="nav"><a href="#lv-${lv}">← 回到目录</a><a href="#words-${lv}">下一项：字词练习 →</a></div></main>`;
  app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{M.lv=b.dataset.l;M.cur=null;math(lv)});
  if(!M.cur)newM();else drawM();
}
function newM(){M.cur=GEN[M.lv]();M.tries=0;drawM();$('mt').innerHTML=teach(M.streak>=3?`连对 ${M.streak} 题，真厉害！继续加油！`:'算好了把答案填进去，按“检查”。不会也没关系，答错了我来讲。')}
function drawM(){
  const c=M.cur,lab=c.labels||['答案'];
  CTX=`口算练习（${M.lv}），当前题目：${c.q}。正确答案：${ansTxt(c)}（不要直接告诉她答案，先引导）。解题思路：${plain(c.how)}`;
  $('mq').innerHTML=`<p class="mq">${c.q}</p><form id="mf" class="mform">${lab.map((l,i)=>`<label>${l}<input id="ma${i}" inputmode="${c.neg?'text':'decimal'}" autocomplete="off"></label>`).join('')}<button class="go">检查</button><button type="button" class="alt" id="skip">换一题</button></form><div id="mr"></div>`;
  $('ma0').focus({preventScroll:true});
  $('skip').onclick=newM;
  $('mf').onsubmit=e=>{e.preventDefault();
    const v=c.ans.map((_,i)=>parseFloat($('ma'+i).value.replace(/[−—－]/g,'-')));
    if(v.some(isNaN))return;
    const ok=v.every((x,i)=>Math.abs(x-c.ans[i])<1e-6);
    if(M.tries===0){P.math.t++;if(ok)P.math.r++;save()}
    M.tries++;
    if(ok){M.streak++;say('答对了');$('mr').innerHTML=`<div class="fb ok">答对了！</div><button class="go" id="nx">下一题</button>`;$('nx').onclick=newM;$('nx').focus();$('mt').innerHTML=teach(c.how)}
    else{M.streak=0;$('mt').innerHTML=teach((M.tries>1?`正确答案是 ${ansTxt(c)}。`:'不对哦，看看我怎么想的，再试一次：')+'<br>'+c.how);$('mr').innerHTML=`<div class="fb no">再试一次${M.tries>1?'，或者换一题':''}。</div>`}
  };
}

/* ---------- 字词练习 ---------- */
const ALLW=S.flatMap(s=>s.words.map(w=>({w,s})));
const ALLZ=S.flatMap(s=>s.zi.map(z=>({z,s})));
const BUSHOU=[...new Set(ALLZ.map(x=>x.z[2]))];
function others(arr,good,key,n=2){const out=[];for(const x of shuffle(arr)){const k=key(x);if(k!==key(good)&&!out.some(o=>key(o)===k))out.push(x);if(out.length===n)break}return out}
const WGEN=[
()=>{const g=pick(ALLW),o=others(ALLW.filter(x=>x.w[0].length===g.w[0].length),g,x=>x.w[1]);const opts=shuffle([g,...o]);return{q:`“<b class="hz2">${g.w[0]}</b>” 怎么读？`,opts:opts.map(x=>x.w[1]),ans:opts.indexOf(g),how:`“${g.w[0]}”读 ${g.w[1]}，意思是 ${g.w[2]}。它出现在故事《${g.s.title}》里。`,sayw:g.w[0]}},
()=>{const g=pick(ALLW),o=others(ALLW,g,x=>x.w[0]);const opts=shuffle([g,...o]);return{q:`哪个词读作 <b>${g.w[1]}</b>？<small>（${g.w[2]}）</small>`,opts:opts.map(x=>x.w[0]),ans:opts.indexOf(g),how:`${g.w[1]} 是“${g.w[0]}”。点一下生词卡可以听发音。`,sayw:g.w[0]}},
()=>{const g=pick(ALLZ),o=shuffle(BUSHOU.filter(b=>b!==g.z[2])).slice(0,2);const opts=shuffle([g.z[2],...o]);return{q:`“<b class="hz2">${g.z[0]}</b>”（${g.z[1]}）是什么偏旁？`,opts,ans:opts.indexOf(g.z[2]),how:`“${g.z[0]}”的偏旁是“${g.z[2]}”。组词：${g.z[3]}。`,sayw:g.z[0]}},
()=>{const g=pick(ALLZ),o=others(ALLZ,g,x=>x.z[0]);const opts=shuffle([g,...o]);return{q:`哪个字可以组成“${g.z[3].split(' · ')[0].replace(g.z[0],'___')}”？`,opts:opts.map(x=>x.z[0]),ans:opts.indexOf(g),how:`是“${g.z[0]}”（${g.z[1]}）。还可以组词：${g.z[3]}。`,sayw:g.z[0]}},
()=>{const s=pick(S);const sens=(s.text.join('').match(/[^。！？]*[。！？]”?/g)||[]).filter(x=>/\[/.test(x));const sen=pick(sens);const ws=[...sen.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1]);const w=pick(ws);const g=s.words.find(x=>x[0]===w)||[w,'',''];const pool=s.words.filter(x=>x[0]!==w&&!sen.includes(x[0]));const o=shuffle(pool).slice(0,2);const opts=shuffle([g,...o]);
  return{q:`选词填空：${sen.replace('['+w+']','（　　）').replace(/[\[\]]/g,'')}`,opts:opts.map(x=>x[0]),ans:opts.indexOf(g),how:`填“${w}”。这句话来自《${s.title}》，可以回去读一读。`,sayw:w}}
];
let W={cur:null,tries:0,streak:0};
function words(lv){
  app.innerHTML=`<main class="wrap"><p class="crumb"><a href="#lv-${lv}">目录</a> › 第${lv}级</p><h2 class="h2">第${lv}级 · 字词练习</h2>
  <div class="practice"><div class="pane"><div id="wq"></div></div><div id="wt"></div></div>
  <p class="note">一共做了 ${P.words.t} 题，答对 ${P.words.r} 题。题目从 ${S.length} 篇故事里随机出。</p>
  <div class="nav"><a href="#lv-${lv}">← 回到目录</a><a href="#exam-${lv}-0">下一项：考一考 →</a></div></main>`;
  if(!W.cur)newW();else drawW();
}
function newW(){let c;for(let k=0;k<5&&!(c&&c.ans>=0&&c.opts.length===3);k++)c=pick(WGEN)();W.cur=c;W.tries=0;drawW();$('wt').innerHTML=teach(W.streak>=3?`连对 ${W.streak} 题！你的字词越来越棒了！`:'选一个你觉得对的答案。答错了我会告诉你为什么。')}
function drawW(){
  const c=W.cur;
  CTX=`字词练习，当前题目：${plain(c.q)} 选项：${c.opts.join(' / ')}。正确答案：${c.opts[c.ans]}（先给提示，不要直接说答案）。`;
  $('wq').innerHTML=`<p class="mq wq">${c.q}</p><div class="opts">${c.opts.map((o,j)=>`<button data-o="${j}">${'ABC'[j]}. ${o}</button>`).join('')}</div><div id="wr" class="row"><button class="alt" id="wskip">换一题</button></div>`;
  $('wskip').onclick=newW;
  $('wq').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{
    const j=+b.dataset.o,ok=j===c.ans;
    if(W.tries===0){P.words.t++;if(ok)P.words.r++;save()}
    W.tries++;
    b.classList.add(ok?'right':'wrong');
    if(ok){W.streak++;say(c.sayw);$('wr').innerHTML=`<button class="go" id="wn">下一题</button>`;$('wn').onclick=newW;$('wn').focus();$('wt').innerHTML=teach('答对了！'+c.how)}
    else{W.streak=0;$('wt').innerHTML=teach('不对哦。'+(W.tries>1?c.how:'再想一想，换一个试试。'))}
  });
}

/* ---------- 学习资料 ---------- */

/* ---------- 学习资料（分级课程） ---------- */
const LS=window.LESSONS||[];
// 选项顺序打乱，避免答案总在同一个位置
LS.forEach(l=>l.qs=l.qs.map(q=>{const o=shuffle(q[1].map((x,i)=>i));return [q[0],o.map(i=>q[1][i]),o.indexOf(q[2]),q[3]]}));
const LVN=['','小种子','小嫩芽','小树苗','小树','大树','森林','小山','高山','星空','启航 · 高一','攀登 · 高二','远航 · 高三'];
const SUBC={'语文':'var(--red)','数学':'var(--math)','科学':'var(--chem)','英语':'var(--en)','生物':'var(--bio)'};

function lesson(l){
  const all=path(),k=all.indexOf(l),nx=all[k+1],sameLv=nx&&nx.lv===l.lv;
  const baseSteps=(window.TALK&&TALK[l.id])||l.talk||[l.intro,...l.pts];
  const D=window.lessonDeep?lessonDeep(l):null;
  const M=window.lessonMedia?lessonMedia(l):null;
  const W=window.lessonWhy?lessonWhy(l):null;
  const rawSteps=D?[D.historyStep,...baseSteps,D.plainStep]:baseSteps;
  const steps=D?rawSteps.map(s=>D.linkify(s)):rawSteps;
  const G=(window.GUIDE&&GUIDE[l.id])||{};
  const exs=[...l.ex,...(G.more||[])],walk=G.walk||[],tries=G.try||[];
  CTX=`第${l.lv}级 ${l.sub}课「${l.t}」：${plain(steps.join(' '))} 例子：${exs.map(e=>e[0]+'：'+e[1]).join('；')}${walk.length?' 例题：'+walk.map(w=>plain(w.q)+' → '+plain(w.a)).join('；'):''}${tries.length?' 孩子自己试的题：'+tries.map(t=>plain(t.q)+'（答案：'+plain(t.a)+'，先引导别直接说）').join('；'):''} 小检查：${l.qs.map((q,i)=>(i+1)+'. '+q[0]+' 选项：'+q[1].join('/')+'（答案：'+q[1][q[2]]+'，先引导别直接说）').join('；')}`;
  const seen=P.done[l.id]?steps.length:1;
  let sec=0;const H=t=>`<h3 class="sec"><span class="secn">${++sec}</span>${t}</h3>`;
  const ytHtml=(M&&M.yt)?`<div class="ytbox"><div class="ytmeta"><span class="yttag">${esc(M.yt.lang||'精选视频')}</span><b>${esc(M.yt.title)}</b></div><div class="ytframe"><iframe loading="lazy" src="https://www.youtube.com/embed/${esc(M.yt.id)}" title="${esc(M.yt.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="ytbar"><a class="bilibtn" href="${M.bili.url}" target="_blank" rel="noopener">📺 ${esc(M.bili.title)} ↗</a><a class="ytout" href="https://www.youtube.com/watch?v=${esc(M.yt.id)}" target="_blank" rel="noopener">去 YouTube 打开 ↗</a></div></div>`:'';
  const webHtml=(M&&M.web&&M.web.length)?`<div class="weblist">${M.web.map(w=>`<a class="webcard" href="${w.url}" target="_blank" rel="noopener"><span class="wtag">${esc(w.site)}</span><b>${esc(w.title)} ↗</b><small>${esc(w.desc)}</small></a>`).join('')}</div>`:'';
  app.innerHTML=`<main class="wrap lesson" style="--c:${SUBC[l.sub]}"><p class="crumb"><a href="#lv-${l.lv}">目录</a> › 第${l.lv}级 · ${LVN[l.lv]} › 第 ${order(l.lv).indexOf(l)+1} 课</p>
  <span class="tag">${l.sub}</span><h2 class="h2" style="margin-top:6px">${l.t}</h2>
  ${window.lessonArt?`<div class="lpic">${lessonArt(l)}</div>`:''}
  <section class="pane talk">${H('听刘老师讲')}<div id="steps"></div>
  <div class="row" id="stepBtns"><button class="go" id="nextStep">我懂了，下一步 →</button><button class="alt" id="again">🔊 读这一步</button><button class="alt" id="stop">停止朗读</button></div></section>
  <div id="after" hidden>
  <section class="pane">${H('记一记：要点')}<ol class="pts">${l.pts.map(p=>`<li>${D?D.linkify(p):p}</li>`).join('')}</ol>
  <h3 class="sec sub">看例子</h3><div class="exs">${exs.map(e=>`<button class="ex" data-say="${esc(plain(e[0]+'，'+e[1]))}"><b>${e[0]}</b><span>${e[1]}</span></button>`).join('')}</div><p class="note" style="margin:0">点一个例子，可以听老师读。</p></section>
  ${W?`<section class="pane whybox">${H('十万个为什么')}<h4 class="whyq">${esc(W.q)}</h4><div class="whybody">${W.body.map(p=>`<p>${D?D.linkify(p):p}</p>`).join('')}</div>${W.fun?`<div class="whyfun"><b>💡 小彩蛋：</b>${W.fun}</div>`:''}<div class="row" style="margin-top:12px"><button class="alt sm" id="whySay">🔊 读这篇小文章</button></div></section>`:''}
  ${(D||M)?`<section class="pane">${H(D?'精选视频、维基百科与真实应用':'精选视频与延伸网页')}<p class="lead">${D?'直接在下方看精选动画视频（也可去 B 站看中文讲解），再点开精选网页与维基百科，看看这个知识点在真实世界是怎么用的！':'点开下面精选的动画视频和学习网站，边看边玩，把今天学的知识用起来！'}</p>${ytHtml}${D&&D.wikis.length?`<h4 class="subh">📚 维基百科名词卡片</h4><div class="wchips">${D.wikis.map(w=>`<a class="wchip" href="${w.url}" target="_blank" rel="noopener"><i>W</i>${esc(w.label)} ↗</a>`).join('')}</div>`:''}${webHtml?`<h4 class="subh">🌐 精选权威网页与实际应用</h4>${webHtml}`:''}${D?`<div class="winbar">🏆 成就感小贴士：当年大科学家和大作家花了好多年才摸索出来的规律，你今天花十几分钟就看懂了，真的很了不起！</div>`:''}</section>`:''}
  ${walk.length?`<section class="pane">${H('跟我一起做')}<p class="lead">老师先做给你看，每次点“下一步”，看看老师是怎么想的。</p>${walk.map((w,i)=>`<div class="walk" data-w="${i}"><p class="wq"><span class="wn">例 ${i+1}</span>${w.q}</p><ol class="wsteps"></ol><div class="wa" hidden>${teach(`答案：${w.a}`)}</div><div class="row"><button class="go sm wnext">开始 →</button><button class="alt sm wsay">🔊 读给我听</button></div></div>`).join('')}</section>`:''}
  ${tries.length?`<section class="pane">${H('你来试试')}<p class="lead">轮到你啦！先自己想一想，可以说出来、写在纸上。想好了再看答案。这里不打分。</p>${tries.map((t,i)=>`<div class="tryq" data-t="${i}"><p class="wq"><span class="wn">试 ${i+1}</span>${t.q}</p><div class="row"><button class="alt sm thint">给我一点提示</button><button class="go sm tans">我想好了，看答案</button><button class="alt sm tsay">🔊 读给我听</button></div><div class="thintbox" hidden>${teach('提示：'+t.hint)}</div><div class="tansbox" hidden><div class="ansline">答案：<b>${t.a}</b></div>${t.why?`<p class="why">${t.why}</p>`:''}<div class="row"><button class="alt sm" data-self="1">我想对了 😊</button><button class="alt sm" data-self="0">我没想对，再看看</button></div><div class="selffb"></div></div></div>`).join('')}</section>`:''}
  ${G.life?`<section class="pane life">${H('生活里找一找')}${teach(G.life)}<div class="row" style="margin-top:10px"><button class="alt sm" id="lifeSay">🔊 读给我听</button></div></section>`:''}
  <section class="pane">${H('自己检查一下')}<p class="lead">做几道小题，看看自己是不是真的明白了。选错了没关系，老师会告诉你为什么。</p><div id="lq"></div></section>
  <section class="pane finish" id="finish"></section>
  </div>
  <div class="nav"><a href="#lv-${l.lv}">← 回到目录</a>${nx?(sameLv?`<a href="#l-${nx.id}">下一课：${nx.t} →</a>`:`<a href="#math-${l.lv}">下一项：第${l.lv}级口算练习 →</a>`):''}</div></main>`;
  let cur=seen;
  const draw=()=>{
    $('steps').innerHTML=steps.slice(0,cur).map((t,i)=>`<div class="step${i===cur-1?' cur':''}">${teach(`<span class="stepn">第 ${i+1} 步 / 共 ${steps.length} 步</span>${t}`)}</div>`).join('');
    const end=cur>=steps.length;
    $('nextStep').textContent=end?(walk.length?'讲完了，去跟老师一起做 ↓':'讲完了，去看要点和例子 ↓'):'我懂了，下一步 →';
    $('after').hidden=!end;
    const last=$('steps').lastElementChild;if(last&&cur>1)last.scrollIntoView({block:'nearest',behavior:'smooth'});
  };
  const speak=()=>say(plain(steps[cur-1]));
  $('nextStep').onclick=()=>{if(cur<steps.length){cur++;draw()}else{const t=app.querySelector('#after .pane:nth-child('+(walk.length?2:1)+')');(t||$('after')).scrollIntoView({behavior:'smooth'})}};
  $('again').onclick=speak;
  $('stop').onclick=hush;
  /* 跟我一起做：一步一步展开（不自动发声，点“读给我听”再朗读） */
  app.querySelectorAll('.walk').forEach(box=>{const w=walk[+box.dataset.w];let n=0;const ol=box.querySelector('.wsteps'),btn=box.querySelector('.wnext');
    btn.onclick=()=>{if(n<w.steps.length){ol.insertAdjacentHTML('beforeend',`<li>${w.steps[n]}</li>`);n++;btn.textContent=n<w.steps.length?'下一步 →':'看答案 →'}else{box.querySelector('.wa').hidden=false;btn.hidden=true}};
    box.querySelector('.wsay').onclick=()=>say(plain(w.q+'。'+w.steps.slice(0,Math.max(n,0)).join('。')+(box.querySelector('.wa').hidden?'':'。答案：'+w.a)))});
  /* 你来试试：提示 / 答案 / 自评（点“读给我听”才朗读） */
  app.querySelectorAll('.tryq').forEach(box=>{const t=tries[+box.dataset.t];
    box.querySelector('.thint').onclick=()=>{box.querySelector('.thintbox').hidden=false};
    box.querySelector('.tans').onclick=()=>{box.querySelector('.tansbox').hidden=false};
    box.querySelector('.tsay').onclick=()=>{let txt=t.q;if(!box.querySelector('.thintbox').hidden)txt+='。提示：'+t.hint;if(!box.querySelector('.tansbox').hidden)txt+='。答案是：'+t.a+(t.why?'。'+t.why:'');say(plain(txt))};
    box.querySelectorAll('[data-self]').forEach(b=>b.onclick=()=>{box.querySelector('.selffb').innerHTML=b.dataset.self==='1'?`<p class="fb ok">太棒了！你已经会了。</p>`:teach('没关系！再读一读上面的“跟我一起做”，看看哪一步不一样。还不懂就点右下角问我。')})});
  if($('whySay')&&W)$('whySay').onclick=()=>say(plain(W.q+'。'+W.body.join(' ')+(W.fun?' 小彩蛋：'+W.fun:'')));
  if($('lifeSay'))$('lifeSay').onclick=()=>say(plain(G.life));
  draw();lquiz(l);drawFinish(l);bindSay(app);scrollTo(0,0);
}
function drawFinish(l){const f=$('finish');if(!f)return;
  f.innerHTML=P.done[l.id]?`<div class="done fun">这一课学完了 ✓<br><small style="font-size:15px">随时可以回来复习，也可以去 <a href="#notes">复习本</a> 看所有要点。</small></div>`:`<p class="lead" style="margin-top:0">讲解、例题都看完了吗？看完就可以给自己打个勾。</p><button class="go" id="markDone">这一课我学完了 ✓</button>`;
  const b=$('markDone');if(b)b.onclick=()=>{P.done[l.id]=1;save();drawFinish(l)}}
function lquiz(l){
  const a=P.ls[l.id]||(P.ls[l.id]={});
  const box=$('lq');
  const all=l.qs.every((q,i)=>a[i]&&a[i].solved);
  box.innerHTML=l.qs.map((q,i)=>{const st=a[i];return `<div class="q"><p>${i+1}. ${q[0]}</p><div class="opts">${q[1].map((o,j)=>{let c='';if(st&&st.last===j)c=j===q[2]?'right':'wrong';if(st&&st.solved&&j===q[2])c='right';return `<button data-q="${i}" data-o="${j}" class="${c}">${'ABCD'[j]}. ${o}</button>`}).join('')}</div>${st?(st.solved?`<div class="fb ok">答对了！${q[3]}</div>`:teach(`“${q[1][st.last]}”不对哦。老师告诉你：${q[3]}<br>现在你再选一次吧。`)):''}</div>`}).join('')
  +(all?`<div class="done fun">都弄明白了！<br><button class="alt" id="lredo" style="margin-top:8px">再做一遍</button></div>`:'');
  box.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.q,j=+b.dataset.o,q=l.qs[i];const st=a[i]||(a[i]={first:j});if(st.solved)return;st.last=j;if(j===q[2])st.solved=true;if(l.qs.every((q,k)=>a[k]&&a[k].solved)&&!P.done[l.id]){P.done[l.id]=1;drawFinish(l)}save();lquiz(l)});
  const r=$('lredo');if(r)r.onclick=()=>{P.ls[l.id]={};save();lquiz(l)};
}

/* ---------- 学习路线（1–12 级全阶段） ---------- */
function roadmap(){
  CTX='学习路线页：她在查看从小学到高中毕业的 12 级学习路线。';
  const stages=[
    {t:'第一阶段 · 小学打底（第 1–3 级）',c:'var(--red)',lvs:[1,2,3],
     d:'学好拼音、常用简体字、基本表达和古诗启蒙；扎牢四则运算、分数时间单位和基础科学观察习惯；英语从 26 个字母、自然拼读、be 动词、There be 到一般现在时打牢底子。'},
    {t:'第二阶段 · 小学进阶（第 4–6 级）',c:'var(--math)',lvs:[4,5,6],
     d:'掌握修辞、写人写景、阅读抓主旨；打通小数、分数、方程、圆和比例；建立电路、力与物质变化的科学概念；英语攻克进行时、过去时、将来时、比较级、阅读技巧与短文写作。'},
    {t:'第三阶段 · 初中衔接（第 7–9 级）',c:'var(--chem)',lvs:[7,8,9],
     d:'正式进入文言文、古诗词鉴赏、说明文与议论文；学完有理数、函数、几何与二次方程；系统入门初中物理与化学；英语进阶完成时、被动语态、三大从句与非谓语动词。'},
    {t:'第四阶段 · 高中进阶与综合（第 10–12 级）',c:'var(--blue)',lvs:[10,11,12],
     d:'语文攻克病句、文言传记、诗词鉴赏与长篇议论文写作；数学覆盖函数、三角、数列、向量、解析几何、立体几何与导数；英语强化核心语法、阅读、完形、短文改错与写作；物理化学覆盖力学、电磁学、光学、物质结构、化学平衡、电化学与有机基础；生物涵盖细胞代谢、遗传进化、稳态调节与生态。'}
  ];
  const all=path(),doneAll=all.filter(l=>P.done[l.id]).length;
  app.innerHTML=`<main class="wrap"><p class="crumb"><a href="#">目录</a> › 学习路线</p>
  <h2 class="h2">12 级学习路线 · 从启蒙到高中毕业</h2>
  ${teach('这是一张从第 1 级一直到高中毕业（第 12 级）的长期地图，共 '+all.length+' 课，你已经学完了 '+doneAll+' 课。不用着急，每天稳稳学一点，一步一个脚印往前走！')}
  <section class="pane" style="margin-top:16px"><h3 class="sec">各阶段学习小贴士</h3>
  <ul class="pts"><li><b>语文 + 数学 + 英语 + 科学 + 生物</b>：从第 1 级基础启蒙一路衔接至高中毕业水平。</li>
  <li><b>学习节奏</b>：小学阶段重在培养简体中文阅读表达、英语自然拼读与基础语法、数学计算准确度；初中开始系统学习文言文、英语从句与数理；高中阶段按专题深化理解、学会举一反三。</li></ul></section>
  ${stages.map(st=>{
    const L=LS.filter(l=>st.lvs.includes(l.lv));
    const dn=L.filter(l=>P.done[l.id]).length;
    const pct=L.length?Math.round(dn*100/L.length):0;
    return `<section class="pane stage" style="--c:${st.c};margin-top:16px"><h3>${st.t} <small>${dn} / ${L.length} 课（${pct}%）</small></h3>
    <div class="rmbar"><i style="width:${pct}%"></i></div>
    <p>${st.d}</p>
    <div class="row">${st.lvs.map(lv=>{
      const ll=LS.filter(l=>l.lv===lv),ld=ll.filter(l=>P.done[l.id]).length;
      const gcnt=ll.filter(l=>window.GUIDE&&GUIDE[l.id]).length;
      return `<a class="cont alt2" href="#lv-${lv}">第${lv}级 · ${LVN[lv]}（${ld}/${ll.length}${gcnt?' · 含精讲':''}）</a>`;
    }).join('')}</div></section>`;
  }).join('')}
  <div class="nav"><a href="#">← 回到目录</a><a href="#notes">去看复习本 →</a></div></main>`;
}

/* ---------- 复习本 ---------- */
function notes(lv){
  const lvs=lv?[lv]:LVS();CTX='复习本：她在复习已学课程的要点。';
  app.innerHTML=`<main class="wrap"><p class="crumb"><a href="#">目录</a> › 复习本</p><h2 class="h2">${lv?`第${lv}级复习本`:'复习本'}</h2>
  ${teach('这里是每一课的要点和例子，像一本笔记。做作业前翻一翻；哪课忘了，点标题回去再听一遍。')}
  <div class="row noprint" style="margin-top:12px">${LVS().map(v=>`<a class="cont alt2${v===lv?' on':''}" href="#notes-${v}">第${v}级</a>`).join('')}<a class="cont alt2" href="#notes">全部</a><button class="alt" id="print">打印</button></div>
  ${lvs.map(v=>`<section class="lvsec"><h2 class="h2">第${v}级 · ${LVN[v]}</h2>${['语文','数学','英语','科学','生物'].map(sb=>{const L=LS.filter(l=>l.lv===v&&l.sub===sb);return L.length?`<h3 class="sec">${sb}</h3><div class="notes">${L.map(l=>{const G=(window.GUIDE&&GUIDE[l.id])||{};return `<article class="pane note1" style="--c:${SUBC[l.sub]}"><a class="lnk" href="#l-${l.id}">${l.t}</a>${P.done[l.id]?' <small class="donetag">学完了 ✓</small>':''}<ul class="pts">${l.pts.map(p=>`<li>${p}</li>`).join('')}</ul><div class="exs">${[...l.ex,...(G.more||[])].slice(0,4).map(e=>`<div class="ex"><b>${e[0]}</b><span>${e[1]}</span></div>`).join('')}</div></article>`}).join('')}</div>`:''}).join('')}</section>`).join('')}
  <div class="nav noprint"><a href="#">← 回到目录</a></div></main>`;
  $('print').onclick=()=>{try{window.print()}catch(e){}};
}

/* ---------- 考卷中心与考试卷 ---------- */
const EXG={1:['20以内加减'],2:['100以内加减','乘法口诀'],3:['除法','有余数的除法','三位数乘一位数','认钟表','应用题'],4:['三位数乘一位数','小数加减','有余数的除法','应用题'],5:['小数乘法','解方程','小数加减','应用题'],6:['百分数','圆的周长','圆的面积','解方程'],7:['有理数运算','一元一次方程','乘方和平方根'],8:['勾股定理','一次函数','乘方和平方根','一元一次方程'],9:['一元二次方程','一次函数','勾股定理'],10:['对数运算','向量数量积','一元二次方程'],11:['等差数列','等比数列','向量数量积','对数运算'],12:['简单求导','等差数列','等比数列','对数运算']};
const EXS=['语文','数学','科学','英语','生物'];
P.ex=P.ex||{};
let E=null;
function makePaper(lv,sb){
  const qs=[];
  if(sb==='全科综合'){
    const bySub=EXS.map(s=>shuffle(LS.filter(l=>l.lv===lv&&l.sub===s).flatMap(l=>l.qs.map(q=>({type:'mc',q:`【${l.sub}】`+q[0],opts:q[1],ans:q[2],how:q[3],from:l}))))).filter(a=>a.length);
    let idx=0;while(qs.length<20&&bySub.some(a=>a.length>idx)){for(const a of bySub){if(a[idx]&&qs.length<20)qs.push(a[idx])}idx++}
    const g=EXG[lv];if(g)for(let k=0;k<4;k++){const c=GEN[g[k%g.length]]();qs.push({type:'fill',q:'【数学计算】'+c.q,ans:c.ans,labels:c.labels||['答案'],how:c.how,neg:c.neg})}
    return qs;
  }
  const lq=LS.filter(l=>l.lv===lv&&l.sub===sb).flatMap(l=>l.qs.map(q=>({type:'mc',q:q[0],opts:q[1],ans:q[2],how:q[3],from:l})));
  qs.push(...shuffle(lq).slice(0,22));
  if(sb==='语文'){for(let k=0;k<6;k++){let c;for(let t=0;t<6&&!(c&&c.ans>=0&&c.opts.length===3);t++)c=pick(WGEN)();qs.push({type:'mc',q:c.q,opts:c.opts,ans:c.ans,how:c.how})}}
  if(sb==='数学'){const g=EXG[lv];for(let k=0;k<8;k++){const c=GEN[g[k%g.length]]();qs.push({type:'fill',q:c.q,ans:c.ans,labels:c.labels||['答案'],how:c.how,neg:c.neg})}}
  if(sb==='科学'&&lv<=6){const sq=S.filter(s=>s.sub!=='数学').flatMap(s=>s.qs.map(q=>({type:'mc',q:q[0],opts:q[1],ans:q[2],how:q[3],story:s})));qs.push(...shuffle(sq).slice(0,4))}
  return qs;
}
function makeStagePaper(cfg){
  const qs=[];
  const pool=LS.filter(l=>cfg.lvs.includes(l.lv)&&cfg.subs.includes(l.sub)).flatMap(l=>l.qs.map(q=>({type:'mc',q:`【第${l.lv}级】`+q[0],opts:q[1],ans:q[2],how:q[3],from:l})));
  const mcTarget=Math.max(10,(cfg.count||20)-(cfg.extraMath||0)-(cfg.extraWords||0));
  qs.push(...shuffle(pool).slice(0,mcTarget));
  if(cfg.extraWords){for(let k=0;k<cfg.extraWords;k++){let c;for(let t=0;t<6&&!(c&&c.ans>=0&&c.opts.length===3);t++)c=pick(WGEN)();qs.push({type:'mc',q:'【字词运用】'+c.q,opts:c.opts,ans:c.ans,how:c.how})}}
  if(cfg.extraMath){const gens=cfg.lvs.flatMap(v=>EXG[v]||[]);for(let k=0;k<cfg.extraMath;k++){const c=GEN[pick(gens)]();qs.push({type:'fill',q:'【计算题】'+c.q,ans:c.ans,labels:c.labels||['答案'],how:c.how,neg:c.neg})}}
  return qs;
}
function examCenter(){
  CTX='考卷中心：她在选择要做的阶段综合模拟卷或分科单元卷。';
  const sp=window.STAGE_PAPERS||[];
  app.innerHTML=`<main class="wrap"><p class="crumb"><a href="#">目录</a> › 考卷中心</p>
  <h2 class="h2">📝 考卷中心 · 单元卷与阶段综合仿真卷</h2>
  ${teach('这里收集了从小学到高中的全部考卷！不限时间，每次点“再换一套新题”都会重新组卷；考完自动判分、逐题讲错因，还能点“打印这张卷子”用纸笔练习！')}
  ${sp.map(g=>`<section class="lvsec" style="margin-top:24px"><h3 class="sec" style="border-left:5px solid ${g.color};padding-left:10px">${g.stage}</h3>
  <div class="exgrid">${g.items.map(it=>`<a class="lcard" href="#paper-${it.id}" style="--c:${SUBC[it.sub]||g.color}"><span class="tag">${it.sub}</span>${P.ex['p:'+it.id]!=null?`<span class="donetag">最高 ${P.ex['p:'+it.id]} 分 ✓</span>`:''}<h3>${it.title}</h3><p>${it.desc}（共 ${it.count} 题）</p></a>`).join('')}</div></section>`).join('')}
  <section class="lvsec"><h3 class="sec">分级别单元卷与期末综合卷（第 1–12 级）</h3>
  <div class="exgrid">${LVS().map(lv=>`<div class="pane exlv"><h3>第${lv}级 · ${LVN[lv]}</h3>
  ${EXS.map((sb,k)=>LS.some(l=>l.lv===lv&&l.sub===sb)?`<a class="exbtn" href="#exam-${lv}-${k}" style="--c:${SUBC[sb]}"><span>${sb}单元卷</span><small>${P.ex[lv+sb]!=null?'最高 '+P.ex[lv+sb]+' 分':'开始 →'}</small></a>`:'').join('')}
  <a class="exbtn" href="#exam-${lv}-all" style="--c:var(--navy)"><span>全科综合期末卷</span><small>${P.ex[lv+'全科综合']!=null?'最高 '+P.ex[lv+'全科综合']+' 分':'开始 →'}</small></a>
  </div>`).join('')}</div></section>
  <div class="nav"><a href="#">← 回到目录</a><a href="#notes">去看复习本 →</a></div></main>`;
}
function stagePaper(id){
  const cfg=(window.STAGE_PAPERS||[]).flatMap(g=>g.items).find(x=>x.id===id);
  if(!cfg){examCenter();return}
  runExam({key:'p:'+cfg.id,title:cfg.title,sub:cfg.sub,crumb:'<a href="#exams">考卷中心</a> › 阶段综合卷',backHref:'#exams',backTxt:'← 回到考卷中心',build:()=>makeStagePaper(cfg)});
}
function exam(lv,sb){
  const idx=EXS.indexOf(sb);
  const nextHref=sb==='全科综合'?(LVS().includes(lv+1)?`#lv-${lv+1}`:'#exams'):(idx>=0&&idx<EXS.length-1&&LS.some(l=>l.lv===lv&&l.sub===EXS[idx+1])?`#exam-${lv}-${idx+1}`:`#exam-${lv}-all`);
  const nextTxt=sb==='全科综合'?(LVS().includes(lv+1)?`去第${lv+1}级 →`:'去考卷中心 →'):(idx>=0&&idx<EXS.length-1&&LS.some(l=>l.lv===lv&&l.sub===EXS[idx+1])?`下一份：${EXS[idx+1]}单元卷 →`:`下一份：第${lv}级全科综合期末卷 →`);
  runExam({key:lv+sb,title:`第${lv}级 · ${sb}${sb==='全科综合'?'期末卷':'单元卷'}`,sub:sb,crumb:`<a href="#lv-${lv}">第${lv}级</a> › <a href="#exams">考卷中心</a>`,backHref:`#lv-${lv}`,backTxt:`← 回到第${lv}级`,nextHref,nextTxt,build:()=>makePaper(lv,sb)});
}
function runExam(opt){
  if(!E||E.key!==opt.key||(E.done&&E.fresh))E={key:opt.key,qs:opt.build(),a:{},t0:Date.now(),done:false};
  E.fresh=false;
  CTX=`${opt.title}。${E.done?'已经对完答案，可以讲解错题。题目：'+E.qs.map((q,i)=>(i+1)+'. '+plain(q.q)+' 正确答案：'+(q.type==='mc'?q.opts[q.ans]:ansTxt(q))).join('；'):'正在做考卷中：请不要直接告诉她答案，可以提醒相关知识点、引导她思考，对完答案后再详细讲解。'}`;
  const n=E.qs.length,per=100/n;
  const doneCnt=()=>E.qs.filter((q,i)=>E.a[i]!=null&&(q.type==='mc'||(E.a[i]||[]).some(v=>v!==''))).length;
  const body=E.qs.map((q,i)=>{
    const st=E.a[i];
    let inner;
    if(q.type==='mc')inner=`<div class="opts">${q.opts.map((o,j)=>{let c='';if(E.done){if(j===q.ans)c='right';else if(st===j)c='wrong'}else if(st===j)c='picked';return `<button data-i="${i}" data-o="${j}" class="${c}" ${E.done?'disabled':''}>${'ABCD'[j]}. ${o}</button>`}).join('')}</div>`;
    else inner=`<div class="mform">${q.labels.map((l,k)=>`<label>${l}<input data-i="${i}" data-k="${k}" inputmode="${q.neg?'text':'decimal'}" autocomplete="off" value="${st&&st[k]!=null?esc(String(st[k])):''}" ${E.done?'disabled':''}></label>`).join('')}</div>`;
    const ok=E.done&&right(q,st);
    const res=E.done?(ok?`<div class="fb ok">✓ 答对了</div>`:teach(`正确答案：${q.type==='mc'?q.opts[q.ans]:ansTxt(q)}。${q.how}${q.from?`<br><a href="#l-${q.from.id}">回去复习：第${q.from.lv}级 · ${q.from.t} →</a>`:''}${q.story?`<br><a href="#${q.story.id}">复习故事：${q.story.title}</a>`:''}`)):'';
    return `<li class="q exq${E.done?(ok?' good':' bad'):''}"><p>${q.q}</p>${inner}${res}</li>`;
  }).join('');
  let head;
  if(E.done){
    const sc=E.score,okN=E.qs.filter((q,i)=>right(q,E.a[i])).length;
    const grade=sc>=90?'优秀 ⭐':sc>=80?'良好 👍':sc>=60?'及格 ✓':'继续加油 💪';
    const wrongMap=new Map();E.qs.forEach((q,i)=>{if(q.from&&!right(q,E.a[i]))wrongMap.set(q.from.id,q.from)});
    const wrongLinks=[...wrongMap.values()].map(l=>`<a class="wchip" href="#l-${l.id}">复习：第${l.lv}级 · ${esc(l.t)} →</a>`).join('');
    head=`<div class="pane" style="margin-bottom:16px"><div class="score"><span class="big fun">${sc} 分</span><span>${grade} · 答对 ${okN} / ${n} 题</span></div>${teach(sc>=90?'太棒了！你学得非常扎实，继续保持！':sc>=75?'成绩不错哦！把下面几道错题的讲解看懂，就能冲满分！':'没关系，做考卷就是帮我们把还没掌握牢的知识点找出来。跟着下面薄弱课清单回去再看一遍，下次一定大进步！')}${wrongLinks?`<h4 class="subh">📌 本次错题对应复习课（点标题直接回去学）</h4><div class="wchips">${wrongLinks}</div>`:''}</div>`;
  } else head=`<div class="exbar"><span>共 ${n} 题 · 已答 <b id="exCnt">${doneCnt()}</b> / ${n} 题</span><span id="clock">不限时间，慢慢想</span></div>`;
  app.innerHTML=`<main class="wrap exam" style="--c:${SUBC[opt.sub]||'var(--blue)'}"><p class="crumb">${opt.crumb}</p><h2 class="h2">${opt.title}</h2>
  <p class="printonly">姓名：＿＿＿＿＿＿　日期：＿＿＿＿＿＿　得分：＿＿＿＿ / 100</p>
  ${head}<ol class="exlist">${body}</ol>
  <div class="row noprint">${E.done?`<button class="go" id="again">再换一套新题</button>`:`<button class="go" id="submit">做完了，交卷对答案</button>`}<button class="alt" id="print">🖨️ 打印这张卷子</button><a class="alt" href="#exams" style="text-decoration:none;display:inline-flex;align-items:center;padding:8px 16px;border-radius:12px">换其他考卷</a></div>
  <div class="nav noprint"><a href="${opt.backHref}">${opt.backTxt}</a>${opt.nextHref?`<a href="${opt.nextHref}">${opt.nextTxt}</a>`:''}</div></main>`;
  app.querySelectorAll('.exam [data-o]').forEach(b=>b.onclick=()=>{E.a[+b.dataset.i]=+b.dataset.o;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('picked',x===b));if($('exCnt'))$('exCnt').textContent=doneCnt()});
  app.querySelectorAll('.exam input[data-i]').forEach(inp=>inp.oninput=()=>{const i=+inp.dataset.i;(E.a[i]=E.a[i]||[])[+inp.dataset.k]=inp.value;if($('exCnt'))$('exCnt').textContent=doneCnt()});
  const pr=$('print');pr.onclick=()=>{try{window.print()}catch(e){}};
  if(E.done){$('again').onclick=()=>{E.fresh=true;runExam(opt);scrollTo(0,0)};return}
  $('submit').onclick=()=>{
    const left=n-doneCnt();
    if(left&&!$('submit').dataset.sure){$('submit').dataset.sure=1;$('submit').textContent=`还有 ${left} 题没做，确定交卷吗？`;return}
    E.done=true;E.secs=(Date.now()-E.t0)/1000;
    E.score=Math.round(E.qs.filter((q,i)=>right(q,E.a[i])).length*per);
    P.ex[opt.key]=Math.max(P.ex[opt.key]||0,E.score);save();
    runExam(opt);scrollTo(0,0);
  };
  clearInterval(window.__clk);window.__clk=setInterval(()=>{const c=$('clock');if(!c||E.done){clearInterval(window.__clk);return}const s=Math.floor((Date.now()-E.t0)/1000);c.textContent=`用时 ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`},1000);
}
function right(q,st){if(st==null)return false;if(q.type==='mc')return st===q.ans;return q.ans.every((v,k)=>Math.abs(parseFloat(String(st[k]).replace(/[−—－]/g,'-'))-v)<1e-6)}

/* ---------- 小游戏 ---------- */
P.games=P.games||{};
const gwrap=(t,inner)=>`<main class="wrap"><p class="crumb"><a href="#games">玩一玩</a></p><h2 class="h2">${t}</h2>${inner}<div class="nav"><a href="#games">← 回到小游戏</a><a href="#">回到目录</a></div></main>`;
const unlockedLv=()=>{const all=path();const nx=all.find(l=>!P.done[l.id]);return nx?nx.lv:LVS().slice(-1)[0]};

/* 1 翻牌配对 */
function gMatch(){
  CTX='小游戏：翻牌配对，把汉字词语和拼音配成一对。';
  const pool=shuffle(ALLW.filter(x=>x.s.lv<=Math.max(2,unlockedLv()))).filter((x,i,a)=>a.findIndex(y=>y.w[0]===x.w[0])===i).slice(0,6);
  const cards=shuffle(pool.flatMap((x,i)=>[{k:i,t:x.w[0],hz:1},{k:i,t:x.w[1]}]));
  let open=[],got=0,moves=0,lock=false,t0=Date.now();
  app.innerHTML=gwrap('翻牌配对',`<p>翻开两张牌，把<b>词语</b>和它的<b>拼音</b>配成一对。用的步数越少越厉害！</p><p class="gstat" id="gs">步数：0　配对：0 / 6</p><div class="mgrid">${cards.map((c,i)=>`<button class="mcard" data-i="${i}" aria-label="翻牌"><span>${c.t}</span></button>`).join('')}</div><div id="gend"></div>`);
  app.querySelectorAll('.mcard').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.i,c=cards[i];if(lock||b.classList.contains('up'))return;
    b.classList.add('up');if(c.hz)say(c.t);open.push([b,c]);
    if(open.length===2){moves++;const [[b1,c1],[b2,c2]]=open;open=[];
      if(c1.k===c2.k&&c1.hz!==c2.hz){got++;b1.classList.add('done');b2.classList.add('done')}
      else{lock=true;setTimeout(()=>{b1.classList.remove('up');b2.classList.remove('up');lock=false},900)}
      $('gs').textContent=`步数：${moves}　配对：${got} / 6`;
      if(got===6){const best=P.games.match;if(!best||moves<best){P.games.match=moves;save()}
        $('gend').innerHTML=`<div class="done fun">全部配对成功！用了 ${moves} 步，${Math.round((Date.now()-t0)/1000)} 秒${!best||moves<best?'，新纪录！':''}<br><button class="go" id="gagain" style="margin-top:8px">再玩一局</button></div>`;$('gagain').onclick=gMatch;say('太棒了')}}
  });
}

/* 2 60 秒口算挑战 */
function gSpeed(){
  CTX='小游戏：60 秒口算挑战。';
  const lvs=LVS().filter(l=>EXG[l]);
  app.innerHTML=gwrap('60 秒口算挑战',`<p>60 秒里，能答对几道题？选一个难度开始吧！答错不扣分，但会浪费时间哦。</p><div class="filters">${lvs.map(l=>`<button data-g="${l}">第${l}级${P.games['speed'+l]?`<small>（最高 ${P.games['speed'+l]}）</small>`:''}</button>`).join('')}</div><div id="sp"></div>`);
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>speedRun(+b.dataset.g));
}
function speedRun(lv){
  let score=0,end=Date.now()+60000,cur;
  const box=$('sp');
  const nextQ=()=>{let c;for(let k=0;k<20;k++){c=GEN[pick(EXG[lv])]();if(c.ans.length===1&&!/几点|小时/.test(c.q))break}
    const a=c.ans[0],set=new Set([a]);while(set.size<4){const d=a+pick([-10,-2,-1,1,2,10,Math.round(a*.1)||3]);if((d>=0||a<0)&&d!==a)set.add(Math.round(d*100)/100)}
    cur={c,a,opts:shuffle([...set])};
    box.innerHTML=`<div class="pane"><p class="gstat"><span id="tm">60</span> 秒　得分：<b>${score}</b></p><p class="mq">${c.q}</p><div class="sopts">${cur.opts.map(o=>`<button data-v="${o}">${o}</button>`).join('')}</div></div>`;
    box.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{if(Math.abs(+b.dataset.v-cur.a)<1e-6){score++;nextQ()}else{b.classList.add('wrong');b.disabled=true}});
    tick()};
  const tick=()=>{const t=$('tm');if(t)t.textContent=Math.max(0,Math.ceil((end-Date.now())/1000))};
  clearInterval(window.__sp);window.__sp=setInterval(()=>{if(!$('sp')){clearInterval(window.__sp);return}tick();if(Date.now()>=end){clearInterval(window.__sp);
    const k='speed'+lv,best=P.games[k]||0;if(score>best){P.games[k]=score;save()}
    box.innerHTML=`<div class="done fun">时间到！你答对了 ${score} 道题${score>best?'，新纪录！':''}<br><button class="go" id="sagain" style="margin-top:8px">再来一次</button></div>`;$('sagain').onclick=()=>speedRun(lv);say('时间到')}},250);
  nextQ();
}

/* 3 偏旁拼字 */
const FAM=[
['青',[['氵','清','qīng','（ ）水'],['日','晴','qíng','（ ）天'],['目','睛','jīng','眼（ ）'],['讠','请','qǐng','（ ）坐'],['忄','情','qíng','心（ ）']]],
['包',[['扌','抱','bào','拥（ ）'],['氵','泡','pào','（ ）泡'],['饣','饱','bǎo','吃（ ）'],['⻊','跑','pǎo','（ ）步'],['火','炮','pào','鞭（ ）']]],
['马',[['女','妈','mā','（ ）妈'],['口','吗','ma','你好（ ）'],['石','码','mǎ','号（ ）'],['虫','蚂','mǎ','（ ）蚁']]],
['古',[['木','枯','kū','（ ）叶'],['艹','苦','kǔ','（ ）瓜'],['女','姑','gū','（ ）姑'],['口','咕','gū','（ ）咚']]],
['交',[['木','校','xiào','学（ ）'],['饣','饺','jiǎo','（ ）子'],['⻊','跤','jiāo','摔（ ）'],['车','较','jiào','比（ ）']]],
['方',[['讠','访','fǎng','拜（ ）'],['户','房','fáng','（ ）子'],['攵','放','fàng','（ ）学'],['纟','纺','fǎng','（ ）织']]],
['其',[['方','旗','qí','国（ ）'],['月','期','qī','星（ ）'],['欠','欺','qī','（ ）负'],['木','棋','qí','下（ ）'],['土','基','jī','（ ）础']]],
['羊',[['氵','洋','yáng','海（ ）'],['礻','祥','xiáng','吉（ ）'],['木','样','yàng','（ ）子']]],
['主',[['亻','住','zhù','（ ）在'],['氵','注','zhù','（ ）意'],['木','柱','zhù','电线（ ）'],['马','驻','zhù','（ ）守']]],
['反',[['饣','饭','fàn','吃（ ）'],['木','板','bǎn','黑（ ）'],['贝','贩','fàn','小（ ）'],['辶','返','fǎn','（ ）回']]]
];
function gBuild(){
  CTX='小游戏：偏旁拼字，给部件加上偏旁变成新字。';
  let n=0,right=0;
  app.innerHTML=gwrap('偏旁拼字',`<p>同一个部件，加上不同的偏旁，就变成不同的字。看看词语里缺的是哪个字，选对偏旁！</p><div class="practice"><div class="pane" id="bq"></div><div id="bt"></div></div>`);
  const q=()=>{n++;const [base,list0]=pick(FAM);const list=list0.filter(x=>x[3]);const g=pick(list);const opts=shuffle([g,...shuffle(list0.filter(x=>x!==g)).slice(0,2)]);
    $('bq').innerHTML=`<p class="gstat">第 ${n} 题　答对 ${right} 题</p><p class="bline"><span class="hz2">${base}</span> + <span class="hz2 qm">?</span> = <span class="hz2 qm" id="bres">?</span></p><p class="mq wq">${g[3].replace('（ ）','<span class="blank">'+g[2]+'</span>')}</p><div class="opts row">${opts.map((o,j)=>`<button data-j="${j}" class="radb">${o[0]}</button>`).join('')}</div>`;
    $('bt').innerHTML=teach(`“${base}”是部件。想一想：${g[3].replace('（ ）','___')}，这个字读 ${g[2]}，和什么有关？`);
    let tried=0;
    $('bq').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.j];tried++;
      if(o===g){if(tried===1)right++;b.classList.add('right');$('bres').textContent=g[1];$('bres').classList.remove('qm');say(g[3].replace('（ ）',g[1]));
        $('bt').innerHTML=teach(`对了！${base} + ${g[0]} = <b>${g[1]}</b>（${g[2]}），${g[3].replace('（ ）',g[1])}。<br>同一个部件“${base}”还能组成：${list0.map(x=>x[1]).join('、')}。<br><button class="go" id="bn" style="margin-top:8px">下一题</button>`);$('bn').onclick=q}
      else{b.classList.add('wrong');b.disabled=true;$('bt').innerHTML=teach(`${base} + ${o[0]} = ${o[1]}（${o[2]}）${o[3]?'，比如'+o[3].replace('（ ）',o[1]):''}。不是这个字哦，再试试！`)}})};
  q();
}

/* 4 24 点 */
function solve24(ns){const E=1e-6;const go=a=>{if(a.length===1)return Math.abs(a[0].v-24)<E?a[0].s:null;
  for(let i=0;i<a.length;i++)for(let j=0;j<a.length;j++){if(i===j)continue;const x=a[i],y=a[j],rest=a.filter((_,k)=>k!==i&&k!==j);
    const c=[{v:x.v+y.v,s:`(${x.s} + ${y.s})`},{v:x.v*y.v,s:`${x.s} × ${y.s}`}];if(x.v>=y.v)c.push({v:x.v-y.v,s:`(${x.s} − ${y.s})`});if(Math.abs(y.v)>E)c.push({v:x.v/y.v,s:`${x.s} ÷ ${y.s}`});
    for(const z of c){const r=go([...rest,z]);if(r)return r}}return null};
  return go(ns.map(n=>({v:n,s:String(n)})))}
function g24(){
  CTX='小游戏：24 点。用四个数字和加减乘除算出 24，每个数字只能用一次。';
  let ns,sol;do{ns=[1,2,3,4].map(()=>rnd(1,10));sol=solve24(ns)}while(!sol);
  let tok=[],used=[];
  app.innerHTML=gwrap('24 点',`<p>用下面四个数，每个只用一次，加上 + − × ÷ 和括号，算出 <b>24</b>！</p>
  <div class="pane"><div class="cards24">${ns.map((n,i)=>`<button class="c24" data-n="${i}">${n}</button>`).join('')}</div>
  <div class="row ops">${['+','−','×','÷','(',')'].map(o=>`<button class="alt" data-o="${o}">${o}</button>`).join('')}<button class="alt" id="bk">⌫ 退格</button><button class="alt" id="clr">清空</button></div>
  <p class="expr" id="ex">点数字和符号，组成算式</p><div class="row"><button class="go" id="chk">算一算</button><button class="alt" id="hint">看答案</button><button class="alt" id="nx24">换一组</button></div><div id="r24"></div></div>`);
  const draw=()=>{$('ex').textContent=tok.length?tok.join(' '):'点数字和符号，组成算式';app.querySelectorAll('[data-n]').forEach(b=>b.disabled=used.includes(+b.dataset.n))};
  app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const i=+b.dataset.n;if(used.includes(i))return;tok.push(String(ns[i]));used.push(i);draw()});
  app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{tok.push(b.dataset.o);draw()});
  $('bk').onclick=()=>{const t=tok.pop();if(t&&/^\d+$/.test(t))used.pop();draw()};
  $('clr').onclick=()=>{tok=[];used=[];draw()};
  $('nx24').onclick=g24;
  $('hint').onclick=()=>{$('r24').innerHTML=teach(`一种答案：${sol.replace(/^\((.*)\)$/,'$1')} = 24`)};
  $('chk').onclick=()=>{
    if(used.length<4){$('r24').innerHTML=teach('四个数都要用上哦！');return}
    let v;try{const js=tok.join('').replace(/−/g,'-').replace(/×/g,'*').replace(/÷/g,'/');if(!/^[\d+\-*/()]+$/.test(js))throw 0;v=Function('return ('+js+')')()}catch(e){$('r24').innerHTML=teach('这个算式写得不完整，检查一下符号和括号。');return}
    if(Math.abs(v-24)<1e-6){P.games.t24=(P.games.t24||0)+1;save();say('二十四，答对了');$('r24').innerHTML=`<div class="done fun">算对了！你已经解出 ${P.games.t24} 组 24 点<br><button class="go" id="n24b" style="margin-top:8px">下一组</button></div>`;$('n24b').onclick=g24}
    else $('r24').innerHTML=teach(`你的算式等于 ${Math.round(v*100)/100}，还不是 24，再想想！`)};
  draw();
}
/* ---------- 辅助课：学打字 ---------- */
const TY=window.TYPING||[];P.type=P.type||{};
const KROWS=['qwertyuiop','asdfghjkl;','zxcvbnm,./'];
const FINGER={};[['qaz','左手小指',0],['wsx','左手无名指',1],['edc','左手中指',2],['rfvtgb','左手食指',3],['yhnujm','右手食指',4],['ik,','右手中指',5],['ol.','右手无名指',6],['p;/','右手小指',7]].forEach(([ks,n,c])=>[...ks].forEach(k=>FINGER[k]=[n,c]));FINGER[' ']=['大拇指',8];
const kbd=()=>`<div class="kbd">${KROWS.map((r,i)=>`<div class="krow" style="margin-left:${i*18}px">${[...r].map(k=>`<span class="key f${FINGER[k][1]}${k==='f'||k==='j'?' bump':''}" data-k="${k}">${k===';'?';':k.toUpperCase()}</span>`).join('')}</div>`).join('')}<div class="krow"><span class="key f8 space" data-k=" ">空格</span></div></div>`;
const toneless=p=>p.replace(/[ǖǘǚǜü]/g,'v').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'').toLowerCase();
function typing(n){
  const L=TY[n-1];if(!L){home();return}
  CTX=`辅助课·学打字 第${n}课「${L.t}」：${plain(L.talk.join(' '))}`;
  const steps=L.talk,done=P.type[n];
  app.innerHTML=`<main class="wrap" style="--c:#0f9b8e"><p class="crumb"><a href="#typing">目录</a> › 辅助课 · 学打字 › 第 ${n} 课</p>
  <span class="tag">打字</span><h2 class="h2" style="margin-top:6px">${L.t}</h2>
  <section class="pane talk"><h3 class="sec">刘老师一步一步讲</h3><div id="steps"></div>
  <div class="row"><button class="go" id="nextStep">我懂了，下一步 →</button><button class="alt" id="again">🔊 读这一步</button><button class="alt" id="stop">停止朗读</button></div></section>
  <section class="pane" id="after" hidden style="margin-top:20px"><h3 class="sec">动手练一练</h3><div id="tp"></div></section>
  <div class="nav"><a href="#typing">← 回到目录</a>${TY[n]?`<a href="#type-${n+1}">下一课：${TY[n].t} →</a>`:`<a href="#game-rain">去玩打字游戏 →</a>`}</div></main>`;
  let cur=done?steps.length:1;
  const draw=()=>{$('steps').innerHTML=steps.slice(0,cur).map((t,i)=>`<div class="step${i===cur-1?' cur':''}">${teach(`<span class="stepn">第 ${i+1} 步 / 共 ${steps.length} 步</span>${t}`)}</div>`).join('');
    const end=cur>=steps.length;$('nextStep').textContent=end?'讲完了，去练习 ↓':'我懂了，下一步 →';if(end&&$('after').hidden){$('after').hidden=false;startT()}};
  const speak=()=>say(plain(steps[cur-1]));
  $('nextStep').onclick=()=>{if(cur<steps.length){cur++;draw()}else $('after').scrollIntoView({behavior:'smooth'})};
  $('again').onclick=speak;$('stop').onclick=hush;
  const finish=msg=>{P.type[n]=1;save();$('tp').insertAdjacentHTML('beforeend',`<div class="done fun">${msg}<br><button class="alt" id="tredo" style="margin-top:8px">再练一遍</button>${TY[n]?` <a class="cont" href="#type-${n+1}" style="margin-top:8px">下一课 →</a>`:''}</div>`);$('tredo').onclick=startT};
  function startT(){({keys:keyDrill,ime:imeDrill,real:realDrill})[L.kind](L.items,finish)}
  draw();scrollTo(0,0);
}
function keyDrill(items,finish){
  let i=0,pos=0,ok=0,bad=0,t0=0;
  $('tp').innerHTML=`<p class="tline" id="tline"></p><p class="thint" id="thint"></p>${kbd()}<input id="tin" class="tin" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="在这里打字"><p class="gstat" id="tst">第 1 / ${items.length} 行</p>`;
  const tin=$('tin');
  const show=()=>{const s=items[i];$('tline').innerHTML=[...s].map((c,k)=>`<span class="${k<pos?'tok':k===pos?'tcur':''}">${c===' '?'&nbsp;':c}</span>`).join('');
    const c=s[pos];app.querySelectorAll('.key').forEach(k=>k.classList.toggle('lit',k.dataset.k===c));
    $('thint').innerHTML=c!=null?`下一个：<b>${c===' '?'空格':c.toUpperCase()}</b>　用<b>${FINGER[c]?FINGER[c][0]:'手指'}</b>`:'';
    $('tst').textContent=`第 ${i+1} / ${items.length} 行　打对 ${ok} 个　打错 ${bad} 个`};
  const hit=ch=>{if(i>=items.length)return;if(!t0)t0=Date.now();ch=ch.toLowerCase();const want=items[i][pos];
    if(ch===want){ok++;pos++;if(pos>=items[i].length){i++;pos=0;if(i>=items.length){show2();return}}}
    else{bad++;const k=app.querySelector(`.key[data-k="${CSS.escape(ch)}"]`);if(k){k.classList.add('miss');setTimeout(()=>k.classList.remove('miss'),300)}$('tline').classList.add('shake');setTimeout(()=>$('tline')&&$('tline').classList.remove('shake'),300)}
    show()};
  const show2=()=>{const sec=Math.max(1,(Date.now()-t0)/1000),acc=Math.round(ok/(ok+bad)*100);$('tline').textContent='全部打完！';$('thint').textContent='';app.querySelectorAll('.key').forEach(k=>k.classList.remove('lit'));tin.blur();
    finish(`正确率 ${acc}%，每分钟打 ${Math.round(ok/sec*60)} 个键。${acc>=90?'又准又稳！':'下次慢一点，争取打得更准。'}`)};
  tin.addEventListener('keydown',e=>{if(e.isComposing||e.keyCode===229){$('thint').innerHTML='<b style="color:var(--bad)">现在是中文输入法。请先切换到英文模式（Windows 按 Shift，苹果电脑按 Control + 空格），再打字母。</b>';return}
    if(e.key.length===1&&!e.ctrlKey&&!e.metaKey){e.preventDefault();hit(e.key)}});
  tin.addEventListener('input',()=>{const v=tin.value;tin.value='';for(const ch of v)hit(ch)});
  $('tp').onclick=()=>tin.focus();
  show();tin.focus();
}
function imeDrill(items,finish){
  let i=0,typed='',first=0,miss=false;
  $('tp').innerHTML=`<p class="thint">打出下面这个<b>${items[0][0].length>1?'词':'字'}</b>的拼音，再按<b>空格</b>（选第 1 个）或<b>数字键</b>选字。</p><div class="ime"><div class="imet" id="imet"></div><div class="imebox"><div class="imepy" id="imepy">&nbsp;</div><div class="imec" id="imec"></div></div><div class="imeout" id="imeout"></div></div><input id="tin" class="tin" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="在这里打拼音"><p class="gstat" id="tst"></p><div id="imh"></div>`;
  const tin=$('tin');let outs=[];
  const show=()=>{if(i>=items.length)return;const it=items[i];$('imet').innerHTML=`请打：<b class="hz2">${it[0]}</b>`;$('imepy').textContent=typed||'\u00a0';
    $('imec').innerHTML=typed===it[1]?it[2].map((c,k)=>`<button class="imecand" data-k="${k}">${k+1}.${c}</button>`).join(''):(typed&&it[1].startsWith(typed)?'<span class="soft">继续打……</span>':'');
    $('imeout').textContent=outs.join(' ');$('tst').textContent=`第 ${i+1} / ${items.length} 个　一次就选对 ${first} 个`;
    $('imec').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>choose(+b.dataset.k))};
  const choose=k=>{const it=items[i];if(typed!==it[1])return;
    if(it[2][k]===it[0]){if(!miss)first++;outs.push(it[0]);say(it[0]);i++;typed='';miss=false;$('imh').innerHTML='';if(i>=items.length){$('imeout').textContent=outs.join(' ');$('imepy').textContent='\u00a0';$('imec').innerHTML='';$('imet').textContent='全部打完！';tin.blur();finish(`${items.length} 个里，一次就选对 ${first} 个。${first===items.length?'太厉害了！':'选字前先看清楚，就能更准。'}`);return}}
    else{miss=true;$('imh').innerHTML=teach(`你选的是“${it[2][k]}”，我们要的是“${it[0]}”。它在第 ${it[2].indexOf(it[0])+1} 个，按数字 ${it[2].indexOf(it[0])+1}${it[2].indexOf(it[0])===0?' 或空格':''}。`)}
    show()};
  const key=ch=>{if(i>=items.length)return;const it=items[i];
    if(/^[a-z]$/.test(ch)){const t=typed+ch;if(it[1].startsWith(t)){typed=t;$('imh').innerHTML=''}else{$('imh').innerHTML=teach(`“${it[0]}”的拼音是 <b>${it[1]}</b>，下一个字母是 <b>${it[1][typed.length]}</b>。${/v/.test(it[1])&&!/v/.test(typed)?'记住：ü 用 v 来打。':''}`)}}
    else if(ch===' '){if(typed===it[1])choose(0)}else if(/^[1-9]$/.test(ch)){if(typed===it[1]&&+ch<=it[2].length)choose(+ch-1)}
    else if(ch==='Backspace')typed=typed.slice(0,-1);
    show()};
  tin.addEventListener('keydown',e=>{if(e.isComposing||e.keyCode===229){$('imh').innerHTML=teach('这个练习用的是网站自带的练习输入法，请先把电脑的输入法切换到<b>英文模式</b>。');return}
    if(e.key==='Backspace'||(e.key.length===1&&!e.ctrlKey&&!e.metaKey)){e.preventDefault();key(e.key.length===1?e.key.toLowerCase():e.key)}});
  tin.addEventListener('input',()=>{const v=tin.value;tin.value='';for(const ch of v)key(ch.toLowerCase())});
  $('tp').onclick=e=>{if(!e.target.closest('button'))tin.focus()};
  show();tin.focus();
}
function realDrill(items,finish){
  let i=0;const norm=s=>s.replace(/\s/g,'').replace(/,/g,'，').replace(/\.$/,'。').replace(/!/g,'！').replace(/\?/g,'？');
  $('tp').innerHTML=`<p class="thint">先切换到中文输入法，再照着打下面的句子，打完按回车或点“检查”。</p><p class="tline hz2" id="rt"></p><input id="rin" class="rin" autocomplete="off" aria-label="在这里打句子"><div class="row"><button class="go" id="rchk">检查</button><button class="alt" id="rskip">跳过这一句</button></div><p class="gstat" id="tst"></p><div id="rh"></div>`;
  const show=()=>{$('rt').textContent=items[i];$('rin').value='';$('tst').textContent=`第 ${i+1} / ${items.length} 句`;$('rin').focus()};
  const next=()=>{i++;if(i>=items.length){$('rt').textContent='全部打完！';$('rin').disabled=true;finish('你已经会用电脑打中文句子了！以后可以在“问刘老师”里打字提问。');return}show()};
  const chk=()=>{const v=norm($('rin').value),w=items[i];
    if(v===w){$('rh').innerHTML=teach('完全正确！');say(w);setTimeout(()=>{$('rh').innerHTML='';next()},900)}
    else if(v.replace(/[，。！？]/g,'')===w.replace(/[，。！？]/g,''))$('rh').innerHTML=teach('字都打对了！再看看<b>标点符号</b>：句子里的标点要一样哦。');
    else{let k=0;while(k<v.length&&v[k]===w[k])k++;$('rh').innerHTML=teach(`前 ${k} 个都对了。第 ${k+1} 个应该是“${w[k]}”${v[k]?`，你打的是“${v[k]}”`:''}。按退格键删掉再改一改。`)}};
  $('rchk').onclick=chk;$('rskip').onclick=next;
  $('rin').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();chk()}});
  show();
}
function typingHome(){
  CTX='辅助课·学打字目录。';
  app.innerHTML=`<main class="wrap"><p class="crumb"><a href="#">目录</a></p><h2 class="h2">辅助课 · 学打字</h2><p>学会用键盘打字母，再学会用拼音输入法打汉字。最好用有键盘的电脑来学。</p>
  <ol class="path">${TY.map((L,k)=>`<li class="${P.type[k+1]?'ok':''}"><a href="#type-${k+1}" style="--c:#0f9b8e"><span class="num">${k+1}</span><span class="tag">打字</span><span class="pt">${L.t}</span><span class="st">${P.type[k+1]?'学会了 ✓':''}</span></a></li>`).join('')}
  <li class="sep">打字游戏</li>
  <li><a href="#game-rain" style="--c:#0f9b8e"><span class="num">玩</span><span class="tag">游戏</span><span class="pt">字母雨：字母掉下来，快打掉它</span></a></li>
  <li><a href="#game-bubble" style="--c:#0f9b8e"><span class="num">玩</span><span class="tag">游戏</span><span class="pt">拼音泡泡：打出拼音，戳破泡泡</span></a></li></ol>
  <div class="nav"><a href="#">← 回到目录</a></div></main>`;
}
/* 打字游戏 1：字母雨 */
function gRain(){
  CTX='小游戏：字母雨，字母从上面掉下来，按对应的键把它打掉。';
  app.innerHTML=gwrap('字母雨',`<p>字母从天上掉下来，<b>按键盘上同样的字母</b>，就能把它打掉。掉到地上会扣一颗心，三颗心用完游戏结束。请先切换到<b>英文模式</b>。</p>
  <div class="filters"><button data-m="home">只有中间一排</button><button data-m="all">全部字母</button></div><div id="rainbox"></div>`);
  app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>rainRun(b.dataset.m));
}
function rainRun(mode){
  const pool=mode==='home'?'asdfghjkl':'abcdefghijklmnopqrstuvwxyz';
  $('rainbox').innerHTML=`<p class="gstat">得分 <b id="rs">0</b>　<span id="rl">❤❤❤</span>　${P.games['rain'+mode]?'最高 '+P.games['rain'+mode]:''}</p><div class="rain" id="rain" tabindex="0"><input id="tin" class="tin hid" autocomplete="off" autocapitalize="off" aria-label="打字"></div>`;
  const box=$('rain'),tin=$('tin');let drops=[],score=0,life=3,last=0,gap=1400,speed=40,alive=true,id=0;
  const H=()=>box.clientHeight;
  const spawn=()=>{const c=pick([...pool]);const el=document.createElement('span');el.className='drop';el.textContent=c.toUpperCase();el.style.left=rnd(4,88)+'%';box.appendChild(el);drops.push({c,el,y:-40,id:id++})};
  const hit=ch=>{if(!alive)return;ch=ch.toLowerCase();let best=null;for(const d of drops)if(d.c===ch&&(!best||d.y>best.y))best=d;
    if(best){score++;$('rs').textContent=score;best.el.classList.add('pop');setTimeout(()=>best.el.remove(),200);drops=drops.filter(d=>d!==best);if(score%8===0){gap=Math.max(500,gap-120);speed+=6}}
    else{box.classList.add('shake');setTimeout(()=>box.classList.remove('shake'),250)}};
  const over=()=>{alive=false;const k='rain'+mode,b=P.games[k]||0;if(score>b){P.games[k]=score;save()}
    $('rainbox').insertAdjacentHTML('beforeend',`<div class="done fun">游戏结束！得分 ${score}${score>b?'，新纪录！':''}<br><button class="go" id="ragain" style="margin-top:8px">再玩一次</button></div>`);$('ragain').onclick=()=>rainRun(mode);say('游戏结束')};
  let t=performance.now();
  const loop=now=>{if(!alive||!document.body.contains(box))return;const dt=(now-t)/1000;t=now;
    if(now-last>gap){spawn();last=now}
    for(const d of drops.slice()){d.y+=speed*dt;d.el.style.transform=`translateY(${d.y}px)`;if(d.y>H()-40){d.el.remove();drops=drops.filter(x=>x!==d);life--;$('rl').textContent='❤'.repeat(Math.max(0,life))+'♡'.repeat(3-Math.max(0,life));if(life<=0){over();return}}}
    requestAnimationFrame(loop)};
  tin.addEventListener('keydown',e=>{if(e.isComposing||e.keyCode===229)return;if(e.key.length===1){e.preventDefault();hit(e.key)}});
  tin.addEventListener('input',()=>{const v=tin.value;tin.value='';for(const ch of v)hit(ch)});
  box.onclick=()=>tin.focus();tin.focus();requestAnimationFrame(loop);
}
/* 打字游戏 2：拼音泡泡 */
function gBubble(){
  CTX='小游戏：拼音泡泡，打出词语的拼音（不带声调，ü 用 v）戳破泡泡。';
  const W=window.TYPEWORDS||[];
  app.innerHTML=gwrap('拼音泡泡',`<p>泡泡里有词语，<b>打出它的拼音</b>（不打声调，ü 用 v，字母连着打），泡泡就会破。60 秒内能戳破几个？请切换到<b>英文模式</b>。</p>
  <label class="chk"><input type="checkbox" id="bpy" checked> 显示拼音提示</label>
  <p class="gstat"><span id="btm">60</span> 秒　戳破 <b id="bs">0</b> 个　${P.games.bubble?'最高 '+P.games.bubble:''}</p>
  <div class="bubbles" id="bb"></div><input id="bin" class="rin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="在这里打拼音" aria-label="打拼音"><div id="bend"></div>`);
  let score=0,end=Date.now()+60000,alive=true;const bb=$('bb');
  const add=()=>{const w=pick(W);const el=document.createElement('button');el.className='bub2';el.innerHTML=`<span class="hz">${w[0]}</span><small>${w[1]}</small>`;el.dataset.p=w[1];el.style.left=rnd(2,80)+'%';el.style.animationDuration=rnd(9,13)+'s';el.onclick=()=>{say(w[0]);$('bin').focus()};bb.appendChild(el);el.addEventListener('animationend',()=>el.remove())};
  const sync=()=>bb.classList.toggle('nopyh',!$('bpy').checked);$('bpy').onchange=sync;
  $('bin').addEventListener('input',()=>{if(!alive)return;const v=toneless($('bin').value);const el=[...bb.children].find(e=>e.dataset.p===v&&!e.classList.contains('pop'));
    if(el){score++;$('bs').textContent=score;el.classList.add('pop');say(el.querySelector('.hz').textContent);setTimeout(()=>el.remove(),250);$('bin').value=''}});
  for(let k=0;k<3;k++)setTimeout(add,k*700);
  const iv=setInterval(()=>{if(!document.body.contains(bb)){clearInterval(iv);return}const left=Math.max(0,Math.ceil((end-Date.now())/1000));$('btm').textContent=left;
    if(bb.children.length<5)add();
    if(left<=0){clearInterval(iv);alive=false;bb.innerHTML='';const b=P.games.bubble||0;if(score>b){P.games.bubble=score;save()}
      $('bend').innerHTML=`<div class="done fun">时间到！戳破了 ${score} 个泡泡${score>b?'，新纪录！':''}<br><button class="go" id="bagain" style="margin-top:8px">再玩一次</button></div>`;$('bagain').onclick=gBubble;say('时间到')}},1000);
  $('bin').focus();
}
/* ---------- 更多小游戏 ---------- */
const GD=window.GDATA||{IDIOMS:[],POEMS:[],SORTS:[]};
const roundEnd=(box,msg,again)=>{box.innerHTML=`<div class="done fun">${msg}<br><button class="go" id="gagain" style="margin-top:8px">再玩一次</button></div>`;$('gagain').onclick=again;say('完成了')};
/* 5 成语填空 */
function gIdiom(){
  CTX='小游戏：成语填空，四字成语里缺一个字，从四个字里选出来。';
  let n=0,right=0;const N=10,used=new Set();
  app.innerHTML=gwrap('成语填空',`<p>每个成语缺了一个字，看看意思，选出正确的字。一共 ${N} 题。</p><div class="pane" id="iq"></div><div id="it"></div>`);
  const q=()=>{if(n>=N){const b=P.games.idiom||0;if(right>b){P.games.idiom=right;save()}roundEnd($('iq'),`答对 ${right} / ${N} 题${right>b?'，新纪录！':''}`,gIdiom);$('it').innerHTML='';return}
    n++;let g;do{g=pick(GD.IDIOMS)}while(used.has(g[0])&&used.size<GD.IDIOMS.length);used.add(g[0]);
    const k=rnd(0,3),c=g[0][k];const pool=[...new Set(GD.IDIOMS.flatMap(x=>[...x[0]]))].filter(x=>x!==c);const opts=shuffle([c,...shuffle(pool).slice(0,3)]);
    $('iq').innerHTML=`<p class="gstat">第 ${n} / ${N} 题　答对 ${right}</p><p class="idiom">${[...g[0]].map((x,i)=>i===k?'<span class="blank2">？</span>':x).join('')}</p><p class="wq">意思：${g[1]}</p><div class="sopts">${opts.map((o,j)=>`<button data-j="${j}">${o}</button>`).join('')}</div>`;
    $('it').innerHTML='';let tried=0;
    $('iq').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const o=opts[+b.dataset.j];tried++;
      if(o===c){if(tried===1)right++;b.classList.add('right');$('iq').querySelector('.idiom').textContent=g[0];say(g[0]);$('it').innerHTML=teach(`对了！<b>${g[0]}</b>：${g[1]}。<br><button class="go" id="in" style="margin-top:8px">下一题</button>`);$('in').onclick=q;$('iq').querySelectorAll('[data-j]').forEach(x=>x.disabled=true)}
      else{b.classList.add('wrong');b.disabled=true;$('it').innerHTML=teach('不是这个字，再想想这个成语怎么说。')}})};
  q();
}
/* 6 古诗排排队 */
function gPoem(){
  CTX='小游戏：古诗排排队，把打乱的诗句按正确顺序点出来。';
  const p=pick(GD.POEMS),lines=p[2];let k=0,miss=0;const sh=shuffle(lines.map((t,i)=>i));
  app.innerHTML=gwrap('古诗排排队',`<p>诗句被打乱了！按<b>正确的顺序</b>一句一句点出来。</p><div class="pane"><h3 class="sec" style="text-align:center">《${p[0]}》<small> ${p[1]}</small></h3><ol class="poemdone" id="pd"></ol><div class="poemopts">${sh.map(i=>`<button data-i="${i}">${lines[i]}</button>`).join('')}</div><div id="pr"></div></div>`);
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
    if(i===k){b.disabled=true;b.classList.add('right');$('pd').insertAdjacentHTML('beforeend',`<li>${lines[i]}</li>`);say(lines[i]);k++;
      if(k===lines.length){P.games.poem=(P.games.poem||0)+1;save();setTimeout(()=>say(lines.join('，')),900);$('pr').innerHTML=`<div class="done fun">排好了！${miss?'点错 '+miss+' 次':'一次都没错！'}<br>已经排好 ${P.games.poem} 首诗<br><button class="go" id="pn" style="margin-top:8px">下一首</button></div>`;$('pn').onclick=gPoem}}
    else{miss++;b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),500);$('pr').innerHTML=teach(k===0?'想一想，诗的第一句是哪一句？':`“${lines[k-1]}”的下一句是什么？`)}});
}
/* 7 分一分 */
function gSort(){
  CTX='小游戏：分一分，把东西分到正确的类别里。';
  app.innerHTML=gwrap('分一分',`<p>选一组题，把每样东西分到正确的类别里。</p><div class="filters">${GD.SORTS.map((s,i)=>`<button data-s="${i}">${s[0]}${P.games['sort'+i]?' ✓':''}</button>`).join('')}</div><div id="sb"></div>`);
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>sortRun(+b.dataset.s));
}
function sortRun(si){
  const [t,cats,items]=GD.SORTS[si],list=shuffle(items);let n=0,right=0;const box=$('sb');
  const q=()=>{if(n>=list.length){if(right===list.length){P.games['sort'+si]=1;save()}roundEnd(box,`${t}<br>分对 ${right} / ${list.length} 个${right===list.length?'，全对！':''}`,()=>sortRun(si));return}
    const it=list[n];box.innerHTML=`<div class="pane"><p class="gstat">第 ${n+1} / ${list.length} 个　分对 ${right}</p><p class="sortitem">${it[0]}</p><div class="sopts">${cats.map((c,j)=>`<button data-c="${j}">${c}</button>`).join('')}</div><div id="sf"></div></div>`;
    box.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const j=+b.dataset.c;box.querySelectorAll('[data-c]').forEach(x=>x.disabled=true);
      if(j===it[1]){right++;b.classList.add('right');say(it[0]+'，'+cats[j])}else{b.classList.add('wrong');box.querySelector(`[data-c="${it[1]}"]`).classList.add('right');$('sf').innerHTML=teach(`“${it[0]}”属于<b>${cats[it[1]]}</b>。`)}
      n++;setTimeout(q,j===it[1]?700:1800)})};
  q();
}
/* 8 比大小快手 */
function gCompare(){
  CTX='小游戏：比大小快手，60 秒内点出更大的数（整数、小数、分数、负数）。';
  app.innerHTML=gwrap('比大小快手',`<p>两个数，<b>点更大的那个</b>！60 秒能对几题？有小数、分数，还有负数哦。</p><div class="filters"><button data-m="1">简单：整数和小数</button><button data-m="2">挑战：加上分数和负数</button></div><div id="cb"></div>`);
  app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>cmpRun(+b.dataset.m));
}
function cmpRun(m){
  const box=$('cb');let score=0,end=Date.now()+60000;
  const num=()=>{const t=m===1?rnd(0,1):rnd(0,3);
    if(t===0){const v=rnd(1,999);return{v,s:String(v)}}
    if(t===1){const v=rnd(1,999)/100;return{v,s:String(v)}}
    if(t===2){const b=rnd(2,9),a=rnd(1,b-1);return{v:a/b,s:`<span class="frac"><span>${a}</span><span>${b}</span></span>`}}
    const v=-rnd(1,50);return{v,s:'−'+(-v)}};
  const nq=()=>{let a,b;do{a=num();b=num()}while(Math.abs(a.v-b.v)<1e-9);
    box.innerHTML=`<div class="pane"><p class="gstat"><span id="ctm">60</span> 秒　得分 <b>${score}</b></p><div class="cmp"><button data-k="0">${a.s}</button><span>和</span><button data-k="1">${b.s}</button></div></div>`;
    box.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{const big=a.v>b.v?0:1;if(+x.dataset.k===big){score++;nq()}else{x.classList.add('wrong');x.disabled=true}})};
  clearInterval(window.__cm);window.__cm=setInterval(()=>{if(!document.body.contains(box)){clearInterval(window.__cm);return}const t=$('ctm');if(t)t.textContent=Math.max(0,Math.ceil((end-Date.now())/1000));
    if(Date.now()>=end){clearInterval(window.__cm);const k='cmp'+m,b=P.games[k]||0;if(score>b){P.games[k]=score;save()}roundEnd(box,`时间到！答对 ${score} 题${score>b?'，新纪录！':''}`,()=>cmpRun(m))}},250);
  nq();
}
/* 9 找规律 */
function gPattern(){
  CTX='小游戏：找规律，看一串数，找出下一个数。';
  let n=0,right=0;const N=10;
  app.innerHTML=gwrap('找规律',`<p>看看这串数是怎么变化的，<b>下一个数</b>是几？一共 ${N} 题。</p><div class="pane" id="pq"></div><div id="pt"></div>`);
  const make=()=>{const t=rnd(0,5);let s=[],how;
    if(t===0){const a=rnd(1,20),d=rnd(2,9);for(let i=0;i<6;i++)s.push(a+d*i);how=`每次加 ${d}`}
    else if(t===1){const a=rnd(60,99),d=rnd(2,8);for(let i=0;i<6;i++)s.push(a-d*i);how=`每次减 ${d}`}
    else if(t===2){const a=rnd(1,3),r=rnd(2,3);for(let i=0;i<6;i++)s.push(a*r**i);how=`每次乘 ${r}`}
    else if(t===3){const a=rnd(1,4);for(let i=0;i<6;i++)s.push((a+i)**2);how=`是连续自然数的平方：${a}²、${a+1}²、${a+2}²……`}
    else if(t===4){let x=rnd(1,3),y=rnd(1,4);s=[x,y];for(let i=2;i<6;i++)s.push(s[i-1]+s[i-2]);how='每个数等于前面两个数的和'}
    else{const a=rnd(1,10),p=rnd(2,5),q=rnd(1,4);s=[a];for(let i=1;i<6;i++)s.push(s[i-1]+(i%2?p:q));how=`轮流加 ${p} 和加 ${q}`}
    return{s:s.slice(0,5),ans:s[5],how}};
  const q=()=>{if(n>=N){const b=P.games.pattern||0;if(right>b){P.games.pattern=right;save()}roundEnd($('pq'),`答对 ${right} / ${N} 题${right>b?'，新纪录！':''}`,gPattern);$('pt').innerHTML='';return}
    n++;const c=make();const set=new Set([c.ans]);while(set.size<4){const d=c.ans+pick([-3,-2,-1,1,2,3,5,-5]);if(d>0)set.add(d)}const opts=shuffle([...set]);
    $('pq').innerHTML=`<p class="gstat">第 ${n} / ${N} 题　答对 ${right}</p><p class="mq">${c.s.join('，')}，<span class="blank2">？</span></p><div class="sopts">${opts.map(o=>`<button data-v="${o}">${o}</button>`).join('')}</div>`;$('pt').innerHTML='';let tried=0;
    $('pq').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{tried++;if(+b.dataset.v===c.ans){if(tried===1)right++;b.classList.add('right');$('pq').querySelectorAll('[data-v]').forEach(x=>x.disabled=true);$('pt').innerHTML=teach(`对了！规律是：${c.how}。<br><button class="go" id="pn2" style="margin-top:8px">下一题</button>`);$('pn2').onclick=q}
      else{b.classList.add('wrong');b.disabled=true;$('pt').innerHTML=teach('再看看：相邻两个数差多少？或者是不是乘了什么？')}})};
  q();
}
const GAMES={
  match:{t:'翻牌配对',d:'把词语和拼音配成对，考考记忆力',c:'var(--red)',run:gMatch,best:()=>P.games.match?'最少 '+P.games.match+' 步':''},
  speed:{t:'60 秒口算',d:'限时抢答，看你能答对几道',c:'var(--math)',run:gSpeed,best:()=>{const v=Object.keys(P.games).filter(k=>k.startsWith('speed')).map(k=>P.games[k]);return v.length?'最高 '+Math.max(...v)+' 题':''}},
  build:{t:'偏旁拼字',d:'一个部件加上不同偏旁，变出新字',c:'var(--phy)',run:gBuild,best:()=>''},
  rain:{t:'字母雨',d:'字母掉下来，快按键打掉它',c:'#0f9b8e',run:gRain,best:()=>{const v=['rainhome','rainall'].map(k=>P.games[k]||0);return Math.max(...v)?'最高 '+Math.max(...v)+' 分':''}},
  bubble:{t:'拼音泡泡',d:'打出拼音，戳破词语泡泡',c:'#0f9b8e',run:gBubble,best:()=>P.games.bubble?'最高 '+P.games.bubble+' 个':''},
  idiom:{t:'成语填空',d:'四字成语缺一个字，选出来',c:'var(--red)',run:gIdiom,best:()=>P.games.idiom?'最多答对 '+P.games.idiom+' 题':''},
  poem:{t:'古诗排排队',d:'把打乱的诗句排回正确顺序',c:'var(--red)',run:gPoem,best:()=>P.games.poem?'已排好 '+P.games.poem+' 首':''},
  sort:{t:'分一分',d:'导体还是绝缘体？物理还是化学变化？',c:'var(--chem)',run:gSort,best:()=>{const v=Object.keys(P.games).filter(k=>/^sort\d/.test(k)).length;return v?'全对 '+v+' 组':''}},
  cmp:{t:'比大小快手',d:'60 秒点出更大的数，有分数和负数',c:'var(--math)',run:gCompare,best:()=>{const v=[P.games.cmp1||0,P.games.cmp2||0];return Math.max(...v)?'最高 '+Math.max(...v)+' 题':''}},
  pattern:{t:'找规律',d:'一串数，下一个是几？',c:'var(--math)',run:gPattern,best:()=>P.games.pattern?'最多答对 '+P.games.pattern+' 题':''},
  t24:{t:'24 点',d:'四个数字算出 24，锻炼数学脑',c:'#1f9d55',run:g24,best:()=>P.games.t24?'已解出 '+P.games.t24+' 组':''}
};

/* ---------- AI 老师 ---------- */
const CK=KEY+'-chat';
let chat=[];try{chat=JSON.parse(sessionStorage.getItem(CK)||'[]')}catch(e){}
let fam='';try{fam=localStorage.getItem(KEY+'-code')||''}catch(e){}
const esc=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.body.insertAdjacentHTML('beforeend',`<button id="askBtn" class="askbtn">${TEACHER}<span>问刘老师</span></button>
<section id="askBox" class="askbox" hidden aria-label="问刘老师"><header><b>问刘老师</b><span class="sub">有不懂的就问我吧</span><button id="askX" class="alt sm" aria-label="关闭">关闭</button></header>
<div id="askLog" class="asklog"></div>
<div id="askCode" class="askcode" hidden><label for="famCode">请爸爸妈妈输入家庭口令：</label><div class="row" style="margin:6px 0 0"><input id="famCode" autocomplete="off"><button class="go sm" id="famOk">确定</button></div></div>
<form id="askF" class="askf"><button type="button" class="mic" id="mic" aria-label="按一下说话"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="vertical-align:-3px"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke="currentColor" stroke-width="2" fill="none"/></svg> 说话</button><textarea id="askQ" rows="2" maxlength="300" placeholder="打字，或者按“说话”"></textarea><button class="go" id="askGo">问</button></form></section>`);
function drawChat(wait){
  const log=$('askLog');
  log.innerHTML=(chat.length?'':`<div class="m a">你好！我是刘老师，你也可以叫我 Jerry。读故事、做题时有不懂的，都可以问我。我能看到你现在在哪一页哦。</div>`)+chat.map(m=>`<div class="m ${m.role==='user'?'u':'a'}">${esc(m.content)}</div>`).join('')+(wait?'<div class="m a wait">刘老师想一想……</div>':'');
  log.scrollTop=log.scrollHeight;
}
const ERR={not_configured:'AI 老师还没有开通，请爸爸妈妈在 Cloudflare 里设置好 DeepSeek 密钥。',too_fast:'问得太快啦，休息一分钟再问吧。',no_balance:'AI 老师的额度用完了，请爸爸妈妈充值。',upstream:'刘老师有点忙，过一会儿再试试。',empty:'刘老师没听清，再问一次吧。',offline:'现在连不上 AI 老师。它只在正式网址上能用，也要连着网络。'};
async function send(q){
  chat.push({role:'user',content:q});drawChat(true);$('askGo').disabled=true;
  try{
    const r=await fetch('/api/ask',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({code:fam,context:CTX,messages:chat.filter(m=>!m.err).slice(-10).map(m=>({role:m.role,content:m.content}))})});
    const d=await r.json().catch(()=>({error:'offline'}));
    if(d.reply){chat.push({role:'assistant',content:d.reply});say(d.reply)}
    else if(d.error==='bad_code'){chat.pop();$('askCode').hidden=false;$('famCode').focus();$('askQ').value=q}
    else chat.push({role:'assistant',content:ERR[d.error]||ERR.offline,err:1});
  }catch(e){chat.push({role:'assistant',content:ERR.offline,err:1})}
  try{sessionStorage.setItem(CK,JSON.stringify(chat.filter(m=>!m.err)))}catch(e){}
  $('askGo').disabled=false;drawChat();
}
$('askBtn').onclick=()=>{const b=$('askBox');b.hidden=!b.hidden;if(!b.hidden){drawChat();$('askQ').focus()}};
$('askX').onclick=()=>{$('askBox').hidden=true;hush()};
$('famOk').onclick=()=>{fam=$('famCode').value.trim();try{localStorage.setItem(KEY+'-code',fam)}catch(e){}$('askCode').hidden=true;const q=$('askQ').value.trim();if(q){$('askQ').value='';send(q)}};
$('askF').onsubmit=e=>{e.preventDefault();const q=$('askQ').value.trim();if(!q)return;$('askQ').value='';send(q)};
$('askQ').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('askF').requestSubmit()}});

/* 麦克风 */
const MIC='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="vertical-align:-3px"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke="currentColor" stroke-width="2" fill="none"/></svg>';
{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const mb=$('mic');let rec=null,on=false;
 mb.onclick=()=>{
  if(!SR){chat.push({role:'assistant',content:'这个浏览器还不能用麦克风说话。请用电脑或安卓上的 Chrome，或者 iPhone、iPad 上的 Safari 打开；也可以用键盘上的话筒键说话。',err:1});drawChat();return}
  if(on){rec&&rec.stop();return}
  hush();rec=new SR();rec.lang='zh-CN';rec.interimResults=true;rec.continuous=false;
  let fin='';
  rec.onresult=e=>{let t='';fin='';for(const r of e.results){if(r.isFinal)fin+=r[0].transcript;else t+=r[0].transcript}$('askQ').value=fin+t};
  rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){chat.push({role:'assistant',content:'麦克风没有打开。请在浏览器弹出的提示里点“允许”，或者在浏览器设置里允许这个网站使用麦克风。',err:1});drawChat()}};
  rec.onend=()=>{on=false;mb.classList.remove('on');mb.innerHTML=MIC+' 说话';const q=$('askQ').value.trim();if(q){$('askQ').value='';send(q)}};
  try{rec.start();on=true;mb.classList.add('on');mb.textContent='在听…再按停止';$('askQ').value=''}catch(e){on=false}
 };}

/* ---------- 登录和进度同步 ---------- */
const AK=KEY+'-acct';
let ACC=null;try{ACC=JSON.parse(localStorage.getItem(AK)||'null')}catch(e){}
function mergeP(a,b){ // 合并两份进度：数字取大，对象逐项合并
  if(typeof a==='number'&&typeof b==='number')return Math.max(a,b);
  if(a&&b&&typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)){const o={...a};for(const k in b)o[k]=k in a?mergeP(a[k],b[k]):b[k];return o}
  return a===undefined?b:a;
}
const api=(path,body)=>fetch('/api/'+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}).then(r=>r.json()).catch(()=>({error:'offline'}));
let syncT=null;
window.__sync=()=>{if(!ACC)return;clearTimeout(syncT);syncT=setTimeout(async()=>{const r=await api('save',{token:ACC.token,data:P});if(r.error==='bad_token'){ACC=null;try{localStorage.removeItem(AK)}catch(e){}drawAcct()}},1500)};
function applyRemote(d){P=mergeP(P,d||{});P.st=P.st||{};P.ls=P.ls||{};P.done=P.done||{};P.ex=P.ex||{};P.read=P.read||{};P.math=P.math||{r:0,t:0};P.words=P.words||{r:0,t:0};try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}window.__sync();route()}
document.querySelector('.bar nav').insertAdjacentHTML('afterbegin','<button id="acctBtn"></button>');
document.body.insertAdjacentHTML('beforeend',`<div id="acctBox" class="modal" hidden><div class="pane mbox" role="dialog" aria-label="登录">
<h3 class="sec" id="acctTitle">登录</h3><div id="acctBody"></div></div></div>`);
function drawAcct(){$('acctBtn').textContent=ACC?ACC.name+' ✓':'登录';$('acctBtn').title=ACC?'已登录，进度会自动保存':'登录后，换设备进度也不会丢'}
const ERRA={name_taken:'这个名字已经有人用了，换一个吧。',bad_login:'名字或密码不对，再试一次。',bad_code:'家庭口令不对。',bad_input:'名字要填，密码至少 4 位。',too_fast:'试得太快啦，休息一分钟再来。',not_configured:'登录功能还在准备中，请稍后再试。',offline:'现在连不上网络，请检查网络后再试。'};
function acctForm(mode){
  const box=$('acctBody');
  if(ACC){$('acctTitle').textContent='我的账号';box.innerHTML=`<p>你好，<b>${esc(ACC.name)}</b>！你的学习进度会自动保存。换一台电脑或平板，用同样的名字和密码登录，就能接着学。</p><div class="row"><button class="alt" id="aOut">退出登录</button><button class="go" id="aClose">好的</button></div>`;
    $('aClose').onclick=()=>$('acctBox').hidden=true;
    $('aOut').onclick=async()=>{await api('logout',{token:ACC.token});ACC=null;try{localStorage.removeItem(AK)}catch(e){}drawAcct();$('acctBox').hidden=true};return}
  const reg=mode==='reg';
  $('acctTitle').textContent=reg?'第一次用：注册':'登录';
  box.innerHTML=`<form id="aF" class="aform"><label>名字<input id="aName" maxlength="20" autocomplete="username"></label>
  <label>密码（至少 4 位）<input id="aPw" type="password" maxlength="64" autocomplete="${reg?'new-password':'current-password'}"></label>
  ${reg?'<label>家庭口令（问爸爸妈妈）<input id="aCode" autocomplete="off"></label>':''}
  <p id="aMsg" class="fb no"></p>
  <div class="row"><button class="go">${reg?'注册并登录':'登录'}</button><button type="button" class="alt" id="aX">取消</button></div>
  <p class="note" style="margin-top:6px">${reg?'已经有账号了？<a href="#" id="aSw">去登录</a>':'第一次用？<a href="#" id="aSw">先注册一个账号</a>'}</p></form>`;
  $('aX').onclick=()=>$('acctBox').hidden=true;
  $('aSw').onclick=e=>{e.preventDefault();acctForm(reg?'login':'reg')};
  $('aName').focus();
  $('aF').onsubmit=async e=>{e.preventDefault();
    const body={name:$('aName').value.trim(),password:$('aPw').value};if(reg)body.code=$('aCode').value.trim();
    $('aMsg').textContent='请稍等……';
    const r=await api(reg?'register':'login',body);
    if(r.error){$('aMsg').textContent=ERRA[r.error]||'出了点问题，请再试一次。';return}
    ACC={name:r.name,token:r.token};try{localStorage.setItem(AK,JSON.stringify(ACC))}catch(e){}
    if(reg&&body.code&&!fam){fam=body.code;try{localStorage.setItem(KEY+'-code',fam)}catch(e){}}
    drawAcct();applyRemote(r.data);acctForm()};
}
$('acctBtn').onclick=()=>{$('acctBox').hidden=false;acctForm('login')};
$('acctBox').onclick=e=>{if(e.target.id==='acctBox')$('acctBox').hidden=true};
drawAcct();
if(ACC)api('load',{token:ACC.token}).then(r=>{if(r.error==='bad_token'){ACC=null;try{localStorage.removeItem(AK)}catch(e){}drawAcct()}else if(!r.error)applyRemote(r.data)});

/* ---------- 课外阅读馆（不考试 · 图文长见识） ---------- */
let rCat='全部';
const RCOL={'科技史':'#1865F2','地理':'#00838F','音乐':'#D9383A','美术':'#D97706','常识':'#2E9E4F','文明':'#6D28D9'};
function readingHome(){
  const RS=window.READINGS||[];
  const cats=['全部','科技史','地理','音乐','美术','常识','文明'];
  const list=rCat==='全部'?RS:RS.filter(r=>r.cat===rCat);
  const doneCnt=RS.filter(r=>P.read[r.id]).length;
  CTX='课外阅读馆：她正在挑选科技史、地理、音乐、美术或生活常识的课外阅读文章。';
  app.innerHTML=`<main class="wrap"><p class="crumb"><a href="#">目录</a> › 课外阅读馆</p>
  <h2 class="h2">📚 课外阅读馆 · 不考试，只为好玩和长见识</h2>
  ${teach('这里全都是课本里不一定考、但一个人知道以后会觉得世界超有趣的故事：科技史、奇妙地理、音乐美术和生活常识！挑你好奇的随便翻，已读完 <b>'+doneCnt+' / '+RS.length+'</b> 篇。')}
  <div class="filters" style="margin-top:16px">${cats.map(c=>{const n=c==='全部'?RS.length:RS.filter(r=>r.cat===c).length;return `<button data-rc="${c}" aria-pressed="${c===rCat}">${c} <small>(${n})</small></button>`}).join('')}</div>
  <div class="rgrid">${list.map(r=>`<a class="rcard" href="#read-${r.id}" style="--c:${RCOL[r.cat]||'var(--blue)'}"><div class="rpic">${window.readArt?readArt(r):''}</div><div class="rt"><div><span class="tag">${r.cat}</span>${P.read[r.id]?'<span class="donetag">读过了 ✓</span>':''}</div><h3>${r.t}</h3><p>${r.hook}</p></div></a>`).join('')}</div>
  <div class="nav"><a href="#">← 回到目录</a><a href="#exams">去考卷中心 →</a></div></main>`;
  app.querySelectorAll('[data-rc]').forEach(b=>b.onclick=()=>{rCat=b.dataset.rc;readingHome()});
}
function readArticle(id){
  const RS=window.READINGS||[],idx=RS.findIndex(r=>r.id===id),r=RS[idx];
  if(!r){readingHome();return}
  const prev=RS[idx-1],next=RS[idx+1];
  CTX=`课外阅读《${r.t}》（${r.cat}）：${plain(r.body.join(' '))} 冷知识：${r.fact}`;
  app.innerHTML=`<main class="wrap" style="--c:${RCOL[r.cat]||'var(--blue)'}"><p class="crumb"><a href="#">目录</a> › <a href="#reading">课外阅读馆</a> › ${r.cat}</p>
  <article class="pane"><span class="tag">${r.cat}</span><h2 class="h2" style="margin-top:8px">${r.t}</h2>
  <p class="lead" style="margin-top:4px">${r.hook}</p>
  <div class="rartwrap">${window.readArt?readArt(r):''}</div>
  <div class="row"><button class="alt sm" id="rSay">🔊 听刘老师读这篇文章</button><button class="alt sm" id="rStop">停止朗读</button></div>
  <div class="rbody">${r.body.map(p=>`<p>${p}</p>`).join('')}</div>
  <div class="whyfun"><b>💡 你知道吗？</b>${r.fact}</div>
  <div class="rlook"><b>🔍 现实里看一看：</b>${r.look}</div>
  <div class="finish" style="margin-top:18px" id="rFin"></div>
  </article>
  <div class="nav"><a href="#reading">← 回到课外阅读馆</a>${prev?`<a href="#read-${prev.id}">← 上一篇：${prev.t.slice(0,12)}…</a>`:''}${next?`<a href="#read-${next.id}">下一篇：${next.t.slice(0,12)}… →</a>`:''}</div></main>`;
  const drawF=()=>{
    $('rFin').innerHTML=P.read[r.id]?`<div class="done fun">这一篇读完啦 ✓ 见识又长了一点！</div>`:`<button class="go" id="rDone">这一篇我读完了 ✓</button>`;
    const b=$('rDone');if(b)b.onclick=()=>{P.read[r.id]=1;save();drawF()};
  };
  drawF();
  $('rSay').onclick=()=>say(plain(r.t+'。'+r.body.join(' ')+' 你知道吗？'+r.fact));
  $('rStop').onclick=hush;
}

/* ---------- 路由 ---------- */
function route(){hush();const h=location.hash.slice(1);const s=S.find(x=>x.id===h);
  const ls=h.startsWith('l-')&&LS.find(x=>x.id===h.slice(2));
  if(h==='roadmap'){roadmap();scrollTo(0,0);return}
  if(h==='exams'){examCenter();scrollTo(0,0);return}
  if(h==='reading'){readingHome();scrollTo(0,0);return}
  const rm=h.match(/^read-(r\d+)$/);if(rm){readArticle(rm[1]);scrollTo(0,0);return}
  const pm=h.match(/^paper-([\w-]+)$/);if(pm){stagePaper(pm[1]);scrollTo(0,0);return}
  const em=h.match(/^exam-([1-9]\d*)-([0-4]|all)$/),mm=h.match(/^math-([1-9]\d*)$/),wm=h.match(/^words-([1-9]\d*)$/),lm=h.match(/^lv-([1-9]\d*)$/),gm=h.match(/^game-(\w+)$/);
  const nm=h.match(/^notes(?:-([1-9]\d*))?$/);if(nm){notes(nm[1]?+nm[1]:0);scrollTo(0,0);return}
  const tm=h.match(/^type-(\d+)$/);if(tm){typing(+tm[1]);return}if(h==='typing'){typingHome();scrollTo(0,0);return}
  if(gm&&GAMES[gm[1]]){GAMES[gm[1]].run();scrollTo(0,0);return}
  if(s)story(s);else if(ls)lesson(ls);else if(em)exam(+em[1],em[2]==='all'?'全科综合':EXS[+em[2]]);else if(mm)math(+mm[1]);else if(wm)words(+wm[1]);
  else{home();if(lm){const el=$('lv-'+lm[1]);if(el){el.scrollIntoView();return}}}
  if(!s&&!ls)scrollTo(0,0)}
let py=true;try{py=localStorage.getItem(KEY+'-py')!=='0'}catch(e){}
const pb=$('pyBtn');
function setPy(){document.body.classList.toggle('nopy',!py);pb.textContent='拼音：'+(py?'开':'关');pb.setAttribute('aria-pressed',py)}
pb.onclick=()=>{py=!py;try{localStorage.setItem(KEY+'-py',py?'1':'0')}catch(e){}setPy()};
setPy();addEventListener('hashchange',route);route();
}
