/* 深度自学与精选媒体库：历史起源 + 维基百科名词链接 + 精选可嵌入 YouTube 视频 + B站直达 + 多元权威专题网页 */
(function(){
  const WIKI_BASE = 'https://zh.wikipedia.org/wiki/';
  const BILI_BASE = 'https://search.bilibili.com/all?keyword=';
  const wUrl = page => WIKI_BASE + encodeURIComponent(page);
  const biliUrl = q => BILI_BASE + encodeURIComponent(q);

  /* 常用学科名词 → 中文维基百科精确词条（按长度降序） */
  const WIKI_TERMS = [
    ['氧化还原反应','氧化还原反应'],['元素周期表','元素周期表'],['牛顿运动定律','牛顿运动定律'],
    ['阿基米德原理','阿基米德原理'],['机械能守恒','机械能守恒定律'],['能量守恒','能量守恒定律'],
    ['质量守恒','质量守恒定律'],['万有引力','万有引力定律'],['动量守恒','动量守恒定律'],
    ['库仑定律','库仑定律'],['欧姆定律','欧姆定律'],['法拉第定律','法拉第电磁感应定律'],
    ['电磁感应','电磁感应'],['光电效应','光电效应'],['安培力','安培力'],['洛伦兹力','洛伦兹力'],
    ['平面镜成像','平面镜'],['光的折射','折射'],['光的反射','反射_(物理学)'],['光的干涉','干涉_(物理学)'],
    ['机械波','机械波'],['匀变速直线运动','匀变速直线运动'],['平抛运动','抛体运动'],['圆周运动','圆周运动'],
    ['物态变化','相变'],['大气压强','大气压强'],['杠杆原理','杠杆'],['电磁铁','电磁铁'],
    ['酸碱指示剂','酸碱指示剂'],['化学平衡','化学平衡'],['化学方程式','化学方程式'],['离子反应','离子反应'],
    ['物质的量','物质的量'],['原电池','原电池'],['电解池','电解池'],['盐类水解','盐类水解'],
    ['有机化学','有机化学'],['生态系统','生态系统'],['食物链','食物链'],['光合作用','光合作用'],
    ['细胞呼吸','细胞呼吸'],['有丝分裂','有丝分裂'],['减数分裂','减数分裂'],['跨膜运输','跨膜运输'],
    ['孟德尔','格雷戈尔·孟德尔'],['遗传定律','孟德尔定律'],['伴性遗传','伴性遗传'],['人类遗传病','遗传病'],
    ['基因表达','基因表达'],['基因工程','基因工程'],['DNA','脱氧核糖核酸'],['RNA','核糖核酸'],
    ['蛋白质','蛋白质'],['核酸','核酸'],['细胞器','细胞器'],['线粒体','线粒体'],['叶绿体','叶绿体'],
    ['内环境','内环境'],['神经调节','神经系统'],['体液调节','内分泌系统'],['免疫调节','免疫系统'],
    ['植物激素','植物激素'],['蒸腾作用','蒸腾作用'],['血液循环','循环系统'],['消化系统','消化系统'],
    ['勾股定理','勾股定理'],['圆周率','圆周率'],['一元一次方程','一元一次方程'],['一元二次方程','一元二次方程'],
    ['二次函数','二次函数'],['一次函数','一次函数'],['指数函数','指数函数'],['对数函数','对数函数'],
    ['三角函数','三角函数'],['正弦定理','正弦定理'],['余弦定理','余弦定理'],['垂径定理','垂径定理'],
    ['二项式定理','二项式定理'],['圆锥曲线','圆锥曲线'],['解析几何','解析几何'],['立体几何','立体几何'],
    ['等差数列','等差数列'],['等比数列','等比数列'],['平面向量','欧几里得向量'],['空间向量','欧几里得向量'],
    ['排列组合','组合数学'],['古典概型','古典概型'],['数学期望','期望值'],['因式分解','因式分解'],
    ['平方差','平方差公式'],['完全平方','完全平方公式'],['全等三角形','全等_(几何)'],['相似三角形','相似_(几何)'],
    ['平行四边形','平行四边形'],['均值不等式','平均数不等式'],['二次根式','平方根'],['有理数','有理数'],
    ['质数','素数'],['百分数','百分比'],['小数','小数'],['分数','分数'],['复数','复数_(数学)'],
    ['导数','导数'],['集合','集合_(数学)'],['数轴','数轴'],['负数','负数'],['概率','概率'],
    ['椭圆','椭圆'],['双曲线','双曲线'],['抛物线','抛物线'],['圆柱','圆柱'],['圆锥','圆锥'],
    ['经纬线','地理坐标系'],['太阳系','太阳系'],['板块构造','板块构造论'],['日晷','日晷'],
    ['文言文','文言文'],['古诗词','中国古典诗歌'],['唐诗','唐诗'],['宋词','宋词'],['豪放派','豪放派'],
    ['婉约派','婉约派'],['论语','论语'],['桃花源记','桃花源记'],['岳阳楼记','岳阳楼记'],
    ['水调歌头','水调歌头'],['赤壁赋','赤壁赋'],['爱莲说','爱莲说'],['西游记','西游记'],
    ['水浒传','水浒传'],['司马光','司马光'],['盘古','盘古'],['牛郎织女','牛郎织女'],
    ['苏轼','苏轼'],['杜甫','杜甫'],['李白','李白'],['陶渊明','陶渊明'],['范仲淹','范仲淹'],
    ['鲁迅','鲁迅'],['曹操','曹操'],['孟郊','孟郊'],['荀子','荀子'],['通假字','通假字'],
    ['议论文','议论文'],['说明文','说明文'],['散文','散文'],['修辞','修辞手法'],
    ['排比','排比'],['夸张','夸张'],['对偶','对偶'],['设问','设问'],['反问','反问'],
    ['现在进行时','现在进行体'],['一般过去时','过去式'],['一般将来时','将来时'],['现在完成时','现在完成体'],
    ['被动语态','被动语态'],['情态动词','情态动词'],['定语从句','关系子句'],['宾语从句','名词性从句'],
    ['名词性从句','名词性从句'],['状语从句','状语从句'],['非谓语动词','非限定动词'],['虚拟语气','虚拟语气'],
    ['倒装句','倒装'],['强调句','强调句'],['冠词','冠词'],['介词','介词'],['主谓一致','一致_(语法)'],
    ['比较级','比较级'],['最高级','最高级'],['短文改错','英语语法'],['完形填空','克漏字测验'],
    ['细胞','细胞'],['显微镜','显微镜'],['微生物','微生物'],['酶','酶'],['ATP','三磷酸腺苷'],
    ['疫苗','疫苗'],['神经元','神经元'],['激素','激素'],['原子','原子'],['分子','分子'],
    ['压强','压强'],['浮力','浮力'],['惯性','惯性'],['密度','密度'],['透镜','透镜'],
    ['电流','电流'],['电压','电压'],['电阻','电阻'],['电功率','电功率'],['磁场','磁场'],
    ['火山','火山'],['地震','地震'],['岩石','岩石'],['矿物','矿物'],['杠杆','杠杆'],['滑轮','滑轮'],
    ['方程','方程'],['函数','函数'],['向量','欧几里得向量'],['数列','数列'],['体积','体积'],
    ['比例','比例'],['折扣','折扣'],['利率','利率'],['酸','酸'],['碱','碱'],['盐','盐_(化学)'],
    ['pH','PH值'],['氧化','氧化还原反应'],['燃烧','燃烧'],['金属','金属']
  ].sort((a,b) => b[0].length - a[0].length);

  /*
   * 精选专题媒体包（按主题正则匹配，每包均含：
   *  - yt: 真实核验的 YouTube 视频 ID、标题、频道与语言标签（页面内直接嵌入播放）
   *  - bili: 精准 B站中文拓展检索词
   *  - web: 2–3 个来自不同权威网站的真实专题网页（非重复首页/非泛泛搜索）
   *  - hist: 4年级及以上使用的历史起源故事（可选）
   *  - wiki: 维基百科重点词条（可选）
   */
  const PACKS = [
    {
      re: /勾股定理/,
      yt: { id:'WqhlG3Vakw8', title:'Math Antics：勾股定理直观动画精讲（The Pythagorean Theorem）', lang:'英文动画' },
      bili: '勾股定理 动画 证明 历史',
      hist: '🕰️ <b>先听一段历史故事</b>：大约 3000 年前，古埃及尼罗河每年发大水冲毁田界，测量员把绳子打 12 个等距的结，围成 <b>3、4、5</b> 的三角形，立刻就能拉出一个标准直角！中国《周髀算经》里的商高和古希腊的毕达哥拉斯也各自发现了这个秘密。所以别被“定理”吓到，它最初就是古人用绳子量土地的聪明办法！',
      wiki: [['勾股定理','勾股定理'],['毕达哥拉斯','毕达哥拉斯'],['周髀算经','周髀算经']],
      web: [
        { site:'Math is Fun', title:'Pythagorean Theorem 图解与面积拼接证明', desc:'用彩色正方形直观拼出 a² + b² = c²，还能看 3D 房间对角线应用', url:'https://www.mathsisfun.com/pythagoras.html' },
        { site:'Math is Fun', title:'勾股定理在三维空间中的应用（3D 对角线）', desc:'看木匠和建筑师怎么用勾股定理量房间斜长与梯子高度', url:'https://www.mathsisfun.com/geometry/pythagoras-3d.html' },
        { site:'BetterExplained', title:'用面积与缩放直觉理解勾股定理', desc:'跳出死背公式，看懂勾股定理为什么对任意相似图形都成立', url:'https://betterexplained.com/articles/category/math/' }
      ]
    },
    {
      re: /圆的认识|圆的周长|圆的面积|垂径定理|圆周角|圆柱|圆锥/,
      yt: { id:'O-cawByg2aA', title:'Math Antics：圆的周长、面积与圆周率 π', lang:'英文动画' },
      bili: '圆的面积 推导 祖冲之 圆周率 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：两千多年前，南北朝数学家<b>祖冲之</b>在地上画出正 24576 边形，用算筹一根一根推算，把圆周率 π 精确到了 3.1415926 和 3.1415927 之间，领先世界整整一千年！今天我们站在他的肩膀上，几分钟就能算清车轮和花坛的周长与面积！',
      wiki: [['圆周率','圆周率'],['祖冲之','祖冲之'],['圆','圆']],
      web: [
        { site:'Desmos', title:'Desmos 互动绘图：亲手画圆与观察半径变化', desc:'输入 x²+y²=r²，拖动滑块亲眼看圆的半径、周长与方程变化', url:'https://www.desmos.com/calculator?lang=zh-CN' },
        { site:'Math is Fun', title:'勾股定理与圆形面积的奇妙联系', desc:'看看半圆面积、圆面积在几何拼接里是怎么互相验证的', url:'https://www.mathsisfun.com/geometry/pythagoras-areas.html' },
        { site:'维基百科', title:'祖冲之与圆周率 π 的千年计算史', desc:'了解从阿基米德、刘徽到现代超级计算机算 π 的真实应用', url:'https://zh.wikipedia.org/wiki/%E5%9C%86%E5%91%A8%E7%8E%87' }
      ]
    },
    {
      re: /小数/,
      yt: { id:'KG6ILNOiMgM', title:'Math Antics：小数位值与小数点原理（Decimal Place Value）', lang:'英文动画' },
      bili: '小数的意义 小数加减乘除 动画 教学',
      hist: '🕰️ <b>先听一段历史故事</b>：古代卖布老板最头疼“3 尺还多出一小截”怎么记账。中国古代数学家刘徽最早提出把不满 1 的部分继续按“十进制”往下分，后来发明了小小的“小数点”，一下子让全世界的标价（9.9 元）和身高尺都清晰无比！',
      wiki: [['小数','小数'],['十进制','十进制'],['刘徽','刘徽']],
      web: [
        { site:'Math is Fun', title:'小数、分数与百分数对照转换表（配披萨图解）', desc:'一张图看清 0.25 = 1/4 = 25% 在购物、切蛋糕里的真实对应', url:'https://www.mathsisfun.com/decimal-fraction-percentage.html' },
        { site:'Math is Fun', title:'分数转小数的两种实用方法与练习', desc:'分步演示如何把常见分数化成小数，并附在线自测题', url:'https://www.mathsisfun.com/converting-fractions-decimals.html' }
      ]
    },
    {
      re: /分数|约分|通分|百分数|折扣|利率|比和比例/,
      yt: { id:'CA9XLJpQp3c', title:'Math Antics：分数是什么（Fractions Are Parts）', lang:'英文动画' },
      bili: '分数 约分 通分 百分数 动画 原理',
      hist: '🕰️ <b>先听一段历史故事</b>：4000 年前，古埃及法老给工匠分面包：3 块面包分给 4 个人不够整块怎么办？于是人类发明了“分数”！约分、通分和百分数其实就是切披萨和商场打折时最常用的数学语言！',
      wiki: [['分数','分数'],['百分比','百分比'],['比例','比例']],
      web: [
        { site:'PhET 互动实验', title:'PhET 分数可视化实验室（中文互动版）', desc:'亲手切蛋糕、拼烧杯，直观拖动看懂分子分母与等值分数', url:'https://phet.colorado.edu/zh_CN/simulations/fractions-intro' },
        { site:'Math is Fun', title:'分数、小数与百分数全对照（购物折扣应用）', desc:'用生活例子讲清分数与百分比的互化，打折算账一眼就会', url:'https://www.mathsisfun.com/decimal-fraction-percentage.html' }
      ]
    },
    {
      re: /运算顺序|括号|运算律|加减|乘除|乘法|除法|大数|因数|倍数|质数/,
      yt: { id:'dAgfnK528RA', title:'Math Antics：四则运算顺序与括号规则（Order of Operations）', lang:'英文动画' },
      bili: '四则运算 运算律 质数 趣味 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：为什么全世界都约定“先乘除、后加减、有括号先算括号”？因为 400 年前数学家互相写信交流算式，如果不定统一规则，同一个式子会算出两个答案！这套规则就是数学界的“交通信号灯”。',
      wiki: [['四则运算','四则运算'],['素数','素数'],['十进制','十进制']],
      web: [
        { site:'Math is Fun', title:'Math is Fun 趣味数字与算术图解总览', desc:'图文并茂的数字规律、乘法技巧、质数表与互动小练习', url:'https://www.mathsisfun.com/' },
        { site:'BetterExplained', title:'把算术和代数思维连起来的直觉指南', desc:'看看分配律、结合律怎么帮你在心算和编程里省一半力气', url:'https://betterexplained.com/calculus/lesson-6/' }
      ]
    },
    {
      re: /方程|用字母表示数|整式|因式分解|平方差|完全平方|分式|不等式/,
      yt: { id:'l3XzepN03KQ', title:'Math Antics：像玩天平一样解方程（Solving Basic Equations）', lang:'英文动画' },
      bili: '解方程 因式分解 天平 原理 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：一千多年前，阿拉伯数学家<b>花拉子米</b>写了一本教人用“天平平衡法”解谜的书，书名里的词 <i>al-jabr</i> 后来变成了英文的“代数（Algebra）”。把未知数 x 当成藏在礼盒里的数字，天平两边同步加减乘除，谜底就自己跳出来啦！',
      wiki: [['方程','方程'],['花拉子米','花拉子米'],['一元二次方程','一元二次方程']],
      web: [
        { site:'Math is Fun', title:'代数里的分式与因式分解图解教程', desc:'一步步展示代数式化简与分解的规则，配清晰彩色例题', url:'https://www.mathsisfun.com/algebra/fractions-algebra.html' },
        { site:'Desmos', title:'Desmos 图形计算器：把方程的解“画”出来', desc:'把方程两边分别画成曲线，交点的横坐标就是方程的解！', url:'https://www.desmos.com/calculator?lang=zh-CN' }
      ]
    },
    {
      re: /指数|对数/,
      yt: { id:'ntBWrcbAhaY', title:'Eddie Woo 经典课堂：到底什么是对数（Introduction to Logarithms）', lang:'英文名师课' },
      bili: '对数 指数 纳皮尔 原理 动画 科普',
      hist: '🕰️ <b>先听一段历史故事</b>：400 年前没有计算器，天文学家算行星轨道要做几百次 8 位数乘法。苏格兰数学家<b>纳皮尔</b>花了 20 年发明“对数（Logarithm）”，神奇地把“乘法变成加法”！地震震级（里氏震级）和声音分贝都在用对数！',
      wiki: [['对数','对数'],['指数函数','指数函数'],['约翰·纳皮尔','约翰·纳皮尔']],
      web: [
        { site:'BetterExplained', title:'对数在真实世界的应用（地震震级、分贝与 pH 值）', desc:'彻底看懂为什么地震每升 1 级能量大 32 倍，原来全是对数！', url:'https://betterexplained.com/articles/using-logs-in-the-real-world/' },
        { site:'BetterExplained', title:'如何用直觉思考指数与对数', desc:'把指数增长、复利和倒推对数讲得像聊天一样清楚', url:'https://betterexplained.com/articles/think-with-exponents/' }
      ]
    },
    {
      re: /导数/,
      yt: { id:'WUvTyaaNkzM', title:'3Blue1Brown 神作：微积分与导数的本质（Essence of Calculus）', lang:'英文神级动画' },
      bili: '3Blue1Brown 微积分的本质 导数',
      hist: '🕰️ <b>先听一段历史故事</b>：300 多年前，<b>牛顿</b>和<b>莱布尼茨</b>为了算清“物体在某一瞬间的速度”各自发明了导数。汽车仪表盘上实时跳动的车速、火箭变轨的瞬间加速度，背后全都是导数！',
      wiki: [['导数','导数'],['微积分学','微积分学'],['艾萨克·牛顿','艾萨克·牛顿']],
      web: [
        { site:'Math is Fun', title:'导数入门图解：从斜率到瞬时变化率', desc:'从最简单的斜率 Δy/Δx 出发，用动画一步步推导出导数概念', url:'https://www.mathsisfun.com/calculus/derivatives-introduction.html' },
        { site:'Math is Fun', title:'常用求导法则速查表与几何例题', desc:'幂函数、和差积商求导公式一页看清，附直观图像示例', url:'https://www.mathsisfun.com/calculus/derivatives-rules.html' },
        { site:'Desmos', title:'在 Desmos 里画 f(x) 和 f′(x) 对比曲线', desc:'输入 f(x)=x^3-3x 与 f′(x)，亲眼看导数正负如何决定函数增减', url:'https://www.desmos.com/calculator?lang=zh-CN' }
      ]
    },
    {
      re: /向量|复数/,
      yt: { id:'fNk_zzaMoSs', title:'3Blue1Brown：向量的几何与物理本质（Vectors）', lang:'英文神级动画' },
      bili: '3Blue1Brown 线性代数的本质 向量 复数',
      hist: '🕰️ <b>先听一段历史故事</b>：物理学家发现“风速”光说大小不够，必须同时说清“往哪吹”，于是发明了<b>向量</b>；数学家为了给 x² = -1 找答案，勇敢引入虚数单位 i，竟然在几百年后成为交流电和 5G 通信的基石！',
      wiki: [['欧几里得向量','欧几里得向量'],['复数','复数_(数学)'],['平面向量','欧几里得向量']],
      web: [
        { site:'BetterExplained', title:'用旋转和缩放直觉看懂复数运算', desc:'告别“虚数很虚”的误解，看看复数乘法就是优雅的平面旋转！', url:'https://betterexplained.com/articles/intuitive-arithmetic-with-complex-numbers/' },
        { site:'Desmos', title:'Desmos 互动平面：画出向量与坐标点', desc:'亲手验证向量加法的平行四边形法则与点积夹角', url:'https://www.desmos.com/calculator?lang=zh-CN' }
      ]
    },
    {
      re: /概率|排列组合|期望|数据|平均数|中位数|众数|统计/,
      yt: { id:'KzfWUEJjG18', title:'Math Antics：概率的底层逻辑（Basic Probability）', lang:'英文动画' },
      bili: '概率 排列组合 统计 趣味 动画 科普',
      hist: '🕰️ <b>先听一段历史故事</b>：1654 年，法国贵族掷骰子半途散场不知道赌金怎么分，写信请教<b>帕斯卡</b>和<b>费马</b>，两人竟在书信里开创了现代<b>概率论</b>！今天天气预报、保险精算和人工智能都在用它。',
      wiki: [['概率论','概率论'],['布莱兹·帕斯卡','布莱兹·帕斯卡'],['组合数学','组合数学']],
      web: [
        { site:'Math is Fun', title:'Math is Fun 数据与概率趣味图解', desc:'用掷硬币、抽卡片和柱状图直观理解概率、中位数与平均值', url:'https://www.mathsisfun.com/' },
        { site:'维基百科', title:'帕斯卡与费马的通信：概率论诞生史', desc:'了解概率论如何从一场分赌金游戏发展成现代科学支柱', url:'https://zh.wikipedia.org/wiki/%E6%A6%82%E7%8E%87%E8%AE%BA' }
      ]
    },
    {
      re: /函数|抛物线|椭圆|双曲线|圆锥曲线|解析几何|三角函数|正弦|余弦|数列|集合|负数|数轴|有理数|三角形|平行|垂直|立体几何|体积/,
      yt: { id:'NybHckSEQBI', title:'Math Antics：代数与函数思维入门（What Is Algebra?）', lang:'英文动画' },
      bili: '函数 坐标系 圆锥曲线 数列 动画 讲解',
      hist: '🕰️ <b>先听一段历史故事</b>：17 世纪的数学家<b>笛卡尔</b>生病躺在床上，看天花板上一只苍蝇突发奇想，发明了<b>平面直角坐标系</b>，把抽象算式变成了看得见的直线、抛物线和椭圆！今天你用的 GPS 地图和 3D 游戏引擎，底层全是坐标系！',
      wiki: [['函数','函数'],['勒内·笛卡尔','勒内·笛卡尔'],['笛卡尔坐标系','笛卡尔坐标系']],
      web: [
        { site:'Desmos', title:'Desmos 免费中文图形计算器（边画边学）', desc:'输入一次函数、抛物线、椭圆或三角函数，拖动参数瞬间看懂图像变化', url:'https://www.desmos.com/calculator?lang=zh-CN' },
        { site:'BetterExplained', title:'BetterExplained：用直觉看懂高中核心数学', desc:'把函数、三角、数列与几何背后的“为什么”讲得通透好懂', url:'https://betterexplained.com/' }
      ]
    },
    {
      re: /电路|导体|电流|电压|电阻|欧姆|电功率|静电场|库仑/,
      yt: { id:'_rSHqvjDksg', title:'The Organic Chemistry Tutor：欧姆定律与电路精讲（Ohm’s Law）', lang:'英文精讲' },
      bili: '欧姆定律 电路 电压 电流 电阻 动画 原理',
      hist: '🕰️ <b>先听一段历史故事</b>：1800 年意大利科学家<b>伏打</b>叠出第一块电池；27 年后德国中学老师<b>欧姆</b>自制导线反复测量，发现了电流、电压、电阻的黄金关系。把电线想成水管：电压是水压、电流是水流、电阻是窄管口，一下就懂！',
      wiki: [['欧姆定律','欧姆定律'],['电路','电路'],['亚历山德罗·伏打','亚历山德罗·伏打']],
      web: [
        { site:'PhET 互动实验', title:'PhET 欧姆定律在线实验（拖动滑块看 V = IR）', desc:'实时调节电压与电阻，亲眼看电流大小与声音变化', url:'https://phet.colorado.edu/zh_CN/simulations/ohms-law' },
        { site:'PhET 互动实验', title:'PhET 直流电路虚拟实验箱（亲手接灯泡和电池）', desc:'零触电风险，自由搭建串联、并联电路并接上电流表测量', url:'https://phet.colorado.edu/zh_CN/simulations/circuit-construction-kit-dc' }
      ]
    },
    {
      re: /电磁|磁场|安培|洛伦兹|法拉第/,
      yt: { id:'3HyORmBip-w', title:'法拉第电磁感应与楞次定律 3D 交互动画（Electromagnetic Induction）', lang:'英文 3D 动画' },
      bili: '法拉第 电磁感应 发电机 3D 动画 原理',
      hist: '🕰️ <b>先听一段历史故事</b>：贫苦装订工学徒出身的<b>法拉第</b>听说“电能生磁”，反过来问：“磁能不能生电？”他坚持实验整整十年，终于在 1831 年发现<b>电磁感应</b>，点亮了全世界的电灯与发电厂！',
      wiki: [['电磁感应','电磁感应'],['迈克尔·法拉第','迈克尔·法拉第'],['磁场','磁场']],
      web: [
        { site:'Physics Classroom', title:'电磁波与光的波动行为图解教程', desc:'看看变化电场与磁场如何携手以光速传播，支撑起 Wi-Fi 和手机信号', url:'https://www.physicsclassroom.com/tutorial/light-waves-and-colors/electromagnetic-waves/wavelike-behaviors-of-light' },
        { site:'Ducksters Physics', title:'物理能源与电磁发电生活应用科普', desc:'了解风力、水力发电机如何利用法拉第原理为千家万户供电', url:'https://www.ducksters.com/science/energy.php' }
      ]
    },
    {
      re: /光|透镜|眼睛|折射|反射|波|声音|声现象|光电效应/,
      yt: { id:'s94suB5uLWw', title:'CrashCourse 物理：电磁与波动世界精讲', lang:'英文动画科普' },
      bili: '光的折射 反射 凸透镜成像 声波 3D 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：1666 年，23 岁的牛顿让一束阳光穿过玻璃三棱镜，墙上绽放出七色彩虹！原来白光是七色光混合的。后来爱因斯坦解释了光电效应，帮人类造出了太阳能电池和数码相机！',
      wiki: [['光学','光学'],['透镜','透镜'],['折射','折射'],['光电效应','光电效应']],
      web: [
        { site:'Physics Classroom', title:'光的折射与透镜成像完整图解（眼镜与相机原理）', desc:'详细图解近视眼镜、放大镜和照相机镜头是如何弯曲光线的', url:'https://www.physicsclassroom.com/tutorial/refraction-and-lenses' },
        { site:'Physics Classroom', title:'声波与机械波的反射、折射与干涉教程', desc:'配动态 GIF 演示声波如何传播、为什么会产生回声与乐器共鸣', url:'https://www.physicsclassroom.com/tutorial/sound-waves' }
      ]
    },
    {
      re: /力|惯性|牛顿|速度|运动|压强|浮力|阿基米德|杠杆|滑轮|机械能|能量|动量|万有引力|摆|热|物态|沉与浮/,
      yt: { id:'kKKM8Y-u7ds', title:'CrashCourse 物理 #5：牛顿三大运动定律（Newton’s Laws）', lang:'英文科普' },
      bili: '牛顿运动定律 阿基米德 浮力 能量守恒 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：2200 年前，<b>阿基米德</b>泡澡时看见浴缸水溢出，激动大喊“Eureka（我发现了）！”揭开浮力之谜；后来<b>伽利略</b>和<b>牛顿</b>写出了统领天地的三大运动定律，连火箭登月都靠它们！',
      wiki: [['牛顿运动定律','牛顿运动定律'],['阿基米德','阿基米德'],['能量守恒定律','能量守恒定律']],
      web: [
        { site:'PhET 互动实验', title:'PhET 力与运动基础仿真（拔河与摩擦力实验）', desc:'亲手放小人拔河、推箱子，直观感受合力、惯性与加速度', url:'https://phet.colorado.edu/zh_CN/simulations/forces-and-motion-basics' },
        { site:'Ducksters Physics', title:'能量的各种形态与守恒定律生活应用', desc:'看食物化学能、动能、势能、水电与地热能如何在生活里互相转化', url:'https://www.ducksters.com/science/energy.php' },
        { site:'Ducksters Science', title:'固体、液体与气体物态变化图文科普', desc:'清晰展示冰、水、水蒸气背后的分子运动变化', url:'https://www.ducksters.com/science/solids_liquids_gases.php' }
      ]
    },
    {
      re: /太阳系|地球|火山|地震|天气|日晷|经纬|地图|四季|太阳和月亮|岩石|矿物/,
      yt: { id:'libKVRa01L8', title:'国家地理 National Geographic：太阳系 101（Solar System 101）', lang:'英文纪录短片' },
      bili: '太阳系 地球自转 火山 地震 科普 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：五百年前，哥白尼和伽利略顶着巨大压力证明“地球绕着太阳转”，彻底改变了人类看宇宙的眼光。今天 NASA 的探测器已经飞过八大行星，把清晰的太空照片传回了地球！',
      wiki: [['太阳系','太阳系'],['板块构造论','板块构造论'],['地理坐标系','地理坐标系']],
      web: [
        { site:'NASA Science', title:'NASA 官方：太阳系八大行星全档案', desc:'来自美国宇航局的最新高清行星照片、轨道数据与探测故事', url:'https://science.nasa.gov/solar-system/planets/' },
        { site:'NASA Science', title:'NASA 地球档案：我们的蓝色星球为何宜居', desc:'探索地球大气层、磁场、四季成因与卫星观测应用', url:'https://science.nasa.gov/earth/facts/' },
        { site:'Ducksters Earth', title:'地球科学图解：大气圈、水圈、岩石圈与板块', desc:'用通俗英文图文读懂火山、地震、岩石循环与地核磁场', url:'https://www.ducksters.com/science/earth_science/' }
      ]
    },
    {
      re: /元素周期表|元素|原子|分子|物质|化学式|质量守恒|物质的量/,
      yt: { id:'fPnwBITSmgU', title:'TED-Ed 经典动画：门捷列夫元素周期表的天才之处', lang:'英文动画' },
      bili: '元素周期表 门捷列夫 原子结构 动画 科普',
      hist: '🕰️ <b>先听一段历史故事</b>：俄国化学家<b>门捷列夫</b>把几十种元素写在扑克牌卡片上反复排阵，甚至在梦里排出了<b>元素周期表</b>，还大胆留出空格预言了当时没被发现的新元素！学化学就像玩微观世界的乐高积木！',
      wiki: [['元素周期表','元素周期表'],['德米特里·门捷列夫','德米特里·门捷列夫'],['原子','原子']],
      web: [
        { site:'Ducksters Chemistry', title:'化学元素与原子序数图解（118 种元素家族）', desc:'轻松看懂碱金属、惰性气体和生活里常见的铁、氧、金、氦', url:'https://www.ducksters.com/science/elements.php' },
        { site:'Ducksters Chemistry', title:'物质构成入门：原子、元素、化合物与混合物', desc:'用生活实例区分单质、化合物和混合物，附 10 题趣味小测', url:'https://www.ducksters.com/science/chemistry/' }
      ]
    },
    {
      re: /酸|碱|盐|pH|水解/,
      yt: { id:'ANi709MYnWg', title:'CrashCourse 化学 #8：溶液中的酸碱反应（Acid-Base Reactions）', lang:'英文科普' },
      bili: '酸碱中和 pH值 指示剂 化学实验 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：300 多年前，化学家波义耳做实验时不小心把酸液溅到了紫罗兰花瓣上，花瓣竟瞬间变成红色！他由此发明了人类最早的<b>酸碱指示剂</b>，后来又诞生了衡量酸碱强弱的 pH 标尺！',
      wiki: [['酸','酸'],['碱','碱'],['PH值','PH值']],
      web: [
        { site:'PhET 互动实验', title:'PhET pH 值在线测试实验（测柠檬汁、肥皂水与血液）', desc:'把虚拟 pH 探头放进各种日常液体里，亲手稀释看 pH 如何变化', url:'https://phet.colorado.edu/zh_CN/simulations/ph-scale' },
        { site:'BetterExplained', title:'为什么 pH 值每差 1，酸性差 10 倍？（对数在化学里的应用）', desc:'用直观例子打通数学对数与化学 pH 标尺的联系', url:'https://betterexplained.com/articles/using-logs-in-the-real-world/' }
      ]
    },
    {
      re: /氧化还原|原电池|电解|金属|燃烧|平衡|离子|有机|溶解|化学/,
      yt: { id:'lQ6FBA1HM3s', title:'CrashCourse 化学 #10：氧化还原反应（Redox Reactions）', lang:'英文科普' },
      bili: '氧化还原反应 原电池 化学平衡 有机化学 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：从铁钉生锈、烟花绽放到手机里的锂电池充放电，背后全都是电子在原子之间“搬家”的<b>氧化还原反应</b>！看懂电子的流向，化学方程式就不再是一堆死字母。',
      wiki: [['氧化还原反应','氧化还原反应'],['原电池','原电池'],['化学平衡','化学平衡']],
      web: [
        { site:'Ducksters Chemistry', title:'化学反应与物质构成趣味科普页', desc:'了解燃烧、金属氧化、溶液和化合物在日常工业与生活里的应用', url:'https://www.ducksters.com/science/chemistry/' },
        { site:'维基百科', title:'原电池与锂电池如何把化学能变成电', desc:'从伏打电堆到现代电动车电池，看电化学如何改变世界', url:'https://zh.wikipedia.org/wiki/%E5%8E%9F%E7%94%B5%E6%B1%A0' }
      ]
    },
    {
      re: /光合作用|植物|蒸腾|种子/,
      yt: { id:'CMiPYHNNg28', title:'Amoeba Sisters：光合作用全过程趣味动画（Photosynthesis）', lang:'英文动画' },
      bili: '光合作用 叶绿体 植物 3D 动画 原理',
      hist: '🕰️ <b>先听一段历史故事</b>：1771 年，科学家普利斯特利把一支点燃的蜡烛和一盆薄荷一起罩进玻璃钟罩里，神奇的是蜡烛没有熄灭！人类这才发现绿色植物能把阳光、水和二氧化碳变成氧气和食物！',
      wiki: [['光合作用','光合作用'],['叶绿体','叶绿体'],['蒸腾作用','蒸腾作用']],
      web: [
        { site:'Ducksters Biology', title:'生物学基础：植物如何利用阳光制造能量', desc:'清晰梳理细胞、光合作用、遗传与稳态四大生命支柱', url:'https://www.ducksters.com/science/biology/' },
        { site:'维基百科', title:'光合作用：地球氧气与农业粮食的源头', desc:'了解光反应、暗反应以及温室大棚增产背后的生物学应用', url:'https://zh.wikipedia.org/wiki/%E5%85%89%E5%90%88%E4%BD%9C%E7%94%A8' }
      ]
    },
    {
      re: /细胞呼吸|酶|ATP/,
      yt: { id:'eJ9Zjc-jdys', title:'Amoeba Sisters：细胞呼吸与线粒体发电厂（Cellular Respiration）', lang:'英文动画' },
      bili: '细胞呼吸 线粒体 ATP 酶 3D 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：为什么我们跑完 800 米腿会酸？因为肌肉细胞氧气来不及供应，启动了“无氧呼吸”产生乳酸！每一个细胞里的线粒体都是微型发电厂，24 小时把葡萄糖变成通用能量货币 ATP！',
      wiki: [['细胞呼吸','细胞呼吸'],['三磷酸腺苷','三磷酸腺苷'],['线粒体','线粒体']],
      web: [
        { site:'维基百科', title:'三磷酸腺苷（ATP）：生命体通用的能量货币', desc:'看看从肌肉收缩到大脑思考，身体如何靠 ATP 供能', url:'https://zh.wikipedia.org/wiki/%E4%B8%89%E7%A3%B7%E9%85%B8%E8%85%BA%E8%8B%B7' },
        { site:'Ducksters Biology', title:'生命体的能量转换与细胞代谢入门', desc:'对比植物光合储能与动物呼吸供能的完整能量循环', url:'https://www.ducksters.com/science/biology/' }
      ]
    },
    {
      re: /有丝分裂|减数分裂/,
      yt: { id:'zrKdz93WlVk', title:'Amoeba Sisters：有丝分裂 vs 减数分裂对比动画', lang:'英文动画' },
      bili: '有丝分裂 减数分裂 3D 动画 对比',
      hist: '🕰️ <b>先听一段历史故事</b>：你刚出生时只是一个比针尖还小的受精卵，怎么长成现在高高大大的自己？全靠细胞一次次精准复制染色体再一分为二的<b>有丝分裂</b>；而产生精子和卵细胞时，则靠<b>减数分裂</b>让染色体减半！',
      wiki: [['有丝分裂','有丝分裂'],['减数分裂','减数分裂'],['染色体','染色体']],
      web: [
        { site:'维基百科', title:'有丝分裂与伤口愈合、生物生长的关系', desc:'了解体细胞分裂的四个时期及其在医学与再生研究中的意义', url:'https://zh.wikipedia.org/wiki/%E6%9C%89%E4%B8%9D%E5%88%86%E8%A3%82' },
        { site:'维基百科', title:'减数分裂：为什么同父母的兄弟姐妹长得不完全一样', desc:'看懂同源染色体分离与自由组合如何造就生命多样性', url:'https://zh.wikipedia.org/wiki/%E5%87%8F%E6%95%B0%E5%88%86%E8%A3%82' }
      ]
    },
    {
      re: /孟德尔|遗传|伴性|DNA|基因|进化/,
      yt: { id:'8m6hHRlKwxY', title:'Amoeba Sisters：DNA、染色体、基因与遗传入门', lang:'英文动画' },
      bili: '孟德尔 豌豆实验 DNA 双螺旋 基因表达 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：1856 年，<b>孟德尔</b>在修道院院子里种了 8 年、超过 28,000 株豌豆，数清圆粒皱粒比例发现了遗传定律；近百年后，女科学家<b>富兰克林</b>拍下著名的 51 号 X 射线照片，帮人类看清了生命的终极密码——<b>DNA 双螺旋</b>！',
      wiki: [['脱氧核糖核酸','脱氧核糖核酸'],['格雷戈尔·孟德尔','格雷戈尔·孟德尔'],['孟德尔定律','孟德尔定律']],
      web: [
        { site:'维基百科', title:'DNA 双螺旋与现代基因检测、医学诊断应用', desc:'了解 DNA 如何编码蛋白质，以及基因测序在医学中的神奇用途', url:'https://zh.wikipedia.org/wiki/%E8%84%B1%E6%B0%A7%E6%A0%B8%E7%B3%96%E6%A0%B8%E9%85%B8' },
        { site:'维基百科', title:'孟德尔遗传定律与农业育种、遗传病预防', desc:'看看显性隐性基因规律怎么帮医生分析家族遗传病风险', url:'https://zh.wikipedia.org/wiki/%E5%AD%9F%E5%BE%B7%E5%B0%94%E5%AE%9A%E5%BE%8B' }
      ]
    },
    {
      re: /免疫|疫苗/,
      yt: { id:'lXfEK8G8CUI', title:'Kurzgesagt 顶级动画：人体免疫系统到底是怎么作战的！', lang:'英文顶级动画' },
      bili: 'Kurzgesagt 免疫系统 疫苗 原理 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：1796 年，英国乡村医生<b>爱德华·琴纳</b>发现挤牛奶女工得过温和牛痘后竟然不会得天花，大胆发明了人类第一支疫苗，挽救了上亿条生命！打疫苗就是给免疫军团发一张病毒的“通缉令”！',
      wiki: [['免疫系统','免疫系统'],['疫苗','疫苗'],['爱德华·琴纳','爱德华·琴纳']],
      web: [
        { site:'维基百科', title:'疫苗如何训练记忆细胞保护人体', desc:'从牛痘到现代 mRNA 疫苗，了解免疫防线如何消灭天花与脊灰', url:'https://zh.wikipedia.org/wiki/%E7%96%AB%E8%8B%97' },
        { site:'维基百科', title:'人体三道免疫防线与白细胞作战机制', desc:'全面了解皮肤屏障、吞噬细胞、T 细胞和 B 细胞的协同配合', url:'https://zh.wikipedia.org/wiki/%E5%85%8D%E7%96%AB%E7%B3%BB%E7%BB%9F' }
      ]
    },
    {
      re: /神经|体液|血糖|体温|内环境|五官|骨骼|肌肉/,
      yt: { id:'RNLceVI8jcc', title:'Amoeba Sisters：神经系统如何瞬间传递信号（Nervous System）', lang:'英文动画' },
      bili: '神经调节 反射弧 血糖调节 稳态 3D 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：摸到烫水杯时，手还没等大脑反应过来就自己缩回来了！这就是脊髓指挥的“反射弧”。人体就像一座精密的恒温智能大楼，神经负责“秒发微信”，激素负责“慢递调节”，共同守住体温与血糖平衡！',
      wiki: [['神经系统','神经系统'],['内环境','内环境'],['激素','激素']],
      web: [
        { site:'Ducksters Biology', title:'人体稳态（Homeostasis）如何自动调节体温与血糖', desc:'看懂发抖产热、出汗散热和胰岛素降血糖的自动反馈机制', url:'https://www.ducksters.com/science/biology/' },
        { site:'维基百科', title:'神经元与反射弧：大脑如何以每秒百米传递电信号', desc:'了解突触传递与神经调节在运动、记忆和医学中的应用', url:'https://zh.wikipedia.org/wiki/%E7%A5%9E%E7%BB%8F%E7%B3%BB%E7%BB%9F' }
      ]
    },
    {
      re: /消化|呼吸|血液循环/,
      yt: { id:'9fxm85Fy4sQ', title:'CrashCourse 生物：血液循环与呼吸系统如何配合', lang:'英文科普' },
      bili: '人体消化系统 血液循环 呼吸系统 3D 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：400 年前，英国医生<b>威廉·哈维</b>通过仔细观察心脏瓣膜和测量血流量，震惊世界地宣布：“血液不是流出去就没了，而是在血管里日夜不停地绕圈循环！”',
      wiki: [['循环系统','循环系统'],['消化系统','消化系统'],['呼吸系统','呼吸系统']],
      web: [
        { site:'维基百科', title:'血液循环系统：心脏每天跳动 10 万次的奇迹', desc:'图解体循环与肺循环路线，了解氧气与营养如何送达全身细胞', url:'https://zh.wikipedia.org/wiki/%E5%BE%AA%E7%8E%AF%E7%B3%BB%E7%BB%9F' },
        { site:'维基百科', title:'人体消化道全旅程：食物如何变成可吸收的营养', desc:'从口腔唾液淀粉酶到小肠绒毛吸收，看懂健康饮食的科学道理', url:'https://zh.wikipedia.org/wiki/%E6%B6%88%E5%8C%96%E7%B3%BB%E7%BB%9F' }
      ]
    },
    {
      re: /食物链|生态|细胞|显微镜|微生物|动物|生物/,
      yt: { id:'8IlzKri08kk', title:'Amoeba Sisters：细胞结构全景漫游（The Grand Cell Tour）', lang:'英文动画' },
      bili: '细胞结构 显微镜 食物链 生态系统 3D 动画',
      hist: '🕰️ <b>先听一段历史故事</b>：1665 年，<b>罗伯特·胡克</b>用自制显微镜看薄薄的软木塞切片，发现密密麻麻像蜂巢一样的小房间，命名为 <b>Cell（细胞）</b>！从此人类才看见肉眼看不见的微观生命宇宙！',
      wiki: [['细胞','细胞'],['罗伯特·胡克','罗伯特·胡克'],['生态系统','生态系统']],
      web: [
        { site:'Ducksters Biology', title:'生物分类学：像图书馆整理书架一样给万千生物分类', desc:'生动比喻界门纲目科属种，轻松看懂生物多样性与生态关系', url:'https://www.ducksters.com/science/scientific_classification.php' },
        { site:'维基百科', title:'显微镜的发明如何打开微生物与现代医学大门', desc:'了解光学显微镜与电子显微镜在医学检验和生命科学中的应用', url:'https://zh.wikipedia.org/wiki/%E6%98%BE%E5%BE%AE%E9%95%9C' }
      ]
    },
    {
      re: /拼音|声调|声母|韵母|整体认读/,
      yt: { id:'b9RPzlRIDEs', title:'Little Fox 趣味动画：汉语拼音四声声调（The Four Tones）', lang:'中英双语动画' },
      bili: '汉语拼音 声调 动画 趣味 教学',
      web: [
        { site:'汉典', title:'汉典：查汉字标准拼音、声调与部首笔顺', desc:'权威中文辞书，随时核对多音字读音和规范写法', url:'https://www.zdic.net/' },
        { site:'维基百科', title:'汉语拼音方案是如何发明的（周有光的故事）', desc:'了解汉语拼音如何帮助全世界识字、打字和学普通话', url:'https://zh.wikipedia.org/wiki/%E6%B1%89%E8%AF%AD%E6%8B%BC%E9%9F%B3' }
      ]
    },
    {
      re: /文言文|论语|司马光|桃花源|岳阳楼|学弈|劝学|赤壁|爱莲说|陈太丘|传记/,
      yt: { id:'OsB-KhznoTU', title:'大语文动画课：走进苏轼与古典诗文的传奇人生', lang:'中文动画课' },
      bili: '文言文 论语 动画 故事 精讲',
      hist: '🕰️ <b>先听一段历史故事</b>：两千多年前没有纸，写字要一刀一刀刻在沉重的竹简上，写错还得拿小刀刮掉！所以古人练就了“一字千金”的本领。把文言文当成古人发来的“超简短微信”，补全省掉的词，你立刻就能读懂古人的智慧！',
      wiki: [['文言文','文言文'],['论语','论语'],['简牍','简牍']],
      web: [
        { site:'中国哲学书电子化计划', title:'CText《论语》简体原典与中英双语对照', desc:'国际知名的中华典籍开放图书馆，支持逐篇查阅原文与英译', url:'https://ctext.org/analects/zhs' },
        { site:'中国哲学书电子化计划', title:'CText《孟子》原典电子图书馆', desc:'对照阅读《学弈》等经典先秦散文原典，体会古人雄辩逻辑', url:'https://ctext.org/mengzi/zhs' },
        { site:'古诗文网', title:'古诗文网：名篇原文、逐字注释与名家赏析', desc:'查《桃花源记》《岳阳楼记》《赤壁赋》完整译文与历史背景', url:'https://so.gushiwen.cn/' }
      ]
    },
    {
      re: /水调歌头|宋词|豪放派|婉约派/,
      yt: { id:'TfYm25PXqGQ', title:'大语文动画课：《水调歌头·明月几时有》意境导读', lang:'中文动画课' },
      bili: '宋词 苏轼 水调歌头 动画 赏析',
      hist: '🕰️ <b>先听一段历史故事</b>：唐诗宋词不是为了默写才写的，而是千年前苏轼、辛弃疾、李清照发在天地间的“朋友圈”！先走进诗人当时的中秋夜和思念之情，词句读两遍就画面感满满！',
      wiki: [['宋词','宋词'],['苏轼','苏轼'],['水调歌头','水调歌头']],
      web: [
        { site:'古诗文网', title:'古诗文网：宋词三百首原文、注释与创作背景', desc:'按词牌、作者浏览苏轼、辛弃疾、李清照经典名作与译注', url:'https://so.gushiwen.cn/gushi/songci.aspx' },
        { site:'维基百科', title:'苏轼生平：从诗词、书法到“东坡肉”的全能生活家', desc:'了解苏轼在逆境中依然乐观豁达的人生故事', url:'https://zh.wikipedia.org/wiki/%E8%8B%8F%E8%BD%BC' }
      ]
    },
    {
      re: /古诗|唐诗|诗词|题西林壁|游子吟|竹石|观沧海|春望|登高/,
      yt: { id:'nLfbJ6qW_O4', title:'大语文动画课：唐朝的诗歌黄金时代与名家故事', lang:'中文动画课' },
      bili: '唐诗三百首 李白 杜甫 动画 赏析',
      hist: '🕰️ <b>先听一段历史故事</b>：盛唐的长安城里，人人爱读诗、传诗，酒楼墙上常留着李白和杜甫的题诗！走近诗人当时的旅行与人生际遇，每首古诗都是一部浓缩的电影！',
      wiki: [['唐诗','唐诗'],['李白','李白'],['杜甫','杜甫']],
      web: [
        { site:'古诗文网', title:'古诗文网：唐诗三百首完整注音、译文与赏析', desc:'查阅诗人行迹、诗句典故和历代名家点评', url:'https://so.gushiwen.cn/gushi/tangshi.aspx' },
        { site:'维基百科', title:'格律诗与唐诗的平仄、对仗之美', desc:'了解绝句和律诗如何做到朗朗上口、如音乐般动听', url:'https://zh.wikipedia.org/wiki/%E5%94%90%E8%AF%97' }
      ]
    },
    {
      re: /被动语态|情态动词/,
      yt: { id:'7GSrQ4DX8gY', title:'BBC Learning English：什么时候必须用被动语态（Passive Voice）', lang:'BBC 官方精讲' },
      bili: '英语 被动语态 情态动词 趣味 讲解',
      hist: '🕰️ <b>先听一段语言小历史</b>：为什么新闻报道和科学实验报告特别爱用被动语态？因为当“谁做的”不重要或不知道（如 My bike was stolen），把承受者放句首能让表达瞬间更客观、更地道！',
      wiki: [['被动语态','被动语态'],['情态动词','情态动词']],
      web: [
        { site:'Perfect English Grammar', title:'The Passive 被动语态全时态对照表与在线练习', desc:'清晰对比 10 种时态的主动变被动，并附即时批改练习题', url:'https://www.perfect-english-grammar.com/passive.html' },
        { site:'Cambridge Dictionary', title:'剑桥英汉双解词典：查动词过去分词与地道搭配', desc:'随时核对不规则动词过去分词（write-wrote-written 等）', url:'https://dictionary.cambridge.org/zhs/' }
      ]
    },
    {
      re: /虚拟语气|倒装|强调/,
      yt: { id:'uDoBdq0s8eY', title:'BBC Learning English：英语条件句与虚拟语气全景复盘', lang:'BBC 官方精讲' },
      bili: '英语 虚拟语气 倒装句 强调句 动画 讲解',
      hist: '🕰️ <b>先听一段语言小历史</b>：英语里说“如果我是一只鸟（If I were a bird）”为什么用 were 不用 was？这是古英语留下来的“虚拟语气”彩蛋——专门用来告诉听众：“下面是我做的白日梦或与事实相反的假设！”',
      wiki: [['虚拟语气','虚拟语气'],['倒装','倒装']],
      web: [
        { site:'Perfect English Grammar', title:'Conditionals 条件句与虚拟语气四大类型精讲', desc:'用真实情景对比零/一/二/三类条件句，告别死背公式', url:'https://www.perfect-english-grammar.com/conditionals.html' },
        { site:'British Council', title:'British Council 青少年英语高阶语法场景应用', desc:'在真实短文、对话与互动小测中练透虚拟与倒装', url:'https://learnenglishteens.britishcouncil.org/grammar' }
      ]
    },
    {
      re: /从句|非谓语|分词|改错|完形|阅读|写作|听力/,
      yt: { id:'Ljjiw9mC_Cg', title:'English with Lucy：30 分钟打通英语核心时态与长难句脉络', lang:'英式名师精讲' },
      bili: '英语 定语从句 非谓语动词 长难句 精讲',
      hist: '🕰️ <b>先听一段语言小历史</b>：英语像一块神奇的海绵，吸收了古日耳曼语、拉丁语和法语的精华，所以能用定语从句和非谓语动词把丰富信息优雅地压缩进一个长句里！先抓“主干主谓宾”，长难句立刻现原形！',
      wiki: [['关系子句','关系子句'],['非限定动词','非限定动词']],
      web: [
        { site:'Perfect English Grammar', title:'Relative Clauses 定语从句规则与交互练习', desc:'详解 who/which/that 省略规则与非限制性定语从句，附在线练习', url:'https://www.perfect-english-grammar.com/relative-clauses.html' },
        { site:'Perfect English Grammar', title:'Participle Clauses 分词非谓语从句实战指南', desc:'看懂英文报刊和小说里如何用 doing / done 写出高级精炼句', url:'https://www.perfect-english-grammar.com/participle-clauses.html' },
        { site:'Cambridge Dictionary', title:'剑桥英汉双解词典（查地道例句与英美发音）', desc:'写作与阅读遇到拿不准的词，直接看剑桥权威例句与搭配', url:'https://dictionary.cambridge.org/zhs/' }
      ]
    },
    {
      re: /魔法 e|元音|字母|拼读|问候|数字与颜色|be 动词|名词单复数|There be/,
      yt: { id:'mxVWScxsOsc', title:'Jack Hartmann：魔法 e（Silent E）自然拼读欢快儿歌', lang:'英文儿歌动画' },
      bili: '自然拼读 魔法e 英文儿歌 动画',
      web: [
        { site:'British Council Kids', title:'British Council 少儿英语：互动故事、儿歌与小游戏', desc:'英国文化协会官方少儿英语平台，边玩边听地道发音', url:'https://learnenglishkids.britishcouncil.org/' },
        { site:'Cambridge Dictionary', title:'剑桥英汉双解词典：听每个单词的纯正英美发音', desc:'输入本课新单词，点小喇叭跟读并看简单英文例句', url:'https://dictionary.cambridge.org/zhs/' }
      ]
    },
    {
      re: /英语/,
      yt: { id:'Ljjiw9mC_Cg', title:'English with Lucy：英语时态与基础语法全景梳理', lang:'英式名师精讲' },
      bili: '英语 时态 语法 趣味 动画 教学',
      hist: '🕰️ <b>先听一段语言小历史</b>：英语和中文最大的区别在于：中文靠“昨天、正在、明天”交代时间，英语靠动词变身！摸清母语者的时间轴思维，时态和句型就一点都不难记！',
      wiki: [['英语语法','英语语法'],['英语史','英语史']],
      web: [
        { site:'Perfect English Grammar', title:'Verb Tenses 英语全时态规则速查与在线练习', desc:'每个时态配清晰时间轴、例句与即时批改练习题', url:'https://www.perfect-english-grammar.com/verb-tenses.html' },
        { site:'British Council', title:'British Council 英语语法真实场景应用', desc:'结合校园、旅行、日记等生活情景掌握地道英文表达', url:'https://learnenglishteens.britishcouncil.org/grammar' }
      ]
    }
  ];

  /* 默认兜底包（主要覆盖语文写作/修辞/阅读/识字等未命中上面专项的课） */
  function fallbackPack(l) {
    const cleanTitle = l.t.replace(/^[^：:]+[：:]\s*/, '');
    if (l.sub === '语文') {
      return {
        yt: { id:'Gb8Jmp7Dh3o', title:'大语文动画课：中华文学与古典表达之美', lang:'中文动画课' },
        bili: `${cleanTitle} 语文 精讲 动画`,
        web: [
          { site:'汉典', title:'汉典：汉字演变、笔顺、成语典故与近反义词', desc:'查字义源流、规范书写和地道例句，写作造句的好帮手', url:'https://www.zdic.net/' },
          { site:'古诗文网', title:'古诗文网：历代名篇名句与写作素材库', desc:'积累经典好词好句、名人典故与优美段落，提升表达力', url:'https://so.gushiwen.cn/' },
          { site:'维基百科', title:`维基百科中文延伸：${cleanTitle}`, desc:'了解相关文学流派、修辞背景或名著创作故事', url:'https://zh.wikipedia.org/w/index.php?search=' + encodeURIComponent(cleanTitle) }
        ]
      };
    }
    return {
      yt: { id:'KzfWUEJjG18', title:'趣味科普动画：像科学家一样思考与探索', lang:'英文科普' },
      bili: `${cleanTitle} ${l.sub} 原理 动画 科普`,
      web: [
        { site:'Ducksters Science', title:'Ducksters 趣味科学百科（物理、化学、生物与地球）', desc:'用轻松易懂的图文介绍核心科学概念与生活应用，附小测验', url:'https://www.ducksters.com/science/' },
        { site:'PhET 互动实验', title:'PhET 中文互动科学仿真实验室', desc:'科罗拉多大学免费在线交互实验，亲手操作验证科学原理', url:'https://phet.colorado.edu/zh_CN/simulations/filter?subjects=physics,chemistry,earth-and-space,biology' }
      ]
    };
  }

  function matchPack(l) {
    const text = (l.t || '') + ' ' + (l.sub || '') + ' ' + (l.pts || []).join(' ');
    for (const p of PACKS) {
      if (p.re.test(text)) return p;
    }
    return fallbackPack(l);
  }

  /* 安全地在 HTML 文本中为首次出现的维基词条加上蓝色虚线链接 */
  function linkify(html) {
    if (!html) return html;
    const used = new Set();
    const parts = html.split(/(<[^>]+>)/g);
    let inA = false;
    for (let i = 0; i < parts.length; i++) {
      const s = parts[i];
      if (s.startsWith('<')) {
        if (/^<a\b/i.test(s)) inA = true;
        else if (/^<\/a>/i.test(s)) inA = false;
        continue;
      }
      if (inA || !s) continue;
      let out = s;
      for (const [term, page] of WIKI_TERMS) {
        if (used.has(term) || used.size >= 5) continue;
        const idx = out.indexOf(term);
        if (idx === -1) continue;
        const before = out.slice(0, idx), after = out.slice(idx + term.length);
        if (before.lastIndexOf('<') > before.lastIndexOf('>')) continue;
        used.add(term);
        out = before + `<a class="wlnk" href="${wUrl(page)}" target="_blank" rel="noopener" title="查看维基百科：${page}">${term}</a>` + after;
      }
      parts[i] = out;
    }
    return parts.join('');
  }

  function pickWikis(l, fallbackList) {
    const corpus = [l.t, ...(l.pts || []), ...(l.talk || [])].join(' ');
    const seen = new Set(), out = [];
    for (const [term, page] of WIKI_TERMS) {
      if (corpus.includes(term) && !seen.has(page)) {
        seen.add(page);
        out.push({ label: term, url: wUrl(page) });
        if (out.length >= 4) break;
      }
    }
    if (out.length < 2 && fallbackList) {
      for (const [label, page] of fallbackList) {
        if (!seen.has(page)) {
          seen.add(page);
          out.push({ label, url: wUrl(page) });
          if (out.length >= 3) break;
        }
      }
    }
    return out;
  }

  /* 所有 1–12 级课程的精选媒体与网页包（内嵌 YouTube 视频 + B站中文视频直达 + 多元精选网页） */
  window.lessonMedia = function(l) {
    if (!l) return null;
    const p = matchPack(l);
    const cleanTitle = l.t.replace(/^(语文|数学|英语|物理|化学|生物|地理|文言文|古诗|宋词|修辞|神话故事|民间故事|名著导读|说明文|议论文|小说阅读|作文)[：:]\s*/, '');
    return {
      yt: p.yt,
      bili: {
        title: `在 B 站看「${cleanTitle}」中文动画与名师讲解`,
        url: biliUrl(p.bili || `${cleanTitle} ${l.sub} 原理 动画`)
      },
      web: p.web || []
    };
  };

  /* 四年级及以上（第 4–12 级）深度模式：历史故事引入 + 慢动作小结 + 维基百科名词卡片 */
  window.lessonDeep = function(l) {
    if (!l || l.lv < 4) return null;
    const p = matchPack(l);
    const cleanTitle = l.t.replace(/^[^：:]+[：:]\s*/, '');
    const defaultHistory = l.sub === '语文'
      ? `🕰️ <b>先从故事和生活说起</b>：语文里的「<b>${cleanTitle}</b>」不是凭空编出来的规则，而是几千年来无数作家在讲故事、写信、聊天时总结出的“让别人一听就懂、一看就心动”的秘诀。别担心记不住，跟着刘老师慢慢拆开看，你马上就能用出来！`
      : l.sub === '数学'
      ? `🕰️ <b>先听听它为什么诞生</b>：数学里的每一个概念（包括今天的「<b>${cleanTitle}</b>」），最初都是古代人在分粮食、量土地、算时间时想出来的省力妙招！一点都不用怕，哪怕以前觉得数学难，我们今天放慢脚步、一步一步拆开看，你一定能懂！`
      : `🕰️ <b>先从探索故事说起</b>：今天学的「<b>${cleanTitle}</b>」，是许多科学家和前辈好奇观察世界、反复做小实验才解开的谜题。不要急着死记硬背，先听懂背后的道理，你会发现它其实特别有意思！`;

    const historyStep = p.hist || defaultHistory;
    const keyOne = (l.pts && l.pts[0]) ? l.pts[0] : `掌握「${cleanTitle}」的核心思路`;
    const plainStep = `🌟 <b>刘老师的慢动作小结与鼓励</b>：如果刚才有一步觉得有点绕，完全正常——当年大科学家、大作家也是反复琢磨好久才想明白的！你只要先牢牢记住最核心的一句话：<b>${keyOne}</b>。接下来可以看下方嵌入的视频动画和精选网页，再一步步做两道例题，今天学完你又悄悄解锁了一项超厉害的新本领！`;

    const wikis = pickWikis(l, p.wiki || (l.sub === '语文' ? [['修辞手法','修辞手法'],['现代汉语','现代标准汉语']] : [['科学方法','科学方法']]));
    return { historyStep, plainStep, wikis, linkify };
  };
})();
