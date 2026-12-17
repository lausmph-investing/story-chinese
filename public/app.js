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
s12:`<svg viewBox="0 0 300 160"><rect x="40" y="70" width="170" height="16" rx="3" fill="#9aa0a6"/><path d="M210 70 L250 78 L210 86Z" fill="#9aa0a6"/><rect x="30" y="58" width="12" height="40" rx="3" fill="#9aa0a6"/><g fill="#a0461e">${[[70,74,6],[95,80,8],[120,72,5],[150,79,7],[180,75,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${T(110,125,16,'铁 + 水 + 氧气 → 铁锈')}</svg>`
};
const TEACHER=`<svg viewBox="0 0 80 80" class="tav" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="#ffd23f"/><circle cx="40" cy="44" r="22" fill="#ffd9b3"/><path d="M18 40 Q20 16 40 16 Q60 16 62 40 Q56 26 40 26 Q24 26 18 40Z" fill="#3a2a1a"/><g fill="none" stroke="#1b2240" stroke-width="2.5"><circle cx="31" cy="44" r="6"/><circle cx="49" cy="44" r="6"/><line x1="37" y1="44" x2="43" y2="44"/></g><path d="M32 56 Q40 62 48 56" stroke="#e0412a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const teach=(html,id='')=>`<div class="teacher"${id?` id="${id}"`:''}>${TEACHER}<div class="bub"><b>方老师</b>${html}</div></div>`;

/* ---------- 存储 ---------- */
const KEY='ywkx-v2';
let P={st:{},ls:{},done:{},math:{r:0,t:0},words:{r:0,t:0}};
try{Object.assign(P,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
P.ls=P.ls||{};P.done=P.done||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const starsOf=s=>{const a=P.st[s.id]||{};return s.qs.filter((q,i)=>a[i]&&a[i].first===q[2]).length};
const totalQ=S.reduce((n,s)=>n+s.qs.length,0);
const total=()=>S.reduce((n,s)=>n+starsOf(s),0);

/* ---------- 朗读 ---------- */
function say(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='zh-CN';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
const plain=t=>t.replace(/<[^>]+>/g,'').replace(/[\[\]]/g,'');

const app=$('app');
let filter='全部';
let CTX='首页';
const para=(t,s)=>t.replace(/\[([^\]]+)\]/g,(m,w)=>{const x=s.words.find(v=>v[0]===w);return `<mark data-say="${w}"><ruby>${w}<rt>${x?x[1]:''}</rt></ruby></mark>`});
const bindSay=root=>root.querySelectorAll('[data-say]').forEach(e=>e.onclick=()=>say(e.dataset.say));

/* ---------- 首页 ---------- */
function home(){
  const subs=['全部','数学','物理','化学'];
  const pct=o=>o.t?Math.round(o.r/o.t*100)+'%':'还没做';
  CTX='首页：她正在选故事或练习。';
  app.innerHTML=`<header class="hero"><div class="wrap"><div><h1>故事里的语文课</h1><p>读数学、物理、化学的小故事，听方老师讲知识，认生字、做练习。答对一题，得一颗星！</p><span class="stars">我的星星：${total()} / ${totalQ}</span></div>${teach('你好！我是方老师。先挑一个故事读一读，读完我给你讲里面的知识。也可以去“口算练习”和“字词练习”，题目做不完哦！')}</div></header>
  <main class="wrap">
  <div class="tiles">
    <a class="tile" href="#math" style="--c:var(--math)"><span class="big fun">口算练习</span><span>加减乘除、钟表、应用题，题目自动出，做不完<br><small>答对率：${pct(P.math)}（${P.math.t} 题）</small></span></a>
    <a class="tile" href="#words" style="--c:var(--red)"><span class="big fun">字词练习</span><span>认拼音、找偏旁、选词填空，${S.reduce((n,s)=>n+s.words.length,0)} 个词、${S.reduce((n,s)=>n+s.zi.length,0)} 个生字<br><small>答对率：${pct(P.words)}（${P.words.t} 题）</small></span></a>
    <a class="tile" href="#exam" style="--c:#1f9d55"><span class="big fun">考试卷</span><span>每级都有语文、数学、科学卷，交卷马上打分，错题有讲解，还能打印</span></a>
    <a class="tile" href="#learn" style="--c:var(--phy)"><span class="big fun">学习资料</span><span>方老师讲课：语文、数学、科学，从第1级到第${Math.max(...LS.map(l=>l.lv))}级，${LS.length} 节课<br><small>已学会 ${LS.filter(l=>P.done[l.id]).length} 节</small></span></a>
  </div>
  <h2 class="h2">故事</h2>
  <div class="filters">${subs.map(x=>`<button data-f="${x}" aria-pressed="${x===filter}">${x}</button>`).join('')}</div>
  <div class="grid">${S.filter(s=>filter==='全部'||s.sub===filter).map(s=>{const n=starsOf(s);return `<a class="card" href="#${s.id}" style="--c:${COL[s.sub]}"><div class="pic">${PIC[s.id]}</div><div class="t"><span class="tag">${s.sub}</span><h3>${s.title}</h3><small>${s.lesson.t} · ${s.qs.length} 道题 <span class="got">${'★'.repeat(n)}${'☆'.repeat(s.qs.length-n)}</span></small></div></a>`}).join('')}</div>
  <p class="note">点黄色的词可以听发音，拼音可以在顶上开关。</p></main>`;
  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filter=b.dataset.f;home()});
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
  <div class="pane" style="margin-top:18px"><h3 class="sec">方老师小课</h3>${teach(lessonHtml)}</div></section>
  <aside><div class="pane"><h3 class="sec">生词卡</h3><div class="words">${s.words.map(w=>`<button class="word" data-say="${w[0]}"><span class="py">${w[1]}</span><span class="hz">${w[0]}</span><span class="en">${w[2]}</span></button>`).join('')}</div>
  <h3 class="sec">会写的字</h3><div class="zis">${s.zi.map(zCard).join('')}</div>
  <h3 class="sec">想一想</h3><div id="qs"></div></div></aside></div>
  <div class="nav"><a href="#">← 回到目录</a>${S[i+1]?`<a href="#${S[i+1].id}">下一篇：${S[i+1].title} →</a>`:`<a href="#math">去做口算练习 →</a>`}</div></main>`;
  $('read').onclick=()=>say(s.title+'。'+plain(s.text.join('')));
  $('stop').onclick=hush;
  $('sayL').onclick=()=>say(L.t+'。'+L.pts.join('')+'试一试：'+L.try);
  bindSay(app);quiz(s);scrollTo(0,0);
}
const zCard=z=>`<button class="zi" data-say="${z[0]}"><span class="py">${z[1]}</span><span class="hz">${z[0]}</span><span class="info">偏旁：${z[2]}<br>${z[3]}</span></button>`;

