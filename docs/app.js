const HEATMAP_ROWS = [
  "qwertyuiop".split(""),
  "asdfghjkl".split(""),
  "zxcvbnm".split("")
];

const HEATMAP_SAMPLES = {
  q: [6, -0.05, 0.03],
  w: [14, -0.04, 0.04],
  e: [38, -0.03, 0.05],
  r: [18, 0.02, 0.04],
  t: [22, 0.06, 0.03],
  y: [26, -0.04, 0.03],
  u: [34, -0.05, 0.04],
  i: [52, -0.07, 0.02],
  o: [30, -0.06, -0.02],
  p: [9, -0.09, -0.03],
  a: [44, 0.07, -0.02],
  s: [32, 0.05, -0.01],
  d: [28, 0.04, 0.02],
  f: [12, 0.05, 0.02],
  g: [29, 0.07, 0.01],
  h: [36, -0.05, 0.02],
  j: [24, -0.06, 0.01],
  k: [16, -0.07, -0.01],
  l: [21, -0.08, -0.03],
  z: [27, 0.08, -0.05],
  x: [19, 0.06, -0.04],
  c: [25, 0.05, -0.03],
  v: [8, 0.04, -0.03],
  b: [15, 0.06, -0.04],
  n: [58, -0.08, -0.04],
  m: [23, -0.09, -0.05]
};

const SWIPE_HEATMAP_SAMPLES = {
  q: [9, 0.11, 0.09],
  w: [15, 0.08, 0.10],
  e: [31, 0.04, 0.06],
  r: [14, -0.03, 0.05],
  t: [19, -0.06, 0.04],
  y: [18, 0.05, 0.04],
  u: [28, -0.04, 0.07],
  i: [41, -0.08, 0.05],
  o: [24, -0.10, 0.04],
  p: [7, -0.12, 0.03],
  a: [29, 0.09, 0.01],
  s: [21, 0.06, 0.02],
  d: [18, 0.04, 0.01],
  f: [14, 0.03, 0.02],
  g: [31, -0.192, -0.146],
  h: [25, -0.06, -0.02],
  j: [19, -0.05, -0.01],
  k: [15, -0.07, -0.01],
  l: [20, -0.09, -0.02],
  z: [16, 0.08, -0.05],
  x: [18, 0.06, -0.04],
  c: [14, 0.04, -0.03],
  v: [8, 0.03, -0.03],
  b: [13, 0.05, -0.04],
  n: [36, -0.08, -0.04],
  m: [19, -0.10, -0.05]
};

const LAB_CASES = {
  typo: {
    raw: "renfuomeishi",
    badge: { zh: "全拼 · 邻键盲打", en: "Full Pinyin · Typo Recovery" },
    cands: ["人多没事", "人若没事", "人没事", "ren fuo mei shi"],
    title: {
      zh: "精准捞回邻键误触，严守干净输入不误改",
      en: "Recovers adjacent-key thumb slips while protecting clean typing"
    },
    body: {
      zh: "快速盲打时 d/f 邻键极易带偏（renduomeishi 误敲为 renfuomeishi）。落墨引擎结合按键真实落点与整句上下文重排，将「renfuomeishi」精准拉回首选「人多没事」，同时支持双指换位、漏敲补全与多按滤除。",
      en: "Fast thumb typing easily slips onto an adjacent key like d/f ('renduomeishi' typed as 'renfuomeishi'). Inkstone pairs keycap landing coordinates with local sentence reranking—restoring '人多没事' as top candidate while handling two-thumb transpositions and missed finals."
    }
  },
  disambig: {
    raw: "qizhongkaoshi",
    badge: { zh: "句首 · 双向语义消歧", en: "Sentence-Start · Bidirectional Rerank" },
    cands: ["期中考试", "其中考试", "起中考试", "其中"],
    title: {
      zh: "句首无上文也能向右看，一次命中目标长词",
      en: "Looks ahead before committing even with zero left context"
    },
    body: {
      zh: "一句开头遇到同音音节（qi zhong）时，端侧双向整句重排结合上文语境会在句末输完前自动校对首词，将「期中考试」顶至首选，显著减少回删返工；支持最高 64 字符长句连续输入。",
      en: "At the start of a sentence, on-device bidirectional sentence reranking locks '期中考试' on the first pass without cloud round-trips, supporting continuous long-sentence decoding up to 64 characters."
    }
  },
  mixed: {
    raw: "woaiiphone",
    badge: { zh: "全拼/双拼 · 无缝混输", en: "CN + EN Seamless Input" },
    cands: ["我爱 iPhone", "我按 iPhone", "我爱", "iPhone"],
    title: {
      zh: "句内中英混合一遍上屏，自动保留规范大小写",
      en: "Single-pass CN-EN composition with idiomatic casing"
    },
    body: {
      zh: "无需反复切换中英文键盘。一次输入即可在同一句中自然衔接汉语拼音与常见英文词，自动输出「iPhone」「MacBook Pro」「Apple Store」「GitHub」「Wi-Fi」等标准大小写与空格格式。",
      en: "No keyboard toggling needed. Compose Chinese syllables alongside English terms in a single pass while preserving idiomatic casing for iPhone, MacBook Pro, GitHub, and Wi-Fi."
    }
  },
  habit: {
    raw: "j → i → n → t → i → a → n → j → i → a → n",
    badge: { zh: "26 键全拼 · 常用词组一笔滑行", en: "26-Key · Single-Stroke Phrase Swipe" },
    cands: ["今天见", "今天间", "金天见", "jin tian jian"],
    title: {
      zh: "单手一笔连滑常用词组，不影响点按零延迟手感",
      en: "Single-stroke words & common phrases without slowing down tap typing"
    },
    body: {
      zh: "内置约 5.1 MB 自研端侧轻量神经滑行引擎，手指从首字母一笔划过目标键位松手即可毫秒级本地输出单字与常用词组；单点与双手快打依旧保持零延迟响应，Pro 用户还可开启个人转折落点与前后鼻音自适应校准。",
      en: "Powered by a compact ~5.1 MB on-device neural swipe engine: glide across letters in one continuous stroke for instant characters and common phrases, while single taps and two-thumb speed typing remain zero-latency."
    }
  }
};

const SCHEME_DEMOS = {
  quanpin: {
    word: { zh: "零联网双拼", en: "Full Pinyin · 零联网双拼" },
    count: { zh: "21 键 · 标准全拼（支持一笔滑行）", en: "21 Taps · Full Pinyin + Swipe" },
    keys: ["ling", "lian", "wang", "shuang", "pin"],
    space: "拼"
  },
  t9: {
    word: { zh: "零联网九键", en: "9-Key T9 · 零联网九键" },
    count: { zh: "原生双行顶栏 · 多音节连续锁定", en: "Native 2-Row Bar · Chained Syllable Lock" },
    keys: ["5464", "5426", "9264", "548", "5426"],
    space: "拼"
  },
  xiaohe: {
    word: { zh: "零联网双拼", en: "Xiaohe Shuangpin · 零联网双拼" },
    count: { zh: "10 键 · 减少 52% 击键", en: "10 Taps · 52% Fewer Taps" },
    keys: ["lk", "lm", "wh", "ul", "pb"],
    space: "鹤"
  },
  ziranma: {
    word: { zh: "零联网双拼", en: "Ziranma Shuangpin · 零联网双拼" },
    count: { zh: "10 键 · 减少 52% 击键", en: "10 Taps · 52% Fewer Taps" },
    keys: ["ly", "lm", "wh", "ud", "pn"],
    space: "自"
  },
  microsoft: {
    word: { zh: "零联网双拼", en: "Microsoft Shuangpin · 零联网双拼" },
    count: { zh: "10 键 · 10 键中排 ; = ing", en: "10 Taps · 10-Key Row ; = ing" },
    keys: ["l;", "lm", "wh", "ud", "pn"],
    space: "微"
  },
  sogou: {
    word: { zh: "零联网双拼", en: "Sogou Shuangpin · 零联网双拼" },
    count: { zh: "10 键 · 10 键中排 ; = ing", en: "10 Taps · 10-Key Row ; = ing" },
    keys: ["l;", "lm", "wh", "ud", "pn"],
    space: "搜"
  }
};

const OPENCC_DEMOS = {
  sc: {
    sentence: "这款离线输入法内存占用极低，支持导入自定义词库。",
    diff: {
      zh: "所有个人记忆与上下文学习均以规范简体统一存储，切换输出标准不分裂词库。",
      en: "Personal lexicon and contextual learning stay unified in canonical Simplified internally—switching output never fragments your memory."
    }
  },
  tw: {
    sentence: "這款離線輸入法記憶體佔用極低，支援匯入自訂詞庫。",
    diff: {
      zh: "OpenCC s2twp 词级转换：内存 → 記憶體 · 支持 → 支援 · 导入 → 匯入 · 自定义 → 自訂",
      en: "OpenCC s2twp phrase conversion: 内存 → 記憶體 · 支持 → 支援 · 导入 → 匯入 · 自定义 → 自訂"
    }
  },
  hk: {
    sentence: "這款離線輸入法內存佔用極低，支持導入自定義詞庫。",
    diff: {
      zh: "OpenCC s2hk 港标字形转换，保留本机简体词库统一检索与自动学习",
      en: "OpenCC s2hk Hong Kong character standards backed by unified local lexicon indexing"
    }
  }
};

