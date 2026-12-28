/* 每堂课的轻量矢量插图引擎（按主题匹配场景 + 按课号微调配色与构图） */
window.lessonArt = function(l) {
  if (!l) return '';
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const h = hash((l.id || '') + (l.t || ''));

  /* 学科配色（对齐 Khan Academy + Duolingo 明亮学术风） */
  const PAL = {
    '语文': { bg: '#FFF5F5', bg2: '#FDE8E8', ink: '#8B1E24', acc: '#D9383A', soft: '#F6B8B8', pill: '#FFFFFF' },
    '数学': { bg: '#EFF5FF', bg2: '#DBEAFE', ink: '#0A2A66', acc: '#1865F2', soft: '#93C5FD', pill: '#FFFFFF' },
    '英语': { bg: '#ECFEFF', bg2: '#CFFAFE', ink: '#0E4F5C', acc: '#00838F', soft: '#67E8F9', pill: '#FFFFFF' },
    '科学': { bg: '#FFFBEB', bg2: '#FEF3C7', ink: '#78350F', acc: '#D97706', soft: '#FCD34D', pill: '#FFFFFF' },
    '生物': { bg: '#ECFDF5', bg2: '#D1FAE5', ink: '#14532D', acc: '#2E9E4F', soft: '#86EFAC', pill: '#FFFFFF' }
  };
  const p = PAL[l.sub] || PAL['数学'];
  const txt = (l.t || '') + ' ' + (l.sub || '');

  /* 提取最多 16 字的例题/要点标签 */
  const rawEx = (l.ex && l.ex[0] && l.ex[0][0]) ? String(l.ex[0][0]).replace(/<[^>]+>/g, '') : l.t;
  const chip = rawEx.length > 18 ? rawEx.slice(0, 17) + '…' : rawEx;
  const subLabel = `第${l.lv}级 · ${l.sub}`;
  const titleShort = l.t.length > 15 ? l.t.slice(0, 14) + '…' : l.t;

  /* 场景选择（画在右侧 360..620 区域，左侧 24..345 放结构化知识卡片） */
  let scene = '';
  const ox = 485, oy = 95;

  if (/DNA|遗传|基因|孟德尔|伴性|染色体|进化/.test(txt)) {
    /* DNA 双螺旋 + 碱基对 */
    let rungs = '';
    for (let i = 0; i < 9; i++) {
      const x = 385 + i * 25;
      const dy = Math.sin(i * 0.85 + (h % 3)) * 34;
      rungs += `<line x1="${x}" y1="${oy - dy}" x2="${x}" y2="${oy + dy}" stroke="${p.soft}" stroke-width="3" stroke-linecap="round"/>`
        + `<circle cx="${x}" cy="${oy - dy}" r="5.5" fill="${p.acc}"/>`
        + `<circle cx="${x}" cy="${oy + dy}" r="5.5" fill="${p.ink}"/>`;
    }
    scene = `<path d="M380 95 Q425 30 470 95 T560 95 T610 75" fill="none" stroke="${p.acc}" stroke-width="4" opacity=".45"/>
      <path d="M380 95 Q425 160 470 95 T560 95 T610 115" fill="none" stroke="${p.ink}" stroke-width="4" opacity=".35"/>
      ${rungs}`;
  } else if (/细胞|分裂|酶|ATP|呼吸|免疫|疫苗|神经|内环境|激素|血糖|体温|消化|血液/.test(txt)) {
    /* 细胞结构 / 生命调控 */
    scene = `<ellipse cx="${ox}" cy="${oy}" rx="96" ry="62" fill="#fff" stroke="${p.acc}" stroke-width="4"/>
      <ellipse cx="${ox}" cy="${oy}" rx="84" ry="52" fill="${p.bg}" stroke="${p.soft}" stroke-width="2" stroke-dasharray="6 4"/>
      <circle cx="${ox - 16}" cy="${oy - 4}" r="24" fill="${p.acc}" opacity=".22"/>
      <circle cx="${ox - 16}" cy="${oy - 4}" r="14" fill="${p.acc}"/>
      <ellipse cx="${ox + 38}" cy="${oy - 18}" rx="18" ry="10" transform="rotate(-20 ${ox + 38} ${oy - 18})" fill="${p.ink}" opacity=".75"/>
      <ellipse cx="${ox + 34}" cy="${oy + 22}" rx="16" ry="9" transform="rotate(18 ${ox + 34} ${oy + 22})" fill="#58CC02"/>
      <circle cx="${ox - 54}" cy="${oy + 18}" r="7" fill="${p.soft}"/>
      <circle cx="${ox - 46}" cy="${oy - 26}" r="5" fill="${p.acc}" opacity=".6"/>`;
  } else if (/光合|植物|生态|生物|叶子|动物|花|树/.test(txt)) {
    /* 光合作用与生态叶片 */
    scene = `<circle cx="578" cy="40" r="20" fill="#FFD23F"/>
      <g stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round">
        <line x1="550" y1="54" x2="528" y2="66"/><line x1="560" y1="66" x2="545" y2="82"/>
      </g>
      <path d="M405 142 C412 68 480 42 548 56 C540 124 472 152 405 142 Z" fill="${p.acc}" opacity=".88"/>
      <path d="M405 142 Q474 102 544 59" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M445 119 L438 92 M476 101 L470 76 M506 83 L502 64 M464 108 L492 114 M492 92 L516 96" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
      <circle cx="430" cy="60" r="9" fill="#fff" stroke="${p.acc}" stroke-width="2"/><text x="430" y="64" font-size="9" text-anchor="middle" fill="${p.ink}" font-weight="700">O₂</text>`;
  } else if (/拼音|声调|声母|韵母|整体认读/.test(txt)) {
    /* 四声声调曲线 + 拼音卡片 */
    scene = `<rect x="382" y="34" width="218" height="122" rx="16" fill="#fff" stroke="${p.soft}" stroke-width="2.5"/>
      <g stroke="${p.acc}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M402 68 L442 68"/>
        <path d="M456 84 L492 56"/>
        <path d="M506 64 L524 88 L544 58"/>
        <path d="M558 56 L584 88"/>
      </g>
      <g font-family="Arial,sans-serif" font-weight="700" font-size="18" fill="${p.ink}" text-anchor="middle">
        <text x="422" y="128">ā</text><text x="474" y="128">á</text><text x="525" y="128">ǎ</text><text x="571" y="128">à</text>
      </g>`;
  } else if (/古诗|宋词|诗词|咏柳|静夜思|登高|春望|赤壁|沧海|诗经|乐府|鉴赏|诗/.test(txt)) {
    /* 水墨山月 + 红印 */
    scene = `<rect x="380" y="28" width="224" height="134" rx="16" fill="#fff" stroke="${p.soft}" stroke-width="2"/>
      <circle cx="556" cy="62" r="19" fill="#FDE68A"/>
      <path d="M382 142 L436 74 L484 120 L530 82 L602 142 Z" fill="${p.ink}" opacity=".16"/>
      <path d="M412 148 L472 86 L532 148 Z" fill="${p.ink}" opacity=".28"/>
      <path d="M396 146 Q442 136 488 146 T586 146" fill="none" stroke="${p.acc}" stroke-width="2.5" opacity=".5"/>
      <rect x="396" y="42" width="24" height="24" rx="4" fill="${p.acc}"/>
      <text x="408" y="59" font-size="13" fill="#fff" text-anchor="middle" font-weight="700">诗</text>`;
  } else if (/文言|论语|司马光|桃花源|岳阳楼|学弈|劝学|传记|虚词|实词|句式/.test(txt)) {
    /* 竹简书卷 */
    let slips = '';
    for (let i = 0; i < 7; i++) {
      const x = 400 + i * 28;
      slips += `<rect x="${x}" y="38" width="22" height="114" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
        <line x1="${x + 11}" y1="54" x2="${x + 11}" y2="134" stroke="#92400E" stroke-width="2" stroke-dasharray="6 5" opacity=".55"/>`;
    }
    scene = `${slips}
      <line x1="392" y1="62" x2="602" y2="62" stroke="${p.acc}" stroke-width="3"/>
      <line x1="392" y1="128" x2="602" y2="128" stroke="${p.acc}" stroke-width="3"/>`;
  } else if (l.sub === '英语' || /英语|时态|从句|语法|改错|听力|完形/.test(txt)) {
    /* 英语对话泡 + A-Z 卡片 */
    scene = `<rect x="386" y="34" width="120" height="74" rx="16" fill="#fff" stroke="${p.acc}" stroke-width="3"/>
      <path d="M412 108 L402 126 L432 108 Z" fill="${p.acc}"/>
      <text x="446" y="78" font-family="Arial,sans-serif" font-size="26" font-weight="800" fill="${p.ink}" text-anchor="middle">A → Z</text>
      <rect x="488" y="88" width="112" height="66" rx="16" fill="${p.acc}"/>
      <path d="M568 154 L582 168 L552 154 Z" fill="${p.acc}"/>
      <text x="544" y="128" font-family="Arial,sans-serif" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">Hello!</text>`;
  } else if (/几何|三角|圆|周长|面积|立体|平行|垂直|全等|相似|勾股|图形|对称|体积|角/.test(txt)) {
    /* 蓝图几何：直角三角形 + 内切圆 + 网格 */
    scene = `<rect x="382" y="28" width="220" height="134" rx="16" fill="#fff" stroke="${p.soft}" stroke-width="2"/>
      <g stroke="${p.bg2}" stroke-width="1.5">
        <line x1="422" y1="30" x2="422" y2="160"/><line x1="462" y1="30" x2="462" y2="160"/><line x1="502" y1="30" x2="502" y2="160"/><line x1="542" y1="30" x2="542" y2="160"/>
        <line x1="384" y1="70" x2="600" y2="70"/><line x1="384" y1="110" x2="600" y2="110"/>
      </g>
      <polygon points="410,140 508,140 410,54" fill="${p.acc}" opacity=".16" stroke="${p.acc}" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="410" y="126" width="14" height="14" fill="none" stroke="${p.acc}" stroke-width="2.5"/>
      <circle cx="552" cy="96" r="34" fill="${p.soft}" opacity=".28" stroke="${p.ink}" stroke-width="3"/>
      <line x1="552" y1="96" x2="586" y2="96" stroke="${p.acc}" stroke-width="2.5" stroke-dasharray="4 3"/>
      <circle cx="552" cy="96" r="3.5" fill="${p.ink}"/>`;
  } else if (/函数|方程|导数|解析|不等式|数列|对数|指数|向量|复数|集合|抛物线|椭圆|双曲线/.test(txt)) {
    /* 坐标系 + 抛物线 + 切线 */
    scene = `<rect x="382" y="28" width="220" height="134" rx="16" fill="#fff" stroke="${p.soft}" stroke-width="2"/>
      <line x1="398" y1="132" x2="588" y2="132" stroke="${p.ink}" stroke-width="2" opacity=".5"/>
      <line x1="490" y1="42" x2="490" y2="152" stroke="${p.ink}" stroke-width="2" opacity=".5"/>
      <path d="M412 52 Q490 176 568 52" fill="none" stroke="${p.acc}" stroke-width="4" stroke-linecap="round"/>
      <line x1="482" y1="138" x2="578" y2="66" stroke="#D97706" stroke-width="2.5" stroke-dasharray="5 4"/>
      <circle cx="530" cy="102" r="6" fill="#D97706"/>
      <text x="578" y="126" font-size="12" fill="${p.ink}" font-family="Arial">x</text>
      <text x="498" y="52" font-size="12" fill="${p.ink}" font-family="Arial">y</text>`;
  } else if (/电|磁|欧姆|电路|导体|感应|磁场/.test(txt)) {
    /* 电路回路 + 发光灯泡 */
    scene = `<rect x="406" y="48" width="174" height="94" rx="14" fill="none" stroke="${p.ink}" stroke-width="3.5"/>
      <rect x="400" y="78" width="12" height="34" fill="${p.bg}"/>
      <line x1="394" y1="86" x2="418" y2="86" stroke="${p.acc}" stroke-width="4"/>
      <line x1="400" y1="100" x2="412" y2="100" stroke="${p.ink}" stroke-width="4"/>
      <circle cx="580" cy="95" r="22" fill="#FEF08A" stroke="${p.acc}" stroke-width="3.5"/>
      <path d="M572 95 L578 88 L584 102 L588 95" fill="none" stroke="${p.ink}" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="468" y="38" width="50" height="20" rx="5" fill="#fff" stroke="${p.acc}" stroke-width="3"/>`;
  } else if (/光|声|波|透镜|温度|热|物态|折射|反射/.test(txt)) {
    /* 棱镜色散 + 波形 */
    scene = `<polygon points="484,40 434,142 534,142" fill="#fff" stroke="${p.ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="382" y1="104" x2="458" y2="92" stroke="${p.ink}" stroke-width="4" stroke-linecap="round"/>
      <line x1="510" y1="90" x2="602" y2="66" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="514" y1="98" x2="602" y2="94" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="518" y1="106" x2="602" y2="122" stroke="#10B981" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="521" y1="114" x2="602" y2="146" stroke="#1865F2" stroke-width="3.5" stroke-linecap="round"/>`;
  } else if (/化学|分子|原子|元素|酸|碱|pH|燃烧|金属|有机|溶解|氧化|平衡|离子|物质/.test(txt)) {
    /* 烧瓶 + 气泡 + 原子轨道 */
    scene = `<path d="M466 44 H504 M474 44 V78 L442 138 Q438 148 450 148 H520 Q532 148 528 138 L496 78 V44" fill="#fff" stroke="${p.ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M454 118 H516 L526 138 Q530 146 520 146 H450 Q440 146 444 138 Z" fill="${p.acc}" opacity=".8"/>
      <circle cx="478" cy="108" r="5" fill="${p.acc}" opacity=".6"/>
      <circle cx="494" cy="96" r="4" fill="${p.soft}"/>
      <circle cx="486" cy="82" r="3.5" fill="${p.acc}"/>
      <g transform="translate(566 86)" fill="none" stroke="${p.ink}" stroke-width="2" opacity=".65">
        <ellipse rx="28" ry="11" transform="rotate(30)"/><ellipse rx="28" ry="11" transform="rotate(-30)"/>
        <circle r="5" fill="${p.acc}" stroke="none"/>
      </g>`;
  } else if (/力|速度|引力|动量|运动|太阳系|地球|火山|天气|杠杆|滑轮|压强|浮力|经纬|地图/.test(txt)) {
    /* 天体轨道 / 力学矢量 */
    scene = `<ellipse cx="${ox}" cy="${oy}" rx="98" ry="42" transform="rotate(-16 ${ox} ${oy})" fill="none" stroke="${p.soft}" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="${ox}" cy="${oy}" r="32" fill="${p.acc}" opacity=".9"/>
      <path d="M468 82 Q486 72 504 86 Q494 106 474 108 Z" fill="#fff" opacity=".35"/>
      <circle cx="574" cy="68" r="12" fill="#FFD23F" stroke="${p.ink}" stroke-width="2.5"/>
      <path d="M396 136 L444 114" stroke="${p.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="448,112 436,110 441,121" fill="${p.ink}"/>`;
  } else if (l.sub === '数学' || /加|减|乘|除|分数|小数|百分|概率|统计|排列|组合|时间|钟表|人民币|比例|运算|数/.test(txt)) {
    /* 数据柱状图 + 环形占比 */
    const bars = [44, 72, 58, 92];
    scene = `<rect x="382" y="28" width="220" height="134" rx="16" fill="#fff" stroke="${p.soft}" stroke-width="2"/>
      ${bars.map((bh, i) => `<rect x="${404 + i * 26}" y="${142 - bh}" width="18" height="${bh}" rx="5" fill="${i === 3 ? p.acc : p.soft}"/>`).join('')}
      <circle cx="554" cy="96" r="32" fill="none" stroke="${p.bg2}" stroke-width="14"/>
      <circle cx="554" cy="96" r="32" fill="none" stroke="${p.acc}" stroke-width="14" stroke-dasharray="128 201" transform="rotate(-90 554 96)"/>`;
  } else {
    /* 语文阅读写作：摊开的笔记本 + 钢笔 */
    scene = `<rect x="394" y="36" width="196" height="118" rx="12" fill="#fff" stroke="${p.ink}" stroke-width="3"/>
      <line x1="492" y1="36" x2="492" y2="154" stroke="${p.soft}" stroke-width="2.5"/>
      <g stroke="${p.soft}" stroke-width="3" stroke-linecap="round">
        <line x1="414" y1="64" x2="472" y2="64"/><line x1="414" y1="84" x2="466" y2="84"/><line x1="414" y1="104" x2="472" y2="104"/>
        <line x1="512" y1="64" x2="570" y2="64"/><line x1="512" y1="84" x2="562" y2="84"/>
      </g>
      <rect x="414" y="118" width="44" height="14" rx="4" fill="${p.acc}" opacity=".25"/>
      <path d="M524 132 L576 80 L586 90 L534 142 L518 146 Z" fill="${p.acc}"/>`;
  }

  /* 按课号微调背景几何点缀位置，让每堂课都有细微差异 */
  const cx1 = 42 + (h % 60), cy1 = 160 - (h % 28);
  const cx2 = 310 + ((h >> 4) % 45), cy2 = 32 + ((h >> 8) % 34);

  return `<svg class="artsvg" viewBox="0 0 640 190" role="img" aria-label="${esc(l.t)} 课程配图" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg-${esc(l.id)}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${p.bg}"/>
        <stop offset="100%" stop-color="${p.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="190" rx="18" fill="url(#bg-${esc(l.id)})"/>
    <circle cx="${cx1}" cy="${cy1}" r="42" fill="${p.soft}" opacity=".22"/>
    <circle cx="${cx2}" cy="${cy2}" r="22" fill="${p.acc}" opacity=".1"/>
    <rect x="24" y="24" width="114" height="26" rx="13" fill="${p.acc}"/>
    <text x="81" y="42" font-size="13" font-weight="700" fill="#fff" text-anchor="middle" font-family="PingFang SC,Microsoft YaHei,sans-serif">${esc(subLabel)}</text>
    <text x="26" y="92" font-size="24" font-weight="800" fill="${p.ink}" font-family="PingFang SC,Microsoft YaHei,sans-serif">${esc(titleShort)}</text>
    <rect x="24" y="116" width="320" height="44" rx="12" fill="${p.pill}" stroke="${p.soft}" stroke-width="1.8"/>
    <circle cx="44" cy="138" r="5" fill="${p.acc}"/>
    <text x="58" y="143" font-size="15" font-weight="600" fill="${p.ink}" font-family="PingFang SC,Microsoft YaHei,Arial,sans-serif">${esc(chip)}</text>
    ${scene}
  </svg>`;
};