function quiz(s){
  const a=P.st[s.id]||(P.st[s.id]={});
  const box=$('qs');
  box.innerHTML=s.qs.map((q,i)=>{const st=a[i];return `<div class="q"><p>${i+1}. ${q[0]}</p><div class="opts">${q[1].map((o,j)=>{let c='';if(st&&st.last===j)c=j===q[2]?'right':'wrong';if(st&&st.solved&&j===q[2])c='right';return `<button data-q="${i}" data-o="${j}" class="${c}">${'ABC'[j]}. ${o}</button>`}).join('')}</div>${st?(st.solved?`<div class="fb ok">答对了！${q[3]}</div>`:teach('再想一想，换一个试试。<br>提示：回到故事里找一找。')):''}</div>`}).join('')
  +(s.qs.every((q,i)=>a[i]&&a[i].solved)?`<div class="done fun">这篇得到 ${starsOf(s)} / ${s.qs.length} 颗星<br><small style="font-size:15px">第一次就答对才得星。</small><br><button class="alt" id="redo" style="margin-top:8px">重新做</button></div>`:'');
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
Object.assign(GEN,{
'三位数乘一位数':()=>{const a=rnd(102,489),b=rnd(2,9);return{q:`${a} × ${b} = ?`,ans:[a*b],how:`竖式从个位乘起：${a%10} × ${b} = ${a%10*b}，满几十就向前一位进几；再乘十位、百位。结果是 ${a*b}。可以估一估：${a} 接近 ${Math.round(a/100)*100}，${Math.round(a/100)*100} × ${b} = ${Math.round(a/100)*100*b}，答案应该在它附近。`}},
'小数加减':()=>{const a=rnd(11,99)/10,b=rnd(11,99)/10;if(Math.random()<.5)return{q:`${a} + ${b} = ?`,ans:[r1(a+b)],how:`小数点对齐，从最低位算起：${a} + ${b} = ${r1(a+b)}。`};const x=Math.max(a,b),y=Math.min(a,b);return{q:`${x} − ${y} = ?`,ans:[r1(x-y)],how:`小数点对齐，从最低位算起，不够减就退位：${x} − ${y} = ${r1(x-y)}。`}},
'小数乘法':()=>{const a=rnd(11,59)/10,b=rnd(2,9);return{q:`${a} × ${b} = ?`,ans:[r1(a*b)],how:`先按整数算：${Math.round(a*10)} × ${b} = ${Math.round(a*10)*b}。${a} 有一位小数，所以积也点一位小数：${r1(a*b)}。`}},
'解方程':()=>{const x=rnd(2,20),a=rnd(2,9);if(Math.random()<.5)return{q:`${a}x = ${a*x}，x = ?`,ans:[x],how:`等号两边同时除以 ${a}：x = ${a*x} ÷ ${a} = ${x}。检验：${a} × ${x} = ${a*x}。`};const b=rnd(3,30);return{q:`x + ${b} = ${x+b}，x = ?`,ans:[x],how:`等号两边同时减去 ${b}：x = ${x+b} − ${b} = ${x}。`}},
'百分数':()=>{const n=pick([40,60,80,120,200,300,500]),p=pick([10,20,25,50,75]);return{q:`${n} 的 ${p}% 是多少？`,ans:[r1(n*p/100)],how:`求一个数的百分之几，用乘法：${n} × ${p}% = ${n} × ${p/100} = ${r1(n*p/100)}。`}},
'圆的周长':()=>{const r=rnd(1,10);return{q:`半径 ${r} 厘米的圆，周长是多少厘米？（π 取 3.14）`,ans:[r1(6.28*r)],how:`C = 2πr = 2 × 3.14 × ${r} = ${r1(6.28*r)}（厘米）。`}},
'圆的面积':()=>{const r=rnd(1,10);return{q:`半径 ${r} 米的圆，面积是多少平方米？（π 取 3.14）`,ans:[r1(3.14*r*r)],how:`S = πr² = 3.14 × ${r} × ${r} = ${r1(3.14*r*r)}（平方米）。`}}
});
const LV=Object.keys(GEN);
let M={lv:LV[0],cur:null,tries:0,streak:0};

function math(){
  app.innerHTML=`<main class="wrap"><h2 class="h2">口算练习</h2>
  <div class="filters">${LV.map(l=>`<button data-l="${l}" aria-pressed="${l===M.lv}">${l}</button>`).join('')}</div>
  <div class="practice"><div class="pane"><div id="mq"></div></div><div id="mt"></div></div>
  <p class="note">一共做了 ${P.math.t} 题，答对 ${P.math.r} 题。题目每次都不一样，可以一直练。</p>
  <div class="nav"><a href="#">← 回到目录</a><a href="#words">去字词练习 →</a></div></main>`;
  app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{M.lv=b.dataset.l;M.cur=null;math()});
  if(!M.cur)newM();else drawM();
}
function newM(){M.cur=GEN[M.lv]();M.tries=0;drawM();$('mt').innerHTML=teach(M.streak>=3?`连对 ${M.streak} 题，真厉害！继续加油！`:'算好了把答案填进去，按“检查”。不会也没关系，答错了我来讲。')}
function drawM(){
  const c=M.cur,lab=c.labels||['答案'];
  CTX=`口算练习（${M.lv}），当前题目：${c.q}。正确答案：${c.ans.join('，余数 ')}（不要直接告诉她答案，先引导）。解题思路：${plain(c.how)}`;
  $('mq').innerHTML=`<p class="mq">${c.q}</p><form id="mf" class="mform">${lab.map((l,i)=>`<label>${l}<input id="ma${i}" inputmode="decimal" autocomplete="off"></label>`).join('')}<button class="go">检查</button><button type="button" class="alt" id="skip">换一题</button></form><div id="mr"></div>`;
  $('ma0').focus({preventScroll:true});
  $('skip').onclick=newM;
  $('mf').onsubmit=e=>{e.preventDefault();
    const v=c.ans.map((_,i)=>parseFloat($('ma'+i).value));
    if(v.some(isNaN))return;
    const ok=v.every((x,i)=>Math.abs(x-c.ans[i])<1e-6);
    if(M.tries===0){P.math.t++;if(ok)P.math.r++;save()}
    M.tries++;
    if(ok){M.streak++;say('答对了');$('mr').innerHTML=`<div class="fb ok">答对了！</div><button class="go" id="nx">下一题</button>`;$('nx').onclick=newM;$('nx').focus();$('mt').innerHTML=teach(c.how)}
    else{M.streak=0;$('mt').innerHTML=teach((M.tries>1?`正确答案是 ${c.labels?c.ans.join('，余数 '):c.ans[0]}。`:'不对哦，看看我怎么想的，再试一次：')+'<br>'+c.how);$('mr').innerHTML=`<div class="fb no">再试一次${M.tries>1?'，或者换一题':''}。</div>`}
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
function words(){
  app.innerHTML=`<main class="wrap"><h2 class="h2">字词练习</h2>
  <div class="practice"><div class="pane"><div id="wq"></div></div><div id="wt"></div></div>
  <p class="note">一共做了 ${P.words.t} 题，答对 ${P.words.r} 题。题目从 ${S.length} 篇故事里随机出。</p>
  <div class="nav"><a href="#">← 回到目录</a><a href="#library">看生字词表 →</a></div></main>`;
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
function library(){
  CTX='学习资料页：知识小课、生字表、词语表。';
  const subs=['数学','物理','化学'];
  app.innerHTML=`<main class="wrap"><h2 class="h2">故事知识和生字词表</h2>
  <p>每个故事里的知识小课，还有全部生字的拼音、偏旁和组词。想学更多，去 <a href="#learn">学习资料</a>。</p>
  ${subs.map(sb=>`<h3 class="sec" style="color:${COL[sb]}">${sb}小课</h3><div class="lib">${S.filter(s=>s.sub===sb).map(s=>`<details class="pane" style="--c:${COL[sb]}"><summary><span class="tag">${sb}</span> ${s.lesson.t}</summary><ol>${s.lesson.pts.map(p=>`<li>${p}</li>`).join('')}</ol><p class="try">试一试：${s.lesson.try}</p><a href="#${s.id}">读故事《${s.title}》→</a></details>`).join('')}</div>`).join('')}
  <h3 class="sec">生字表</h3><p class="note" style="margin-top:0">点一下可以听读音。</p>
  <div class="zis all">${ALLZ.map(x=>zCard(x.z)).join('')}</div>
  <h3 class="sec">词语表</h3>
  <div class="scroll"><table class="wt"><thead><tr><th>词语</th><th>拼音</th><th>英文</th><th>故事</th></tr></thead><tbody>${ALLW.map(x=>`<tr><td><button class="lnk" data-say="${x.w[0]}">${x.w[0]}</button></td><td>${x.w[1]}</td><td>${x.w[2]}</td><td><a href="#${x.s.id}">${x.s.title}</a></td></tr>`).join('')}</tbody></table></div>
  <div class="nav"><a href="#">← 回到目录</a></div></main>`;
  bindSay(app);
}

/* ---------- 学习资料（分级课程） ---------- */
const LS=window.LESSONS||[];
const LVN=['','小种子','小嫩芽','小树苗','小树','大树','森林'];
const SUBC={'语文':'var(--red)','数学':'var(--math)','科学':'var(--chem)'};
let LLV=1,LSUB='全部';
function learn(){
  CTX='学习资料目录页。';
  const lvs=[1,2,3,4,5,6];
  const list=LS.filter(l=>l.lv===LLV&&(LSUB==='全部'||l.sub===LSUB));
  app.innerHTML=`<main class="wrap"><h2 class="h2">学习资料</h2>
  <p>跟着方老师一课一课学。每课先听讲解、看例子，再做小检查。全部答对，这一课就“学会了”。</p>
  <div class="filters lvtabs">${lvs.map(n=>{const has=LS.some(l=>l.lv===n);const d=LS.filter(l=>l.lv===n&&P.done[l.id]).length,t=LS.filter(l=>l.lv===n).length;return `<button data-lv="${n}" aria-pressed="${n===LLV}" ${has?'':'disabled'}>第${n}级 · ${LVN[n]}${has?`<small> ${d}/${t}</small>`:'<small> 准备中</small>'}</button>`}).join('')}</div>
  <div class="filters">${['全部','语文','数学','科学'].map(x=>`<button data-ls="${x}" aria-pressed="${x===LSUB}">${x}</button>`).join('')}</div>
  <div class="lgrid">${list.map(l=>`<a class="lcard" href="#l-${l.id}" style="--c:${SUBC[l.sub]}"><span class="tag">${l.sub}</span>${P.done[l.id]?'<span class="donetag">学会了 ✓</span>':''}<h3>${l.t}</h3><p>${l.intro}</p></a>`).join('')}</div>
  <div class="nav"><a href="#">← 回到目录</a><a href="#library">故事知识和生字词表 →</a></div></main>`;
  app.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{LLV=+b.dataset.lv;learn()});
  app.querySelectorAll('[data-ls]').forEach(b=>b.onclick=()=>{LSUB=b.dataset.ls;learn()});
}
function lesson(l){
  LLV=l.lv;
  const same=LS.filter(x=>x.lv===l.lv),k=same.indexOf(l),nx=same[k+1]||LS[LS.indexOf(l)+1];
  CTX=`学习资料第${l.lv}级 ${l.sub}课「${l.t}」：${l.intro} 要点：${l.pts.join(' ')} 例子：${l.ex.map(e=>e[0]+'：'+e[1]).join('；')} 小检查：${l.qs.map((q,i)=>(i+1)+'. '+q[0]+' 选项：'+q[1].join('/')+'（答案：'+q[1][q[2]]+'，先引导别直接说）').join('；')}`;
  app.innerHTML=`<main class="wrap" style="--c:${SUBC[l.sub]}"><p class="crumb"><a href="#learn">学习资料</a> › 第${l.lv}级 · ${LVN[l.lv]} › ${l.sub}</p>
  <div class="story"><section><div class="pane"><span class="tag">${l.sub}</span><h2>${l.t}</h2>
  ${teach(l.intro)}
  <h3 class="sec" style="margin-top:18px">要点</h3><ol class="pts">${l.pts.map(p=>`<li>${p}</li>`).join('')}</ol>
  <h3 class="sec">例子</h3><div class="exs">${l.ex.map(e=>`<div class="ex"><b>${e[0]}</b><span>${e[1]}</span></div>`).join('')}</div>
  <div class="row"><button class="go" id="sayLs">听老师讲</button><button class="alt" id="stop">停一停</button></div></div></section>
  <aside><div class="pane"><h3 class="sec">小检查</h3><div id="lq"></div></div>
  ${teach('哪里不懂，就点右下角的“问方老师”，我来给你讲。')}</aside></div>
  <div class="nav"><a href="#learn">← 回到第${l.lv}级</a>${nx?`<a href="#l-${nx.id}">下一课：${nx.t} →</a>`:''}</div></main>`;
  $('sayLs').onclick=()=>say(l.t+'。'+l.intro+l.pts.join('')+'例子：'+l.ex.map(e=>e[0]+'，'+e[1]).join('。'));
  $('stop').onclick=hush;
  lquiz(l);scrollTo(0,0);
}
function lquiz(l){
  const a=P.ls[l.id]||(P.ls[l.id]={});
  const box=$('lq');
  const all=l.qs.every((q,i)=>a[i]&&a[i].solved);
  if(all&&!P.done[l.id]){P.done[l.id]=1;save()}
  box.innerHTML=l.qs.map((q,i)=>{const st=a[i];return `<div class="q"><p>${i+1}. ${q[0]}</p><div class="opts">${q[1].map((o,j)=>{let c='';if(st&&st.last===j)c=j===q[2]?'right':'wrong';if(st&&st.solved&&j===q[2])c='right';return `<button data-q="${i}" data-o="${j}" class="${c}">${'ABCD'[j]}. ${o}</button>`}).join('')}</div>${st?(st.solved?`<div class="fb ok">答对了！${q[3]}</div>`:teach('再想一想。提示：看看左边的要点和例子。')):''}</div>`}).join('')
  +(all?`<div class="done fun">这一课学会了！<br><button class="alt" id="lredo" style="margin-top:8px">再做一遍</button></div>`:'');
  box.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.q,j=+b.dataset.o,q=l.qs[i];const st=a[i]||(a[i]={first:j});if(st.solved)return;st.last=j;if(j===q[2]){st.solved=true;say('答对了')}save();lquiz(l)});
  const r=$('lredo');if(r)r.onclick=()=>{P.ls[l.id]={};save();lquiz(l)};
}