const I18N = {
  zh: {
    docTitle: "Lokey — 纯离线零联网的 iOS 中文输入法",
    docDesc: "Lokey 是一款纯离线、零联网的 iOS 中文输入法，1:1 对齐系统原生手感，支持 26 键全拼与一笔滑行、原生双行九宫格 9 键（多音节连续选拼音）、小鹤/自然码/微软/搜狗双拼，可离线挂载 55.4 万词白霜词库，安装包不含任何联网代码。",
    themeLight: "浅色",
    themeDark: "深色",
    navLovox: "Lovox 语音 ↗",
    navPack: "白霜包",
    heroKicker: "物理级零联网 · 二进制符号与沙盒权限独立可审计",
    heroTitle: "原生手感，上手即熟。<br />物理零联网的 iOS 中文输入法。",
    heroSub: "1:1 对齐 iOS 原生键位比例与交互直觉，支持 26 键全拼、原生双行九宫格 9 键（整句多音节连续选拼音）与小鹤/自然码/微软/搜狗双拼，换键盘零适应成本。点按零延迟跟手，支持单指一笔连滑常用词组；挂载 55.4 万大词库久用依然轻快不闪退。全工程不含一行联网代码，每一次敲击都留在你的 iPhone 里。",
    ctaAppStore: "前往 App Store 下载 ↗",
    ctaAudit: "零联网安全审计",
    ctaPack: "55.4 万词白霜包",
    heroMeta: "国区及全球 App Store 已正式上架 · 适配 iOS 17+ 与 iOS 26 · 全拼滑行 / 九宫格 / 四大双拼永久免费",
    cardScheme: "26 键 / 九宫格 / 双拼",
    cardEngineSub: "落墨 · Inkstone · 纯离线双向神经整句引擎",
    cardStatusText: "无需「允许完全访问」· 默认 26 键点按与滑行离线可用",
    cardOfflineTag: "纯离线",
    hm1Label: "原生手感",
    hm1Sub: "零适应成本",
    hm2Label: "一笔滑行",
    hm2Val: "词组连滑",
    hm2Sub: "点按零延迟",
    hm3Label: "超大词库",
    hm3Val: "55.4万",
    hm3Sub: "久用不卡不闪退",
    cardAction: "探索下方互动体验台与零联网审计",
    feelKicker: "手感与交互",
    feelTitle: "不改肌肉记忆，只把细节做透",
    feelSub: "许多第三方键盘之所以难适应，源于微偏的键距、迟滞的弹窗与陌生的手势。Lokey 严格对齐 iOS 原生光学布局与操作直觉，让你保留多年养成的盲打手感，同时获得细腻的无级震动与跟手响应。",
    gTitle: "快捷手势",
    gChip: "原生交互",
    keySpace: "空格",
    g1Title: "光标滑移与单手快切",
    g1Desc: "长按空格移光标；长按左下表情键快切单手或分拆模式",
    g2Title: "左滑一键清空",
    g2Desc: "在退格键向左轻扫，整句重输不累手",
    g3Pill: "拼音 · 部首 · 笔画",
    g3Title: "下拉筛字与长按忘词",
    g3Desc: "下拉候选栏即可按拼音/部首/笔画找生僻字，长按个人词即删",
    g4Title: "上滑数与纯英锁",
    g4Desc: "可选 Q–P 上滑出数字 · 长按 123 锁纯英",
    rTitle: "原生系统规格对齐",
    r1Title: "1:1 液态玻璃与全方案自适应布局",
    r1Sub: "全透明根视图透出原生 Liquid Glass 底座；九宫格常驻原生双行顶栏与横向多音节选拼音条，完整覆盖 26 键全拼、小鹤/自然码/微软/搜狗双拼与展开屏对称分拆，空闲与输入态零跳变。",
    r2Title: "CoreHaptics 干脆单脉冲震动与声学",
    r2Sub: "0%–100% 连续单脉冲震动滑块（高强度无二段拖尾）配合三档系统原生按键音效与四档候选字号（含特大档位），本机毫秒级同步。",
    r3Title: "点按零延迟，常用词组一笔滑行",
    r3Sub: "按键按下即刻响应，单点与双手快打互不干扰；26 键全拼支持单指一笔连滑单字与常用词组，配合 120Hz 水墨轨迹反馈。",
    r4Title: "上下文智能标点、自动闭合与 Emoji",
    r4Sub: "按上文语境自动联想「？」「！」「，」「。」，12:00 / 3.14 / localhost:8080 自动半角，成对括号自动闭合居中；自带 4×8 横滑 Emoji 面板与 400+ 日常词表情联想。",
    labKicker: "落墨引擎 · 互动体验",
    labTitle: "端侧落墨引擎：点按与滑行都顺手，不借云端半步",
    labSub: "无论是双拇指盲打还是单手一笔连滑，都在本机毫秒级完成识别与纠错。点按左侧键帽查看个人落点贴合示意，或切换右侧真实输入场景。",
    hmTitle: "26 键盲打热区云图",
    hmTitleSwipe: "26 键滑行热区云图",
    hmSub: "示例预览 · 随日常打字贴合双拇指落点 · 微调范围 ±20%",
    hmSubSwipe: "示例预览 · 随日常滑行贴合转折落点 · 微调范围 ±22%",
    hmModeTap: "盲打",
    hmModeSwipe: "滑行",
    hmLegAnchor: "实测键心锚点",
    hmLegAnchorSwipe: "转折偏移矢量",
    hmLegWash: "键帽墨晕浓淡代表落点频次",
    hmLegCount: "26/26 键",
    inkTitle: "落墨 · Inkstone 离线解码",
    inkSub: "点按纠错 · 常用词组滑行 · 九宫格 · OpenCC 简繁",
    tabTypo: "邻键纠错",
    tabDisambig: "双向消歧",
    tabMixed: "中英混输",
    tabHabit: "一笔滑行",
    scrKicker: "应用界面",
    scrTitle: "冷瓷与曜石：安静、克制的原生工具感",
    scrSub: "无开屏、无红点、无皮肤商城。浅色如冷瓷温润，深色随 OLED 纯黑沉静；从实时试打台、盲打热区云图到词库热挂载，每一页只留真正有用的控制项。",
    scr1Title: "1:1 液态玻璃与一笔滑行",
    scr1Desc: "全透明根视图透出原生底座，支持 120Hz 水墨轨迹单指连滑常用词组。",
    scr2Title: "曜石深色与双热区云图",
    scr2Desc: "OLED 纯黑外观直观呈现 26 键拇指落点偏移与滑行转折热区分布。",
    scr3Title: "全方案切换与无级震动",
    scr3Desc: "全拼、双行九宫格与四大双拼一键即切，搭配 0%–100% 连续单脉冲震动。",
    scr4Title: "55.4 万词白霜包按需直读",
    scr4Desc: "只读 mmap 挂载外部 .lokeypack，本机 SHA-256 校验且随时可切回内置词库。",
    auditKicker: "独立零联网验证",
    auditTitle: "不靠隐私条款背书，靠二进制里没有联网代码",
    auditSub: "输入法接触你最私密的每一次敲击。我们在 Lokey-Audit 公开正式版沙盒权限清单、隐私声明与自动化审计脚本，任何人都可用系统工具直接核验 Mach-O 二进制零网络符号。",
    shTitle: "100% 物理零联网承诺",
    shSub: "无任何联网模块、网络接口调用或数据上传",
    shZ1: "网络权限与框架",
    shZ2: "Socket / HTTP 符号",
    shZ3: "敏感词过滤干预",
    shP1Title: "关闭「允许完全访问」（默认即用）",
    shP1Badge: "核心可用",
    shP1Desc: "26 键点按与滑行、内置纯净大词库、盲打纠错与表情联想完整离线可用",
    shP2Title: "开启「允许完全访问」（按需可选）",
    shP2Badge: "仅本机容器",
    shP2Desc: "仅用于本机 App Group 同步九宫格/双拼、OpenCC 简繁、模糊音与手感设置、个人词库、外部 .lokeypack 与震动音效；安全输入框自动隔离",
    shBtn: "前往 Lokey-Audit 查阅二进制审计报告与清单",
    copyBtn: "复制审计命令",
    termComment1: "# 1. 沙盒 Entitlements、Info.plist 与隐私清单零联网核验",
    termComment2: "# 2. Mach-O 可执行文件 otool -L / nm -u / codesign 零网络符号审查",
    termFootNote: "完整 Apple Privacy Manifest 声明",
    packKicker: "词库扩展生态",
    packTitle: "开箱 50.6 万纯净词库，亦可零拷贝挂载 55.4 万词白霜包",
    packSub: "借助只读 mmap 内存映射，83.79 MB 含万象离线语法增强的静态词典无需整包拷入运行内存即可按需直读，稳居 iOS 键盘扩展严苛内存上限之内；并支持在浏览器本地「词库合包工坊」免命令行并入专属行业词表。",
    packCardHead: "Kianuni/lokey-frost-pack · 白霜 + 万象离线语法包（v0.9.11）",
    packMmapTag: "mmap 零拷贝",
    pkStat1: "中文词条",
    pkStat2: "万象语法转移边",
    pkStat3: "单文件体积",
    pkRowShortcutTitle: "iOS 快捷指令一键更新（更新Lokey词库）",
    pkRowShortcutSub: "自动经 packs.lokeyink.com 加速源拉取含万象离线语法增强的最新白霜词库包，本机校验 SHA-256 后直接唤起 Lokey 导入",
    pkRowStudioTitle: "网页端词库合包工坊（Pack Studio · 零上传）",
    pkRowStudioSub: "纯浏览器本地 Web Worker 运行：免命令行拖入搜狗 .scel、百度 .bdict、QQ .qcel、Rime .dict.yaml 合成专属 .lokeypack",
    pkRowMirrorTitle: "官方高速加速源直链（packs.lokeyink.com）",
    pkRowMirrorSub: "自动与 GitHub Releases 保持 SHA-256 字节级一致，边缘高速直连并支持断点续传",
    pkRow1Title: "GitHub Releases 官方源站下载",
    pkRow1Sub: "前往 GitHub Releases 获取 v0.9.11 成品词库包与 .sha256，内嵌万象离线语法段、成语简拼/联想增强与端侧重排权重",
    pkRow2Title: "零依赖 Python 3 离线编译器与 Rime 定制",
    pkRow2Sub: "使用 --extra-dict 合入个人 Rime .dict.yaml 专业词表；支持在 Lokey 主应用导入 Rime .userdb.txt",
    shaRowTitle: "SHA-256（rime-frost.lokeypack · 87,857,328 B）",
    copySha: "复制",
    schTitle: "输入方案与 OpenCC 词级简繁",
    schSub: "全拼 / 九宫格 / 小鹤 / 自然码 / 微软 / 搜狗双拼即时切换 · 简体统一记忆",
    schTabQP: "26 键全拼",
    schTabT9: "九宫格",
    schTabXH: "小鹤双拼",
    schTabZRM: "自然码",
    schTabMS: "微软双拼",
    schTabSG: "搜狗双拼",
    ccTabSC: "简体中文",
    ccTabTW: "台灣正體",
    ccTabHK: "香港標準",
    swTitle: "顺手细节与效率定制",
    swSub: "按习惯独立微调 · 默认保持原生纯粹",
    swChip: "App Group 同步",
    sw1Title: "首排按键上滑输入数字（Q–P → 1–0）",
    sw1Sub: "关闭时 Q–P 按下即刻上屏；开启后支持上滑直出数字，不误触常规拼写",
    sw2Title: "空格左侧常驻标点键（关闭 / 逗号 / 句号）",
    sw2Sub: "随中英文语境自动切换全角（，/。）与半角（, / .），单手一键直达高频句读",
    sw2Tag: "关 / ，/ 。",
    sw5Title: "单手贴边、展开屏分拆与双拼提示",
    sw5Sub: "支持左/右侧单手模式与展开大屏左右分拆 26 键（长按表情键快切），双拼可选显示韵母角标",
    sw5Tag: "单手 / 分拆",
    sw3Title: "双击空格句号、成对括号与表情联想",
    sw3Sub: "双击空格输出句号，可选开启成对括号自动闭合，内置 400+ 口语表情候选",
    sw4Title: "自定义模糊音等价匹配",
    sw4Sub: "自由勾选平翘舌（zh/z、ch/c、sh/s）、前后鼻音及 n/l、f/h 等价规则",
    sw4Tag: "可独立开关",
    pipTitle: "端侧轻量神经滑行与核心能力规格",
    pipSub: "全部识别、纠错与滑行解码均在本机毫秒级完成，零云端依赖",
    pipChip: "全程离线零联网",
    pip1Title: "点按零延迟",
    pip1Desc: "按下即刻响应，单点与双手快打互不干扰不吞键",
    pip2Title: "常用词组一笔滑行",
    pip2Desc: "约 5.1 MB 自研端侧轻量神经滑行引擎，单指连滑毫秒级出词",
    pip3Title: "全方案原生手感",
    pip3Desc: "覆盖 26 键全拼、九宫格 9 键、小鹤/自然码/微软/搜狗双拼与展开屏分拆",
    pip4Title: "盲打与滑行自校准",
    pip4Desc: "随日常使用贴合落点与易混音习惯，不留任何原始轨迹",
    pip5Title: "密码框自动隔离",
    pip5Desc: "识别系统安全输入框后自动暂停一切词库记忆与统计记录",
    pipB1Title: "约 5.1 MB 端侧滑行模型",
    pipB1Desc: "轻量化本地神经模型随包内置，无需联网下载即可一笔连滑常用词组",
    pipB2Title: "55 万大词库久用不闪退",
    pipB2Desc: "词典以只读零拷贝 mmap 直接挂载，不占运行内存，长时间高频打字依旧轻快稳定",
    pipB3Title: "物理级零联网隔离",
    pipB3Desc: "宿主与键盘扩展均为 0 网络框架、0 Socket 符号，Mach-O 符号表与权限签名公开可验",
    cmpKicker: "横向对比",
    cmpTitle: "在系统原生与联网大厂之间，给隐私与手感一个两全解",
    cmpSub: "系统键盘安心却词库封闭，传统第三方词库丰富却常伴联网与臃肿。Lokey 把两者的长处留在同一块纯离线键盘里。",
    cmpScrollHint: "左右滑动查看完整三列对比",
    cmpColDim: "对比维度",
    cmpColStock: "iOS 系统自带",
    cmpColCloud: "传统联网第三方",
    cmpR1K: "物理零联网与可审计",
    cmpR1L: "0 网络框架 / 0 Socket · 二进制符号与权限清单可验",
    cmpR1S: "系统闭源组件",
    cmpR1C: "普遍联网与云端候选",
    cmpR2K: "关闭「允许完全访问」",
    cmpR2L: "26 键点按与滑行、内置大词库与盲打纠错完整离线可用",
    cmpR2S: "系统内置权限",
    cmpR2C: "功能降级或无法同步",
    cmpR3K: "iOS 26 原生手感",
    cmpR3L: "1:1 液态玻璃几何，零学习适应成本",
    cmpR3S: "原生手感基准",
    cmpR3C: "键位比例与动效常有偏移",
    cmpR4K: "盲打纠错与一笔滑行",
    cmpR4L: "26 键个人双热区云图 + 离线常用词组滑行",
    cmpR4S: "黑盒纠错 · 无个人热区视图",
    cmpR4C: "多依赖云端模型纠错",
    cmpR5K: "外置词库与数据迁移",
    cmpR5L: "只读 mmap .lokeypack + Rime 双向迁移",
    cmpR5S: "封闭词库 · 不支持导入",
    cmpR5C: "多为专有云账号同步",
    cmpR6K: "商业模式与隐私边界",
    cmpR6L: "零广告 · 零订阅 · 核心打字永久免费",
    cmpR6S: "系统附带免费",
    cmpR6C: "常见皮肤广告或会员订阅",
    memTitle: "本机自造词记忆与快捷短语",
    memSub: "只记常用好词 · 简码直出高频短语",
    mem1Title: "分步选词自动记住个人短语",
    mem1Sub: "日常分步拼合的人名、术语与常用词自动存于 App Group 本地 SQLite，自动过滤口语短句污染",
    mem2Title: "21 天遗忘曲线与曝光降权",
    mem2Sub: "自造词按 21 天半衰期平滑衰减，展示未选的冗余词自动降权让位，绝不霸占日常首选",
    mem3Title: "自定义快捷短语与日期时间宏",
    mem3Sub: "简码直出邮箱地址，内置 rq / sj / xq 动态日期时间，兼容系统文本替换与 Rime custom_phrase.txt",
    mem4Title: "下拉多维筛字与长按忘词",
    mem4Sub: "下拉候选栏即可按拼音、部首或笔画筛选生僻字；长按任意个人词条一键删除",
    sovTitle: "数据主权与 Rime 双向迁移",
    sovSub: "纯离线导出带走一切积累 · 零厂商锁定",
    sov1Title: "导出完整迁移包（.lokeybackup）",
    sov1Sub: "打包个人 SQLite 词库与 26 键触控热区校准数据，无需 iCloud 即可无损换机恢复",
    sov2Title: "导出标准 Rime 词表（.userdb.txt）",
    sov2Sub: "个人词汇可随时导出为开放纯文本格式，与桌面 Rime 体系互通不锁死",
    sov3Title: "独立导出触控热区校准状态（.json）",
    sov3Sub: "单独导出或检视个人 26 键触控热区校准数据",
    sov4Title: "纯离线导入个人 Rime 词表",
    sov4Sub: "支持 .dict.yaml / .userdb.txt / .txt，自动去重合并并防止低频导入词霸占日常首选",
    prcKicker: "透明定价边界",
    prcTitle: "日常主力打字永久免费，进阶工具一次买断",
    prcSub: "拒绝订阅制、拒绝账号体系、拒绝任何形式的广告。26 键全拼与常用词组滑行、九宫格 9 键、双拼、内置大词库、盲打纠错、简繁切换及自动记词对所有人永久免费；仅外置词库槽位、个人盲打与滑行热区校准及迁移备份采用 ¥28 一次性买断。",
    freeTitle: "核心体验 · 永久免费",
    freeChip: "零广告 · 零账号 · 开箱主力可用",
    freeSub: "不设任何“试打字数限制”或弹出广告，装好即可完整作为日常主力中文键盘：",
    freeLi1: "26 键全拼（含常用词组一笔滑行）、原生双行九宫格 9 键及小鹤 / 自然码 / 微软 / 搜狗双拼",
    freeLi2: "内置 50.6 万+ 纯净词库、双向神经整句、盲打纠错与拼音/部首/笔画筛字",
    freeLi3: "OpenCC 简体 / 台灣正體 / 香港標準词级实时切换与自定义模糊音",
    freeLi4: "日常自动记词、自定义快捷短语（兼容系统文本替换与 Rime 短语）及长按忘词",
    freeLi5: "左右单手模式、展开屏对称分拆、空格左侧快捷标点、无级震动与物理零联网",
    proTitle: "Lokey Pro 永久解锁",
    proSub: "纯本地效率进阶 · 买断制独立软件",
    proPriceBadge: "¥28 买断",
    proP1: "¥28 / $3.99 一次买断",
    proP2: "支持家人共享",
    proP3: "零订阅 · 零账号",
    pro1Title: "外部 .lokeypack 词库扩展引擎",
    pro1Sub: "解锁只读零拷贝 mmap 外置词库槽位，本地校验热挂载白霜包或自定义领域包",
    pro2Title: "26 键个人盲打与滑行热区自适应",
    pro2Sub: "随日常打字与滑行贴合落点偏移及易混音习惯，开启「十句校准」并点亮双热区实测云图",
    pro3Title: "Rime 个人词库导入、短语双向同步与备份",
    pro3Sub: "导入 Rime 个人词表、鼠须管 custom_phrase.txt 本地安全书签双向同步，及 .lokeybackup 完整换机备份",
    proFoot: "由 Apple App Store（StoreKit 2）在设备本地校验买断凭证，不接入任何第三方支付或统计 SDK；键盘扩展进程不链接 StoreKit，始终保持 0 网络框架。",
    faqKicker: "常见问题",
    faqTitle: "关于权限边界、性能与词库的常见疑问",
    fq1Q: "1. 不开启「允许完全访问」能用哪些功能？开启后会偷偷联网吗？",
    fq1A: "关闭「允许完全访问」时，默认的 26 键点按与一笔滑行、内置纯净大词库、盲打纠错与 Emoji 联想已完整离线可用。如需切换九宫格 9 键、小鹤/自然码/微软/搜狗双拼、单手/分拆布局、OpenCC 繁体输出与模糊音，或启用个人词库、外部 .lokeypack 热挂载与 CoreHaptics 震动，需开启该权限以允许本机 App Group 共享容器跨进程读取——宿主与键盘扩展的二进制中均不含任何网络框架或 Socket 符号，开启后依然物理上不具备联网能力。",
    fq2Q: "2. 目前支持哪些屏幕尺寸与输入方案？切过来需要学新手势吗？",
    fq2A: "支持常规 iPhone 四档尺寸、横屏及折叠展开屏内外双屏自适应（含展开大屏左右对称分拆 26 键）；内置 26 键全拼（含常用词组一笔滑行）、原生双行顶栏九宫格 9 键（支持多音节连续选拼音）、小鹤双拼、自然码双拼、微软双拼与搜狗双拼。手势与光学布局沿用 iOS 原生肌肉记忆（长按空格移光标、左滑 ⌫ 清空重输、下拉候选栏筛字、数字时间自动半角），几乎零适应成本。",
    fq3Q: "3. 完全不联网怎么做到一笔滑行、长句识别与大词库不闪退？",
    fq3A: "词典索引与轻量化端侧神经模型（含约 5.1 MB 端侧滑行模型）均通过只读零拷贝 mmap 方式直接挂载，不将大词库拷入运行内存，稳居 iOS 键盘扩展严苛内存上限之内；点按纠错、常用词组滑行解码与双向整句重排全部在本机毫秒级完成，无后台网络唤醒耗电。",
    fq4Q: "4. 如何导入 55.4 万词白霜扩展包或我自己的 Rime 词库？",
    fq4A: "最便捷的方式是安装官方 iOS 快捷指令「更新Lokey词库」，一键经由 packs.lokeyink.com 加速源下载含万象离线语法增强的最新白霜词库包、本机完成 SHA-256 校验后自动唤起 Lokey 导入；也可通过浏览器本地「词库合包工坊（Pack Studio）」免命令行并入搜狗 .scel / 百度 .bdict / Rime .dict.yaml 专业词表，或从 packs.lokeyink.com / Kianuni/lokey-frost-pack Releases 下载 rime-frost.lokeypack，存至「文件」App 或隔空投送后「用 Lokey 打开」。Rime .dict.yaml / .userdb.txt 也可纯离线导入，鼠须管 custom_phrase.txt 支持本地安全书签双向同步。",
    fq5Q: "5. 怎么自己独立验证 Lokey 真的没有任何联网代码？",
    fq5A: "Kianuni/Lokey-Audit 公开了正式版沙盒权限声明（Entitlements）、Apple 隐私清单、自动化审计脚本与实测报告。你可以在 Mac 终端运行 ./scripts/audit_zero_network.sh --manifests-only 校验配置隔离，或对任意已提取的 .ipa / Lokey.app 运行 ./scripts/audit_zero_network.sh 及 otool -L、nm -u、codesign 亲自核验 0 网络框架与 0 Socket 符号。",
    lovoxKicker: "Kianuni 纯端侧姊妹应用",
    lovoxTitle: "打字用 Lokey，开口用 Lovox",
    lovoxSub: "为了守住 Lokey 二进制物理零联网与零麦克风权限的纯粹边界，我们将纯端侧离线语音输入与智能文字整理做成了独立 iPhone 应用 Lovox。搭载专为口述重新训练的 686 MB 0.6B 端侧小模型（复杂口述准确率 96.8%，实测越级超越通用大模型），绑定操作按钮或轻敲背面即可在任意应用内免跳转速记，全程零云端上传。",
    lovoxCardTitle: "Lovox · iPhone 纯端侧离线语音输入与智能文字整理",
    lovoxCardDesc: "686 MB 专精端侧模型 · 操作按钮与轻敲背面联动灵动岛免跳转速记 · 听歌自动暂停续播 · 专属词汇与纠错记忆",
    lovoxCtaWeb: "访问 Lovox 官网 ↗",
    lovoxCtaStore: "App Store 免费下载 ↗",
    footerBy: "由",
    footerPrivacy: "隐私政策 / Privacy",
    footerEco: "Kianuni 苹果生态工具矩阵：",
    toastCopied: "已复制到剪贴板"
  },
  en: {
    docTitle: "Lokey — Native Feel, Physically Zero-Network iOS Chinese Keyboard",
    docDesc: "Lokey matches native iOS keyboard ergonomics 1:1 with zero networking code—supporting 26-key Full Pinyin (with single-stroke word & phrase swipe), native 2-row 9-key T9 (chained syllable locking), Xiaohe/Ziranma/Microsoft/Sogou Shuangpin, and zero-copy 554k lexicon packs.",
    themeLight: "Light",
    themeDark: "Dark",
    navLovox: "Lovox Voice ↗",
    navPack: "Frost Pack",
    heroKicker: "Physically Zero-Network · Binary Symbols & Entitlements Auditable",
    heroTitle: "Familiar from Keystroke One.<br />Physically Zero-Network on iOS.",
    heroSub: "Matches native iOS keycap proportions and typing instincts 1:1 across 26-key Full Pinyin, native 2-row 9-key T9 (chained syllable locking), and Xiaohe/Ziranma/Microsoft/Sogou Shuangpin—zero re-learning required. Zero-latency tap feel pairs with single-stroke phrase swipe and 554k vocabulary packs that stay fluid without crashes. Zero networking frameworks or sockets in binary.",
    ctaAppStore: "Download on the App Store ↗",
    ctaAudit: "Zero-Network Audit Repo",
    ctaPack: "554k Rime-Frost Pack",
    heroMeta: "Available on the App Store Worldwide (incl. China Mainland) · iOS 17+ & iOS 26 · Free Forever Core",
    cardScheme: "26-Key / 9-Key / Shuangpin",
    cardEngineSub: "Inkstone · On-Device Bidirectional Sentence Engine",
    cardStatusText: "26-Key Tap & Swipe Ready Offline Without Full Access",
    cardOfflineTag: "Offline Only",
    hm1Label: "Native Feel",
    hm1Sub: "Zero learning curve",
    hm2Label: "Neural Swipe",
    hm2Val: "Phrase",
    hm2Sub: "Zero tap lag",
    hm3Label: "Vocabulary",
    hm3Val: "554k",
    hm3Sub: "Fluid & crash-free",
    cardAction: "Explore Interactive Lab & Audit Verification Below",
    feelKicker: "Feel & Ergonomics",
    feelTitle: "Respects Your Muscle Memory, Refines Every Detail",
    feelSub: "Most third-party keyboards feel slightly off due to shifted key spacing, laggy popups, or unfamiliar gestures. Lokey preserves stock iOS optical layout and instincts while adding stepless haptics and instant responsiveness.",
    gTitle: "Quick Gestures",
    gChip: "Native Touch",
    keySpace: "Space",
    g1Title: "Cursor Scrub & Quick Layout",
    g1Desc: "Hold Space to move cursor; hold Emoji key for one-handed or split layout",
    g2Title: "Swipe Left to Clear",
    g2Desc: "Sweep left on ⌫ to clear the pending sentence cleanly without deleting committed text",
    g3Pill: "Pinyin · Radical · Stroke",
    g3Title: "Pull-Down Filter & Quick Forget",
    g3Desc: "Pull down candidate bar to filter by Pinyin, Radical, or Stroke; hold user words to forget",
    g4Title: "Flick Digits & EN Lock",
    g4Desc: "Optional Q–P flick-up digits · Long-press 123 to lock pure English mode",
    rTitle: "Native iOS 26 Spec Alignment",
    r1Title: "1:1 Liquid Glass & Full-Scheme Layouts",
    r1Sub: "Transparent root view exposes stock Liquid Glass across 26-key, permanent 2-row 9-key T9 (chained syllable locking), Xiaohe/Ziranma/Microsoft/Sogou Shuangpin, and foldable split layouts—zero height jump while typing.",
    r2Title: "Single-Pulse CoreHaptics & Clicks",
    r2Sub: "0%–100% crisp single-pulse haptic slider (no high-intensity tail) paired with 3 native system click levels and 4 candidate font sizes (including Huge).",
    r3Title: "Zero-Latency Tap & Phrase Swipe",
    r3Sub: "Instant keycap response keeps rapid two-thumb typing crisp, while 26-key Full Pinyin supports single-stroke word & phrase swiping with 120Hz ink trails.",
    r4Title: "Smart Punctuation, Auto-Pair & Emoji",
    r4Sub: "Contextual smart punctuation ('？', '！', '，', '。'), half-width URLs/times (12:00, 3.14, localhost:8080), auto-closing paired brackets, plus 4×8 Emoji grid and 400+ inline triggers.",
    labKicker: "Inkstone Interactive Lab",
    labTitle: "On-Device Inkstone Engine: Effortless Tap & Swipe Without the Cloud",
    labSub: "Whether fast two-thumb blind typing or one-handed continuous swiping, every stroke resolves locally in milliseconds. Tap any key on the heatmap or switch live input scenarios.",
    hmTitle: "26-Key Blind-Type Heatmap",
    hmTitleSwipe: "26-Key Swipe-Turn Heatmap",
    hmSub: "Sample Preview · Adapts to two-thumb landings (±20%)",
    hmSubSwipe: "Sample Preview · Adapts to swipe cornering offsets (±22%)",
    hmModeTap: "Tap",
    hmModeSwipe: "Swipe",
    hmLegAnchor: "Calibrated key centroid",
    hmLegAnchorSwipe: "Inflection shift vector",
    hmLegWash: "Ink intensity shows tap frequency",
    hmLegCount: "26/26 Keys",
    inkTitle: "Inkstone Offline Decoder",
    inkSub: "Typo Recovery · Phrase Swipe · 9-Key T9 · OpenCC",
    tabTypo: "Typo Recovery",
    tabDisambig: "Sentence Rerank",
    tabMixed: "CN + EN Input",
    tabHabit: "Neural Swipe",
    scrKicker: "App Interface",
    scrTitle: "Porcelain & Obsidian: Quiet, Focused Native Craft",
    scrSub: "No splash ads, red badges, or theme stores. Calm porcelain in daylight, pure OLED black at night—every screen surfaces only purposeful controls.",
    scr1Title: "1:1 Liquid Glass & Phrase Swipe",
    scr1Desc: "Transparent root view exposes stock glass geometry with 120Hz sumi-ink swipe trails.",
    scr2Title: "Obsidian Dark & Dual Heatmaps",
    scr2Desc: "Pure OLED dark appearance visualizing both 26-key tap centroids and swipe inflection drift.",
    scr3Title: "6 Input Schemes & Stepless Haptics",
    scr3Desc: "Instant 26-key, 9-key T9 & 4 Shuangpin switching paired with a 0%–100% CoreHaptics slider.",
    scr4Title: "Zero-Copy 554k Frost Pack",
    scr4Desc: "Read-only mmap .lokeypack mounting with local SHA-256 verification and instant built-in fallback.",
    auditKicker: "Verifiable Zero-Network",
    auditTitle: "Backed by Mach-O Binary Proof, Not Just a Privacy Policy",
    auditSub: "A keyboard sees every private thought you type. Lokey-Audit publishes official sandbox entitlements, Apple Privacy Manifests, and automated Mach-O verification scripts so anyone can verify zero networking symbols directly.",
    shTitle: "100% Physically Zero-Network",
    shSub: "No networking modules, network API calls, or data uploads",
    shZ1: "Network Frameworks",
    shZ2: "Socket / HTTP Symbols",
    shZ3: "Censored Word Lists",
    shP1Title: "Allow Full Access OFF (Default Ready)",
    shP1Badge: "Core Works",
    shP1Desc: "26-key tap & swipe, built-in lexicon, blind-typing correction & Emoji work 100% offline",
    shP2Title: "Allow Full Access ON (Strictly Local)",
    shP2Badge: "On-Device Only",
    shP2Desc: "Used solely for local App Group sync (9-key T9, Shuangpin, OpenCC, fuzzy Pinyin & feel switches), personal phrases, .lokeypack mounting & haptics; secure text fields stay isolated",
    shBtn: "Inspect Binary Audit Report & Manifests on Lokey-Audit",
    copyBtn: "Copy Commands",
    termComment1: "# 1. Sandbox Entitlements, Info.plist & Privacy Manifest check",
    termComment2: "# 2. Mach-O executable otool -L / nm -u / codesign symbol audit",
    termFootNote: "Full Apple Privacy Manifest declarations",
    packKicker: "Lexicon Ecosystem",
    packTitle: "506k Built-In Vocabulary, Expandable to 554k via Zero-Copy mmap",
    packSub: "Read-only memory mapping addresses an 83.79 MB grammar-enhanced static dictionary directly by byte offset without heap copies—staying comfortably within iOS keyboard extension RAM limits, with a local browser Pack Studio for no-CLI custom merges.",
    packCardHead: "Kianuni/lokey-frost-pack · Rime-Frost + Grammar Pack (v0.9.11)",
    packMmapTag: "Zero-Copy mmap",
    pkStat1: "Chinese Entries",
    pkStat2: "Grammar Edges",
    pkStat3: "Single-File Size",
    pkRowShortcutTitle: "One-Tap iOS Shortcut (Update Lokey Pack)",
    pkRowShortcutSub: "Fetches the latest grammar-enhanced Rime-Frost pack via packs.lokeyink.com, verifies SHA-256 locally, and opens Lokey to import",
    pkRowStudioTitle: "Browser Pack Studio (Local Web Worker · Zero Upload)",
    pkRowStudioSub: "Merge Sogou .scel, Baidu .bdict, QQ .qcel, or Rime .dict.yaml into a custom .lokeypack locally in your browser without CLI",
    pkRowMirrorTitle: "Official Fast Edge Mirror (packs.lokeyink.com)",
    pkRowMirrorSub: "Automatically synced byte-for-byte (SHA-256 verified) with GitHub Releases, supporting fast direct & Range downloads",
    pkRow1Title: "Download from GitHub Releases Origin",
    pkRow1Sub: "Fetch precompiled v0.9.11 .lokeypack & .sha256 from Releases with embedded offline grammar, idiom Jianpin/continuations & reranking weights",
    pkRow2Title: "Zero-Dependency Python 3 Compiler & Rime Import",
    pkRow2Sub: "Merge custom Rime .dict.yaml via --extra-dict or import .userdb.txt directly inside Lokey",
    shaRowTitle: "SHA-256 (rime-frost.lokeypack · 87,857,328 B)",
    copySha: "Copy",
    schTitle: "Input Schemes & Word-Level OpenCC",
    schSub: "Full / 9-Key T9 / Xiaohe / Ziranma / Microsoft / Sogou · Unified Memory",
    schTabQP: "26-Key",
    schTabT9: "9-Key T9",
    schTabXH: "Xiaohe",
    schTabZRM: "Ziranma",
    schTabMS: "Microsoft",
    schTabSG: "Sogou",
    ccTabSC: "Simplified",
    ccTabTW: "TW (s2twp)",
    ccTabHK: "HK (s2hk)",
    swTitle: "Tactile Details & Typing Boosts",
    swSub: "Fine-tune independently · Defaults stay pure to stock iOS",
    swChip: "App Group Sync",
    sw1Title: "Top-Row Flick Up for Digits (Q–P → 1–0)",
    sw1Sub: "Keep OFF for instant keystroke commit, or turn ON to flick digits directly from QWERTY top row",
    sw2Title: "Space-Left Quick Punctuation (Off / , / .)",
    sw2Sub: "One-thumb comma or period with automatic full-width / half-width CN-EN context switching",
    sw2Tag: "Off / , / .",
    sw5Title: "One-Handed, Foldable Split & Shuangpin Hints",
    sw5Sub: "Left/right one-handed mode and symmetric unfolded split 26-key layout, plus optional Shuangpin final hints",
    sw5Tag: "1-Hand / Split",
    sw3Title: "Double-Space Period, Auto-Pair & Emoji",
    sw3Sub: "Double-space period shortcut, optional paired-bracket auto-close, and 400+ inline Emoji triggers",
    sw4Title: "Custom Fuzzy Pinyin Equivalences",
    sw4Sub: "Independently toggle zh/z, ch/c, sh/s, an/ang, en/eng, in/ing, n/l, and f/h equivalences",
    sw4Tag: "Per-Rule",
    pipTitle: "On-Device Neural Swipe & Core Capability Specs",
    pipSub: "Every tap, swipe, and sentence rerank executes locally in milliseconds",
    pipChip: "100% On-Device",
    pip1Title: "Zero-Latency Tap",
    pip1Desc: "Instant keydown response keeps rapid two-thumb typing crisp",
    pip2Title: "Phrase Swipe",
    pip2Desc: "~5.1 MB on-device neural swipe engine for common words & phrases",
    pip3Title: "Full Scheme Parity",
    pip3Desc: "26-key Full Pinyin, 9-key T9, Xiaohe/Ziranma/Microsoft/Sogou Shuangpin & split layout",
    pip4Title: "Adaptive Feel",
    pip4Desc: "Adapts to personal landing offsets & confusions with zero raw stroke logs",
    pip5Title: "Secure-Field Guard",
    pip5Desc: "Automatically pauses all learning and logs in password fields",
    pipB1Title: "~5.1 MB Neural Swipe Model",
    pipB1Desc: "Compact on-device swipe model bundled out of the box—zero cloud downloads",
    pipB2Title: "554k Words Without Crashes",
    pipB2Desc: "Read-only zero-copy mmap keeps large dictionaries off the heap for rock-solid stability",
    pipB3Title: "Physically Air-Gapped",
    pipB3Desc: "0 network frameworks & 0 socket symbols verified across Mach-O binaries & entitlements",
    cmpKicker: "Side-by-Side",
    cmpTitle: "Native Feel Without the Walled Lexicon—Rich Vocabulary Without the Cloud",
    cmpSub: "Stock iOS is private yet closed; traditional third-party keyboards are rich yet cloud-heavy. Lokey brings both strengths into one offline keyboard.",
    cmpScrollHint: "Swipe horizontally to compare all three columns",
    cmpColDim: "Dimension",
    cmpColStock: "Stock iOS Keyboard",
    cmpColCloud: "Cloud Third-Party",
    cmpR1K: "Zero-Network & Auditability",
    cmpR1L: "0 network frameworks / 0 sockets · Binary & manifest auditable",
    cmpR1S: "Closed system binary",
    cmpR1C: "Cloud lookups & telemetry common",
    cmpR2K: "Allow Full Access OFF",
    cmpR2L: "26-key tap & swipe, built-in lexicon & typo recovery work 100% offline",
    cmpR2S: "Built into OS",
    cmpR2C: "Features degrade or stop syncing",
    cmpR3K: "iOS 26 Native Ergonomics",
    cmpR3L: "1:1 Liquid Glass geometry, zero learning curve",
    cmpR3S: "Native baseline",
    cmpR3C: "Altered keycap ratios & animations",
    cmpR4K: "Typo Recovery & Swipe",
    cmpR4L: "Personal dual heatmaps + offline phrase swipe",
    cmpR4S: "Opaque correction · no calibration map",
    cmpR4C: "Often relies on cloud correction",
    cmpR5K: "Lexicon & Data Portability",
    cmpR5L: "Zero-copy mmap .lokeypack + Rime two-way import/export",
    cmpR5S: "Closed dictionary · no imports",
    cmpR5C: "Proprietary cloud account formats",
    cmpR6K: "Monetization & Ad Hygiene",
    cmpR6L: "Zero ads · Zero subscriptions · Core typing free forever",
    cmpR6S: "Included with OS",
    cmpR6C: "Theme ads or recurring VIP plans",
    memTitle: "Local Memory & Custom Shortcuts",
    memSub: "Remembers phrases you want · expands snippets instantly",
    mem1Title: "Auto-Learns Step-Picked Phrases",
    mem1Sub: "Stores custom names, jargon, and frequent phrases locally in App Group SQLite while filtering multi-word noise",
    mem2Title: "21-Day Half-Life & Skip Demotion",
    mem2Sub: "Recency decays over a 21-day half-life and repeatedly skipped items yield rank automatically",
    mem3Title: "Custom Phrase Shortcuts & Date Macros",
    mem3Sub: "Expand email/address codes, built-in rq / sj / xq date-time macros, iOS Text Replacements & Rime custom_phrase.txt",
    mem4Title: "Pull-Down Filter & Quick Forget",
    mem4Sub: "Pull down candidate bar to filter by Pinyin, Radical, or Stroke count; long-press any personal entry to forget",
    sovTitle: "Data Sovereignty & Two-Way Rime",
    sovSub: "Export everything cleanly offline · zero lock-in",
    sov1Title: "Full Migration Archive (.lokeybackup)",
    sov1Sub: "Bundles personal SQLite lexicon and 26-key touch calibration data for lossless offline device transfers",
    sov2Title: "Standard Rime Export (.userdb.txt)",
    sov2Sub: "Take your entire personal vocabulary with you anytime in standard open Rime text format",
    sov3Title: "Standalone Heatmap Export (.json)",
    sov3Sub: "Inspect or archive your personal 26-key touch calibration data independently",
    sov4Title: "Offline Rime Lexicon Import",
    sov4Sub: "Imports .dict.yaml / .userdb.txt / .txt with automatic deduplication and safe daily-word weighting",
    prcKicker: "Transparent Pricing",
    prcTitle: "Daily-Driver Typing Free Forever. Power Tools Paid Once.",
    prcSub: "No subscriptions, no accounts, and zero ads. 26-key Full Pinyin (with phrase swipe), 9-key T9, Shuangpin, the 506k lexicon, typo recovery, OpenCC, and auto-learned phrases stay free forever; external pack slots, personal tap & swipe heatmap calibration, and backup tools are a $3.99 one-time unlock.",
    freeTitle: "Core Experience · Free Forever",
    freeChip: "0 Ads · 0 Accounts · Daily-Driver Ready",
    freeSub: "No trial character caps or nag dialogs—ready as your primary iOS keyboard out of the box:",
    freeLi1: "26-key Full Pinyin (with phrase swipe), 2-row 9-key T9 & Xiaohe / Ziranma / Microsoft / Sogou Shuangpin",
    freeLi2: "Built-in 506k+ lexicon, bidirectional neural decoding, typo recovery & Radical/Stroke filter",
    freeLi3: "Live OpenCC Simplified / TW / HK word-level conversion & custom fuzzy Pinyin rules",
    freeLi4: "Auto-learned phrases, custom shortcuts (iOS Text Replacement & Rime sync) & hold-to-forget",
    freeLi5: "One-handed & foldable split layouts, quick punctuation, stepless haptics & 0-network",
    proTitle: "Lokey Pro Lifetime Unlock",
    proSub: "Local power tools · One-time indie purchase",
    proPriceBadge: "$3.99 Lifetime",
    proP1: "$3.99 / ¥28 One-Time",
    proP2: "Family Sharing",
    proP3: "No Subscription",
    pro1Title: "External .lokeypack Lexicon Engine",
    pro1Sub: "Unlocks read-only zero-copy mmap external slots to hot-mount Rime-Frost or custom packs",
    pro2Title: "26-Key Adaptive Tap & Swipe Calibration",
    pro2Sub: "Adapts per-key tap & swipe zones plus syllable preferences, with 10-phrase calibration & live dual heatmaps",
    pro3Title: "Rime Import, Bidirectional Shortcuts & Backups",
    pro3Sub: "Import Rime lexicons, sync Squirrel custom_phrase.txt locally via security-scoped bookmarks, and export/restore .lokeybackup",
    proFoot: "Validated locally via Apple App Store (StoreKit 2) with zero third-party payment or analytics SDKs. The keyboard extension itself never links StoreKit and stays 0-network.",
    faqKicker: "FAQ",
    faqTitle: "Common Questions on Permissions, Memory & Lexicons",
    fq1Q: "1. What works with Allow Full Access OFF, and can it go online if turned ON?",
    fq1A: "With Allow Full Access OFF, default 26-key tap & swipe decoding, the built-in lexicon, blind-typing correction, and Emoji lookup work 100% offline. Switching to 9-key T9, Xiaohe/Ziranma/Microsoft/Sogou Shuangpin, one-handed/split layouts, OpenCC Traditional output, fuzzy Pinyin, personal phrases, .lokeypack mounting, or CoreHaptics requires turning Allow Full Access ON so iOS permits local App Group sync—both host app and keyboard binaries contain zero networking frameworks or sockets, so it still cannot access the internet.",
    fq2Q: "2. Which screen sizes and input schemes are supported? Is there a learning curve?",
    fq2A: "Supports all standard iPhone tiers, Landscape, and Dual-Screen foldable layouts (including symmetric unfolded split 26-key) across 26-key Full Pinyin (with phrase swipe), native 2-row 9-key T9 (chained multi-syllable selection), Xiaohe, Ziranma, Microsoft, and Sogou Shuangpin. Gestures follow stock iOS instincts (Space cursor scrubbing, swipe-left ⌫ clear, pull-down candidate filtering, smart half-width URLs/times).",
    fq3Q: "3. How do offline neural swipe and 554k lexicons avoid high RAM or battery drain?",
    fq3A: "All lexicons and compact on-device models (including the ~5.1 MB neural swipe model) mount read-only via zero-copy mmap without copying large dictionaries onto the heap—staying comfortably within strict iOS keyboard extension memory limits while executing purely on local CPU with zero background network wakeups.",
    fq4Q: "4. How do I load the 554k Rime-Frost pack or my own Rime dictionary?",
    fq4A: "The fastest way is the official iOS Shortcut (Update Lokey Pack), which downloads the latest grammar-enhanced Rime-Frost pack from packs.lokeyink.com, verifies SHA-256 locally, and hands it straight to Lokey. You can also merge Sogou .scel, Baidu .bdict, QQ .qcel, or Rime .dict.yaml locally in Browser Pack Studio (studio.lokeyink.com), download from packs.lokeyink.com / GitHub Releases, or compile offline via Python 3. Standard Rime .dict.yaml / .userdb.txt files can also be imported offline, and Squirrel custom_phrase.txt supports local bidirectional bookmark sync.",
    fq5Q: "5. How can I verify zero networking code myself?",
    fq5A: "Kianuni/Lokey-Audit publishes official sandbox entitlements, Apple Privacy Manifests, automated verification scripts, and Mach-O audit reports. Clone the repo and run ./scripts/audit_zero_network.sh --manifests-only, or point ./scripts/audit_zero_network.sh, otool -L, nm -u, and codesign at any extracted .ipa or Lokey.app bundle.",
    lovoxKicker: "Kianuni On-Device Companion",
    lovoxTitle: "Type with Lokey. Speak with Lovox.",
    lovoxSub: "To preserve Lokey's physically zero-network binary and zero microphone permissions, we built standalone on-device voice dictation as an independent iPhone app: Lovox. Powered by a retrained 686 MB 0.6B local model (96.8% complex dictation accuracy, outperforming larger general models), with Action Button and Back Tap zero-jump dictation and zero cloud uploads.",
    lovoxCardTitle: "Lovox · On-Device Offline Voice Dictation & Clean Text for iPhone",
    lovoxCardDesc: "686 MB dedicated local model · Action Button & Back Tap Dynamic Island dictation · Auto music pause/resume · Custom terms & memory",
    lovoxCtaWeb: "Visit Lovox Website ↗",
    lovoxCtaStore: "Free on App Store ↗",
    footerBy: "Crafted by",
    footerPrivacy: "Privacy Policy",
    footerEco: "Kianuni Apple Ecosystem:",
    toastCopied: "Copied to clipboard"
  }
};

let currentLang = "zh";
let currentCase = "typo";
let currentHmMode = "tap";
let currentScheme = "quanpin";
let currentOpencc = "sc";
let selectedKey = "n";
let activeLabCandIdx = 0;
let userThemeOverride = null; // null follows system

function isEffectiveDark() {
  if (userThemeOverride === "dark") return true;
  if (userThemeOverride === "light") return false;
  return Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
}

function renderThemeUI() {
  const dark = isEffectiveDark();
  if (userThemeOverride) {
    document.documentElement.setAttribute("data-theme", userThemeOverride);
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  document.getElementById("themeLightBtn").classList.toggle("active", !dark);
  document.getElementById("themeDarkBtn").classList.toggle("active", dark);

  const hmCap = document.getElementById("hmSelectedKeycap");
  if (hmCap) {
    hmCap.classList.toggle("keycap-charcoal", dark);
    hmCap.classList.toggle("keycap-ivory", !dark);
  }
  renderHeatmap();
  renderLab();
  renderSchemeLab();
}

function renderHeatmapHeader() {
  const dict = I18N[currentLang];
  const isSwipe = currentHmMode === "swipe";
  const titleEl = document.getElementById("hmCardTitle");
  const subEl = document.getElementById("hmCardSub");
  const anchorEl = document.getElementById("hmLegAnchor");
  if (titleEl) titleEl.textContent = isSwipe ? dict.hmTitleSwipe : dict.hmTitle;
  if (subEl) subEl.textContent = isSwipe ? dict.hmSubSwipe : dict.hmSub;
  if (anchorEl) anchorEl.textContent = isSwipe ? dict.hmLegAnchorSwipe : dict.hmLegAnchor;
}

function renderHeatmapVectors() {
  const svg = document.getElementById("heatmapVectorSvg");
  const deck = document.getElementById("heatmapDeck");
  if (!svg || !deck) return;
  svg.innerHTML = "";
  if (currentHmMode !== "swipe") return;

  const rect = deck.getBoundingClientRect();
  if (rect.width < 20 || rect.height < 20) return;
  svg.setAttribute("viewBox", `0 0 ${rect.width.toFixed(1)} ${rect.height.toFixed(1)}`);

  const dark = isEffectiveDark();
  const strokeColor = dark ? "rgba(255, 255, 255, 0.34)" : "rgba(0, 0, 0, 0.26)";

  Object.keys(SWIPE_HEATMAP_SAMPLES).forEach((ch) => {
    const btn = deck.querySelector(`.heat-key[data-key="${ch}"]`);
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const cx = r.left - rect.left + r.width / 2;
    const cy = r.top - rect.top + (r.height - 1.5) / 2;
    const [, dx, dy] = SWIPE_HEATMAP_SAMPLES[ch];
    const offX = dx * 40 * 1.9;
    const offY = dy * 40 * 1.9;
    if (Math.hypot(offX, offY) < 2.0) return;

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", cx.toFixed(1));
    line.setAttribute("y1", cy.toFixed(1));
    line.setAttribute("x2", (cx + offX).toFixed(1));
    line.setAttribute("y2", (cy + offY).toFixed(1));
    line.setAttribute("stroke", strokeColor);
    line.setAttribute("stroke-width", "1.1");
    line.setAttribute("stroke-linecap", "round");
    svg.appendChild(line);
  });
}

function renderHeatmap() {
  const deck = document.getElementById("heatmapDeck");
  if (!deck) return;
  const dark = isEffectiveDark();
  const isSwipe = currentHmMode === "swipe";
  const table = isSwipe ? SWIPE_HEATMAP_SAMPLES : HEATMAP_SAMPLES;
  const denom = isSwipe ? 28 : 48;
  deck.innerHTML = "";

  HEATMAP_ROWS.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "heatmap-row";
    row.forEach((ch) => {
      const [samples, dx, dy] = table[ch];
      const intensity = Math.min(1, samples / denom);
      const offX = (dx * 40 * 1.9).toFixed(1);
      const offY = (dy * 40 * 1.9).toFixed(1);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "heat-key" + (selectedKey === ch ? " selected" : "");
      btn.setAttribute("data-key", ch);
      btn.setAttribute("aria-label", `Key ${ch.toUpperCase()}`);

      const washColor = dark
        ? `radial-gradient(circle, rgba(255,255,255,${(0.11 + 0.24 * intensity).toFixed(2)}) 0%, rgba(255,255,255,0) 72%)`
        : `radial-gradient(circle, rgba(24,26,34,${(0.11 + 0.28 * intensity).toFixed(2)}) 0%, rgba(24,26,34,${(0.04 + 0.11 * intensity).toFixed(2)}) 45%, rgba(24,26,34,0) 74%)`;

      btn.innerHTML = `
        <span class="heat-key-face">
          <span class="heat-wash" style="background:${washColor}; transform:translate(${offX}px, ${offY}px);"></span>
          <span class="heat-origin-ring"></span>
          <span class="heat-centroid-dot" style="transform:translate(${offX}px, ${offY}px);"></span>
          <span class="heat-letter">${ch.toUpperCase()}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        selectedKey = ch;
        renderHeatmap();
      });
      rowEl.appendChild(btn);
    });
    deck.appendChild(rowEl);
  });

  renderHeatmapHeader();
  renderHeatmapTelemetry();
  requestAnimationFrame(renderHeatmapVectors);
}

function renderHeatmapTelemetry() {
  const isSwipe = currentHmMode === "swipe";
  const table = isSwipe ? SWIPE_HEATMAP_SAMPLES : HEATMAP_SAMPLES;
  const [samples, dx, dy] = table[selectedKey] || table.n;
  const dxStr = (dx >= 0 ? "+" : "") + (dx * 100).toFixed(1) + "%";
  const dyStr = (dy >= 0 ? "+" : "") + (dy * 100).toFixed(1) + "%";

  document.getElementById("hmSelectedKeycap").textContent = selectedKey.toUpperCase();
  if (currentLang === "zh") {
    document.getElementById("hmTelemetryTitle").textContent = isSwipe
      ? `示意 ${samples} 次转折 · 键心微调 (${dxStr}, ${dyStr})`
      : `示意 ${samples} 次 · 键心微调 (${dxStr}, ${dyStr})`;
    document.getElementById("hmTelemetrySub").textContent = isSwipe
      ? "已贴合邻键与前后鼻音习惯 · 不留原始轨迹"
      : "已贴合双拇指按压习惯 · 仅存本机";
  } else {
    document.getElementById("hmTelemetryTitle").textContent = isSwipe
      ? `Preview ${samples} turns · Center Shift (${dxStr}, ${dyStr})`
      : `Preview ${samples} taps · Center Shift (${dxStr}, ${dyStr})`;
    document.getElementById("hmTelemetrySub").textContent = isSwipe
      ? "Adapted to cornering turns & nasal habits · Zero stroke logs"
      : "Adapted to two-thumb typing habits · Stored on-device";
  }
}

function renderLabSwipeRibbon() {
  const wrap = document.getElementById("labSwipePreview");
  const svg = document.getElementById("labSwipeSvg");
  if (!wrap || !svg) return;
  if (currentCase !== "habit") {
    wrap.hidden = true;
    return;
  }
  wrap.hidden = false;
  svg.innerHTML = "";

  const dark = isEffectiveDark();
  const baseRgb = dark ? "255, 255, 255" : "24, 26, 34";
  const nodes = [
    { label: "J", x: 32, y: 24 },
    { label: "I", x: 84, y: 12 },
    { label: "N", x: 136, y: 31 },
    { label: "T", x: 184, y: 13 },
    { label: "I", x: 232, y: 12 },
    { label: "A", x: 280, y: 27 },
    { label: "N", x: 328, y: 30 }
  ];

  // Smooth Catmull-Rom to Cubic Bezier through nodes
  let d = `M ${nodes[0].x} ${nodes[0].y}`;
  const tension = 0.28;
  for (let i = 0; i < nodes.length - 1; i++) {
    const p0 = nodes[Math.max(0, i - 1)];
    const p1 = nodes[i];
    const p2 = nodes[i + 1];
    const p3 = nodes[Math.min(nodes.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = p1.y + (p2.y - p0.y) * tension;
    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = p2.y - (p3.y - p1.y) * tension;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x} ${p2.y}`;
  }

  const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
  probe.setAttribute("d", d);
  svg.appendChild(probe);
  const totalLen = probe.getTotalLength();
  svg.removeChild(probe);

  const steps = 54;
  const samples = [];
  for (let i = 0; i <= steps; i++) {
    samples.push(probe.getPointAtLength((totalLen * i) / steps));
  }

  const leftPts = [];
  const rightPts = [];
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const radius = 1.0 + 2.8 * frac;
    const prev = samples[Math.max(0, i - 1)];
    const next = samples[Math.min(steps, i + 1)];
    let tx = next.x - prev.x;
    let ty = next.y - prev.y;
    const mag = Math.hypot(tx, ty) || 1;
    tx /= mag;
    ty /= mag;
    const nx = -ty;
    const ny = tx;
    leftPts.push({ x: samples[i].x + nx * radius, y: samples[i].y + ny * radius });
    rightPts.push({ x: samples[i].x - nx * radius, y: samples[i].y - ny * radius });
  }

  let poly = `M ${leftPts[0].x.toFixed(1)} ${leftPts[0].y.toFixed(1)}`;
  for (let i = 1; i <= steps; i++) {
    poly += ` L ${leftPts[i].x.toFixed(1)} ${leftPts[i].y.toFixed(1)}`;
  }
  poly += ` A 3.8 3.8 0 0 1 ${rightPts[steps].x.toFixed(1)} ${rightPts[steps].y.toFixed(1)}`;
  for (let i = steps - 1; i >= 0; i--) {
    poly += ` L ${rightPts[i].x.toFixed(1)} ${rightPts[i].y.toFixed(1)}`;
  }
  poly += ` A 1.0 1.0 0 0 1 ${leftPts[0].x.toFixed(1)} ${leftPts[0].y.toFixed(1)} Z`;

  const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
  const grad = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
  grad.setAttribute("id", "labInkRibbonGrad");
  grad.setAttribute("gradientUnits", "userSpaceOnUse");
  grad.setAttribute("x1", "32");
  grad.setAttribute("y1", "22");
  grad.setAttribute("x2", "328");
  grad.setAttribute("y2", "22");
  const s0 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
  s0.setAttribute("offset", "0%");
  s0.setAttribute("stop-color", `rgba(${baseRgb}, 0.16)`);
  const s1 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
  s1.setAttribute("offset", "100%");
  s1.setAttribute("stop-color", `rgba(${baseRgb}, 0.48)`);
  grad.appendChild(s0);
  grad.appendChild(s1);
  defs.appendChild(grad);
  svg.appendChild(defs);

  const ribbon = document.createElementNS("http://www.w3.org/2000/svg", "path");
  ribbon.setAttribute("d", poly);
  ribbon.setAttribute("fill", "url(#labInkRibbonGrad)");
  svg.appendChild(ribbon);

  nodes.forEach((nd, idx) => {
    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("cx", String(nd.x));
    dot.setAttribute("cy", String(nd.y));
    dot.setAttribute("r", idx === nodes.length - 1 ? "3.2" : "2.2");
    dot.setAttribute("fill", `rgba(${baseRgb}, ${idx === nodes.length - 1 ? "0.82" : "0.45"})`);
    svg.appendChild(dot);

    const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
    txt.setAttribute("x", String(nd.x));
    txt.setAttribute("y", nd.y < 20 ? String(nd.y + 15) : String(nd.y - 8));
    txt.setAttribute("text-anchor", "middle");
    txt.setAttribute("font-size", "9.5");
    txt.setAttribute("font-weight", "600");
    txt.setAttribute("fill", `rgba(${baseRgb}, 0.62)`);
    txt.textContent = nd.label;
    svg.appendChild(txt);
  });
}

function renderLab() {
  const item = LAB_CASES[currentCase];
  document.getElementById("labRaw").textContent = item.raw;
  document.getElementById("labBadge").textContent = item.badge[currentLang];
  document.getElementById("labExplainTitle").textContent = item.title[currentLang];
  document.getElementById("labExplainBody").textContent = item.body[currentLang];

  renderLabSwipeRibbon();

  const bar = document.getElementById("labCandidates");
  bar.innerHTML = "";
  item.cands.forEach((cand, idx) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = idx === activeLabCandIdx ? "cand-btn primary" : "cand-btn";
    el.textContent = `${idx + 1}. ${cand}`;
    el.addEventListener("click", () => {
      activeLabCandIdx = idx;
      renderLab();
    });
    bar.appendChild(el);
  });
}