/* ---------- 考试卷 ---------- */
const EXG={1:['20以内加减'],2:['100以内加减','乘法口诀'],3:['除法','有余数的除法','三位数乘一位数','认钟表','应用题'],4:['三位数乘一位数','小数加减','有余数的除法','应用题'],5:['小数乘法','解方程','小数加减','应用题'],6:['百分数','圆的周长','圆的面积','解方程']};
const EXS=['语文','数学','科学'];
P.ex=P.ex||{};
let E=null;
function examList(){
  CTX='考试卷目录页。';
  app.innerHTML=`<main class="wrap"><h2 class="h2">考试卷</h2>
  <p>每一级都有语文、数学、科学三张卷子。每次打开都是新的一套题，交卷后马上打分，方老师会讲错题。</p>
  <div class="exgrid">${[1,2,3,4,5,6].map(lv=>`<div class="pane exlv"><h3 class="fun">第${lv}级 · ${LVN[lv]}</h3>${EXS.map(sb=>{const b=P.ex[lv+sb];return `<a class="exbtn" href="#exam-${lv}-${EXS.indexOf(sb)}" style="--c:${SUBC[sb]}"><span>${sb}卷</span><small>${b!=null?'最好成绩 '+b+' 分':'还没考'}</small></a>`}).join('')}</div>`).join('')}</div>
  <div class="nav"><a href="#">← 回到目录</a><a href="#learn">去学习资料复习 →</a></div></main>`;
}
function makePaper(lv,sb){
  const qs=[];
  const lq=LS.filter(l=>l.lv===lv&&l.sub===sb).flatMap(l=>l.qs.map(q=>({type:'mc',q:q[0],opts:q[1],ans:q[2],how:q[3],from:l})));
  qs.push(...shuffle(lq));
  if(sb==='语文'){for(let k=0;k<8;k++){let c;for(let t=0;t<6&&!(c&&c.ans>=0&&c.opts.length===3);t++)c=pick(WGEN)();qs.push({type:'mc',q:c.q,opts:c.opts,ans:c.ans,how:c.how})}}
  if(sb==='数学'){const g=EXG[lv];for(let k=0;k<8;k++){const c=GEN[g[k%g.length]]();qs.push({type:'fill',q:c.q,ans:c.ans,labels:c.labels||['答案'],how:c.how})}}
  if(sb==='科学'){const sq=S.filter(s=>s.sub!=='数学').flatMap(s=>s.qs.map(q=>({type:'mc',q:q[0],opts:q[1],ans:q[2],how:q[3],story:s})));qs.push(...shuffle(sq).slice(0,4))}
  return qs;
}
function exam(lv,sb){
  if(!E||E.lv!==lv||E.sb!==sb||E.done&&E.fresh)E={lv,sb,qs:makePaper(lv,sb),a:{},t0:Date.now(),done:false};
  E.fresh=false;
  CTX=`第${lv}级${sb}考试卷。${E.done?'已经交卷，可以讲解错题。题目：'+E.qs.map((q,i)=>(i+1)+'. '+plain(q.q)+' 正确答案：'+(q.type==='mc'?q.opts[q.ans]:q.ans.join('，余数 '))).join('；'):'正在考试中：请不要告诉她任何题目的答案，只鼓励她认真思考、交卷后再讲解。'}`;
  const n=E.qs.length,per=100/n;
  const body=E.qs.map((q,i)=>{
    const st=E.a[i];
    let inner;
    if(q.type==='mc')inner=`<div class="opts">${q.opts.map((o,j)=>{let c='';if(E.done){if(j===q.ans)c='right';else if(st===j)c='wrong'}else if(st===j)c='picked';return `<button data-i="${i}" data-o="${j}" class="${c}" ${E.done?'disabled':''}>${'ABCD'[j]}. ${o}</button>`}).join('')}</div>`;
    else inner=`<div class="mform">${q.labels.map((l,k)=>`<label>${l}<input data-i="${i}" data-k="${k}" inputmode="decimal" autocomplete="off" value="${st&&st[k]!=null?esc(String(st[k])):''}" ${E.done?'disabled':''}></label>`).join('')}</div>`;
    const ok=E.done&&right(q,st);
    const res=E.done?(ok?`<div class="fb ok">✓ 答对了</div>`:teach(`正确答案：${q.type==='mc'?q.opts[q.ans]:q.ans.join('，余数 ')}。${q.how}${q.from?`<br><a href="#l-${q.from.id}">复习：${q.from.t}</a>`:''}${q.story?`<br><a href="#${q.story.id}">复习故事：${q.story.title}</a>`:''}`)):'';
    return `<li class="q exq${E.done?(ok?' good':' bad'):''}"><p>${q.q}</p>${inner}${res}</li>`;
  }).join('');
  let head;
  if(E.done){const sc=E.score;const wrongL=[...new Set(E.qs.filter((q,i)=>q.from&&!right(q,E.a[i])).map(q=>q.from.t))];
    head=`<div class="score"><span class="big fun">${sc} 分</span><span>用时 ${Math.round(E.secs/60)} 分钟 · 答对 ${E.qs.filter((q,i)=>right(q,E.a[i])).length} / ${n} 题</span></div>${teach(sc>=90?'太棒了！你学得真扎实！':sc>=70?'不错哦！看看下面的错题讲解，下次一定更好。':'没关系，考试是为了找到还不会的地方。'+(wrongL.length?'先去复习：'+wrongL.join('、')+'。':'看看下面的讲解吧。'))}`}
  else head=`<div class="exbar"><span>共 ${n} 题，每题 ${Math.round(per*10)/10} 分</span><span id="clock">用时 0:00</span></div>`;
  app.innerHTML=`<main class="wrap exam" style="--c:${SUBC[sb]}"><p class="crumb"><a href="#exam">考试卷</a> › 第${lv}级</p><h2 class="h2">第${lv}级 · ${sb}卷</h2>
  <p class="printonly">姓名：＿＿＿＿＿＿　日期：＿＿＿＿＿＿　得分：＿＿＿＿</p>
  ${head}<ol class="exlist">${body}</ol>
  <div class="row noprint">${E.done?`<button class="go" id="again">再考一套新题</button>`:`<button class="go" id="submit">交卷</button>`}<button class="alt" id="print">打印这张卷子</button></div>
  <div class="nav noprint"><a href="#exam">← 回到考试卷</a></div></main>`;
  app.querySelectorAll('.exam [data-o]').forEach(b=>b.onclick=()=>{E.a[+b.dataset.i]=+b.dataset.o;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('picked',x===b))});
  app.querySelectorAll('.exam input[data-i]').forEach(inp=>inp.oninput=()=>{const i=+inp.dataset.i;(E.a[i]=E.a[i]||[])[+inp.dataset.k]=inp.value});
  const pr=$('print');pr.onclick=()=>{try{window.print()}catch(e){}};
  if(E.done){$('again').onclick=()=>{E.fresh=true;exam(lv,sb);scrollTo(0,0)};return}
  $('submit').onclick=()=>{
    const left=E.qs.filter((q,i)=>E.a[i]==null||(q.type==='fill'&&!(E.a[i]||[]).some(v=>v!==''))).length;
    if(left&&!$('submit').dataset.sure){$('submit').dataset.sure=1;$('submit').textContent=`还有 ${left} 题没做，确定交卷？`;return}
    E.done=true;E.secs=(Date.now()-E.t0)/1000;
    E.score=Math.round(E.qs.filter((q,i)=>right(q,E.a[i])).length*per);
    const k=lv+sb;P.ex[k]=Math.max(P.ex[k]||0,E.score);save();
    exam(lv,sb);scrollTo(0,0);
  };
  clearInterval(window.__clk);window.__clk=setInterval(()=>{const c=$('clock');if(!c||E.done){clearInterval(window.__clk);return}const s=Math.floor((Date.now()-E.t0)/1000);c.textContent=`用时 ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`},1000);
}
function right(q,st){if(st==null)return false;if(q.type==='mc')return st===q.ans;return q.ans.every((v,k)=>Math.abs(parseFloat(st[k])-v)<1e-6)}

/* ---------- AI 老师 ---------- */
const CK=KEY+'-chat';
let chat=[];try{chat=JSON.parse(sessionStorage.getItem(CK)||'[]')}catch(e){}
let fam='';try{fam=localStorage.getItem(KEY+'-code')||''}catch(e){}
const esc=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.body.insertAdjacentHTML('beforeend',`<button id="askBtn" class="askbtn">${TEACHER}<span>问方老师</span></button>
<section id="askBox" class="askbox" hidden aria-label="问方老师"><header><b>问方老师</b><span class="sub">有不懂的就问我吧</span><button id="askX" class="alt sm" aria-label="关闭">关闭</button></header>
<div id="askLog" class="asklog"></div>
<div id="askCode" class="askcode" hidden><label for="famCode">请爸爸妈妈输入家庭口令：</label><div class="row" style="margin:6px 0 0"><input id="famCode" autocomplete="off"><button class="go sm" id="famOk">确定</button></div></div>
<form id="askF" class="askf"><textarea id="askQ" rows="2" maxlength="300" placeholder="比如：为什么影子会变长？"></textarea><button class="go" id="askGo">问</button></form></section>`);
function drawChat(wait){
  const log=$('askLog');
  log.innerHTML=(chat.length?'':`<div class="m a">你好！我是方老师。读故事、做题时有不懂的，都可以问我。我能看到你现在在哪一页哦。</div>`)+chat.map(m=>`<div class="m ${m.role==='user'?'u':'a'}">${esc(m.content)}</div>`).join('')+(wait?'<div class="m a wait">方老师想一想……</div>':'');
  log.scrollTop=log.scrollHeight;
}
const ERR={not_configured:'AI 老师还没有开通，请爸爸妈妈在 Cloudflare 里设置好 DeepSeek 密钥。',too_fast:'问得太快啦，休息一分钟再问吧。',no_balance:'AI 老师的额度用完了，请爸爸妈妈充值。',upstream:'方老师有点忙，过一会儿再试试。',empty:'方老师没听清，再问一次吧。',offline:'现在连不上 AI 老师。它只在正式网址上能用，也要连着网络。'};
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

/* ---------- 路由 ---------- */
function route(){hush();const h=location.hash.slice(1);const s=S.find(x=>x.id===h);
  const ls=h.startsWith('l-')&&LS.find(x=>x.id===h.slice(2));
  const em=h.match(/^exam-([1-6])-([0-2])$/);
  if(s)story(s);else if(ls)lesson(ls);else if(em)exam(+em[1],EXS[+em[2]]);else if(h==='exam')examList();else if(h==='learn')learn();else if(h==='math')math();else if(h==='words')words();else if(h==='library')library();else home();
  if(!s&&!ls)scrollTo(0,0)}
let py=true;try{py=localStorage.getItem(KEY+'-py')!=='0'}catch(e){}
const pb=$('pyBtn');
function setPy(){document.body.classList.toggle('nopy',!py);pb.textContent='拼音：'+(py?'开':'关');pb.setAttribute('aria-pressed',py)}
pb.onclick=()=>{py=!py;try{localStorage.setItem(KEY+'-py',py?'1':'0')}catch(e){}setPy()};
setPy();addEventListener('hashchange',route);route();
}