function renderSchemeLab() {
  const item = SCHEME_DEMOS[currentScheme];
  const wordEl = document.getElementById("schemeTargetWord");
  const countEl = document.getElementById("schemeKeyCount");
  const capsEl = document.getElementById("schemeKeycaps");
  if (!wordEl || !countEl || !capsEl) return;

  const dark = isEffectiveDark();
  wordEl.textContent = item.word[currentLang];
  countEl.textContent = item.count[currentLang];

  capsEl.innerHTML = "";
  item.keys.forEach((code) => {
    const cap = document.createElement("span");
    cap.className = "keycap " + (dark ? "keycap-charcoal" : "keycap-ivory");
    cap.textContent = code;
    capsEl.appendChild(cap);
  });

  const sp = document.createElement("span");
  sp.id = "schemeSpaceBadge";
  sp.className = "scheme-space-badge";
  sp.textContent = item.space;
  capsEl.appendChild(sp);
}

function renderOpenccLab() {
  const item = OPENCC_DEMOS[currentOpencc];
  const sentEl = document.getElementById("openccSentence");
  const diffEl = document.getElementById("openccDiff");
  if (!sentEl || !diffEl) return;
  sentEl.textContent = item.sentence;
  diffEl.textContent = item.diff[currentLang];
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.getElementById("langZhBtn").classList.toggle("active", lang === "zh");
  document.getElementById("langEnBtn").classList.toggle("active", lang === "en");

  const dict = I18N[lang];
  if (dict.docTitle) {
    document.title = dict.docTitle;
  }
  const metaDesc = document.getElementById("metaDesc");
  if (metaDesc && dict.docDesc) {
    metaDesc.setAttribute("content", dict.docDesc);
  }
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!dict[key]) return;
    if (key === "heroTitle") {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });
  renderHeatmapHeader();
  renderHeatmapTelemetry();
  renderLab();
  renderSchemeLab();
  renderOpenccLab();
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

async function copyText(str) {
  try {
    await navigator.clipboard.writeText(str);
  } catch {
    // Fallback silent ignore on non-HTTPS previews
  }
  showToast(I18N[currentLang].toastCopied);
}

document.addEventListener("DOMContentLoaded", () => {
  let initialLang = "zh";
  const langParam = new URLSearchParams(window.location.search).get("lang");
  if (langParam === "en") {
    initialLang = "en";
  } else if (langParam === "zh") {
    initialLang = "zh";
  } else {
    try {
      if (localStorage.getItem("lokey_lang") === "en") {
        initialLang = "en";
      }
    } catch {
      // Ignore storage access restrictions
    }
  }
  applyLang(initialLang);
  renderThemeUI();

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) {
      mq.addEventListener("change", () => {
        if (!userThemeOverride) renderThemeUI();
      });
    }
  }

  document.getElementById("langZhBtn").addEventListener("click", () => {
    try {
      localStorage.setItem("lokey_lang", "zh");
    } catch {}
    applyLang("zh");
  });
  document.getElementById("langEnBtn").addEventListener("click", () => {
    try {
      localStorage.setItem("lokey_lang", "en");
    } catch {}
    applyLang("en");
  });

  document.getElementById("themeLightBtn").addEventListener("click", () => {
    userThemeOverride = "light";
    renderThemeUI();
  });
  document.getElementById("themeDarkBtn").addEventListener("click", () => {
    userThemeOverride = "dark";
    renderThemeUI();
  });

  document.querySelectorAll("[data-hm]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-hm]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      currentHmMode = btn.getAttribute("data-hm");
      selectedKey = currentHmMode === "swipe" ? "g" : "n";
      renderHeatmap();
    });
  });

  if (window.ResizeObserver) {
    const deck = document.getElementById("heatmapDeck");
    if (deck) {
      new ResizeObserver(() => renderHeatmapVectors()).observe(deck);
    }
  } else {
    window.addEventListener("resize", renderHeatmapVectors);
  }

  const flickSwitch = document.getElementById("flickDigitSwitch");
  if (flickSwitch) {
    flickSwitch.addEventListener("click", () => {
      const next = !flickSwitch.classList.contains("on");
      flickSwitch.classList.toggle("on", next);
      flickSwitch.setAttribute("aria-checked", String(next));
    });
  }

  document.querySelectorAll(".inkstone-tabs .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".inkstone-tabs .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCase = btn.getAttribute("data-case");
      activeLabCandIdx = 0;
      renderLab();
    });
  });

  document.querySelectorAll("[data-scheme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-scheme]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentScheme = btn.getAttribute("data-scheme");
      renderSchemeLab();
    });
  });

  document.querySelectorAll("[data-opencc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-opencc]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentOpencc = btn.getAttribute("data-opencc");
      renderOpenccLab();
    });
  });

  document.getElementById("copyAuditBtn").addEventListener("click", () => {
    copyText([
      "git clone https://github.com/Kianuni/Lokey-Audit.git",
      "cd Lokey-Audit",
      "./scripts/audit_zero_network.sh --manifests-only",
      "./scripts/audit_zero_network.sh /path/to/Lokey.ipa",
      "otool -L Payload/Lokey.app/PlugIns/LokeyKeyboard.appex/LokeyKeyboard",
      "nm -u Payload/Lokey.app/PlugIns/LokeyKeyboard.appex/LokeyKeyboard | grep -E 'socket|connect|URLSession|NWConnection|CFNetwork' || echo '0 network symbols'"
    ].join("\n"));
  });

  document.getElementById("copyShaBtn").addEventListener("click", () => {
    copyText("f019ff30875b089ca62eb903476fb1c87aa816c8515dee1246ef9217af176070");
  });
});
