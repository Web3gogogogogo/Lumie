
export type Language = 'en' | 'zh' | 'ja' | 'es' | 'ko' | 'zh-TW' | 'ar' | 'fr' | 'de';

export const languages: { code: Language; label: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'zh', label: '简体中文', dir: 'ltr' },
  { code: 'zh-TW', label: '繁體中文', dir: 'ltr' },
  { code: 'ja', label: '日本語', dir: 'ltr' },
  { code: 'ko', label: '한국어', dir: 'ltr' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
];

export const content = {
  en: {
    nav: {
      intro: "Home",
      problem: "Why Lumie",
      product: "Product",
      demo: "Demo",
      lifestyle: "Lifestyle", // Merged Life + Market
      tech: "Tech",
      team: "Team",
      journey: "Journey",
      invest: "Invest Now",
      preorder: "Pre-order"
    },
    hero: {
      tagline: "The Light of Love and Intelligence",
      title1: "Emotion.",
      title2: "Life.",
      title3: "Glow.",
      desc: "Bringing the magic of animation to your desk.",
      ctaPrimary: "Meet Lumie",
      ctaSecondary: "Watch the Vision",
      reserve: "Reserve Yours"
    },
    problem: {
      title: "The Market Gap",
      desc: "Everyday objects are evolving from \"tools\" into \"living companions\". But current products are missing the mark.",
      card1Title: "Smart Speakers",
      card1Desc: "Only respond to commands. Lack \"life\" or physical presence.",
      card2Title: "Companion Robots",
      card2Desc: "Expensive, often toy-like, limited practical utility.",
      card3Title: "Lumie",
      card3Desc: "Combines fun, practicality, and emotional warmth. The Perfect Intersection."
    },
    solution: {
      title: "Designed for Your Space",
      feature1Title: "Emotion-Motion Engine",
      feature1Desc: "5-degree-of-freedom arm creating Pixar-like lamp animation effects. It nods, shrugs, and dances with fluid life.",
      feature2Title: "Smart AI Core",
      feature2Desc: "Understands tone, context, and preferences. Local 0.7B model for privacy + Cloud GPT-4 for advanced reasoning.",
      feature3Title: "Minimalist Aesthetic",
      feature3Desc: "Sleek design with a lightweight aluminum body. Blends seamlessly into your bedroom, study, or living room while being engineered for durability."
    },
    demo: {
      tag: "Generative AI Preview",
      title: "See Lumie in Motion",
      desc: "Experience the fluidity of the Emotion-Motion Engine.",
      button: "Generate AI Demo",
      subtext: "Generates a unique video clip using Veo",
      apiKeyNote: "Paid API Key Required"
    },
    lifestyle: {
      title: "One Lumie, Infinite Possibilities",
      desc: "From deep focus to playful moments, Lumie adapts to your rhythm.",
      scenes: [
        { title: "Deep Focus", desc: "Adaptive lighting and Pomodoro timers for productivity." },
        { title: "Creative Play", desc: "Inspiring imagination with interactive storytelling for kids." },
        { title: "Mindful Wellness", desc: "Breathing light modes to reduce stress and improve sleep." },
        { title: "Rhythm & Vibe", desc: "Syncs with music to liven up parties and social gatherings." },
        { title: "Developer Mode", desc: "Python API access for tech enthusiasts to code custom behaviors." },
        { title: "Smart Living", desc: "Aesthetic design that acts as your central smart home hub." }
      ]
    },
    tech: {
      title: "AI & Memory Architecture",
      subtitle: "The brain behind the glow.",
      card1: { title: "Memory System", desc: "7-day detailed context. Permanent key memories (names, preferences). It truly remembers you." },
      card2: { title: "Hybrid Intelligence", desc: "Local 0.7B Model for instant, offline response. Cloud GPT-4 for complex reasoning." },
      card3: { title: "Advanced Upgrade", desc: "90-day extended memory. Emotion tracking. Visual recognition capabilities." }
    },
    team: {
      title: "Core Team",
      members: [
        { name: "Dr. Ronald", title: "Chief Scientist", bio: ["Ph.D. in Physics, CUHK", "M.Sc. in E.E., HKU", "Co-developer of NAMD"] },
        { name: "Dr. Wilson", title: "Head of AI", bio: ["Ph.D. Biomed Eng, Auckland", "10+ years AI dev", "Project Lead A*STAR"] },
        { name: "Zhang Hualin", title: "Materials Lead", bio: ["Organic Chemistry, Tsinghua", "National Science Projects"] },
        { name: "Zhang Zhuoyue", title: "Algorithm Engineer", bio: ["Computer Eng, Hunan Univ", "Ex-Tencent AI", "Web3 Crypto"] },
        { name: "Yu Tao", title: "CTO", bio: ["M.Sc. CS, Oxford", "15 years soft eng", "Blockchain lead"] },
        { name: "Colin", title: "Content Director", bio: ["Shenzhen Univ", "Vision Tech Director"] },
        { name: "Huang Xiaogang", title: "Hardware Lead", bio: ["Shenzhen Univ", "GAC Mitsubishi Lead"] }
      ]
    },
    journey: {
      title: "User Journey",
      steps: [
        { title: "Unboxing", desc: "Head lifts. 'It's alive.' Magic moment." },
        { title: "Interaction", desc: "Talk, adjust preferences. 'It understands me.'" },
        { title: "Personalization", desc: "Motion, tone, and daily rhythm align." },
        { title: "Daily Companion", desc: "Becomes a natural part of life." }
      ]
    },
    footer: {
      title: "Ready to light up the world?",
      desc: "From Prototype to Reality. We are actively seeking seed investment to scale production, followed by a Kickstarter launch for early adopters.",
      social: { twitter: "Twitter", linkedin: "LinkedIn", contact: "Contact Us" },
      copyright: "© 2026 Lumie Inc.",
      admin: "Admin Console",
      waitlist: "Join the Waitlist"
    },
    chat: {
      greeting: "Hi there! I'm Lumie. It's a bit dark in here, want me to brighten things up?",
      placeholder: "Say hello to Lumie...",
      title: "Lumie Live Demo"
    },
    mobile: { earlyBird: "Get Early Bird Access" }
  },
  zh: {
    nav: { intro: "首页", problem: "痛点", product: "产品", demo: "演示", lifestyle: "生活场景", tech: "技术", team: "团队", journey: "旅程", invest: "立即投资", preorder: "预订" },
    hero: { tagline: "爱与智慧之光", title1: "情感。", title2: "生活。", title3: "微光。", desc: "将动画的魔力带到您的桌面。", ctaPrimary: "遇见 Lumie", ctaSecondary: "观看愿景", reserve: "立即预订" },
    problem: { title: "市场缺口", desc: "日常物品正在从“工具”进化为“生活伴侣”。但现有产品未能达到预期。", card1Title: "智能音箱", card1Desc: "仅响应指令。缺乏“生命力”或物理存在感。", card2Title: "陪伴机器人", card2Desc: "昂贵，通常像玩具，实用性有限。", card3Title: "Lumie", card3Desc: "结合了乐趣、实用性和情感温暖。完美的交汇点。" },
    solution: { title: "为您空间设计", feature1Title: "情感动作引擎", feature1Desc: "5自由度机械臂，呈现皮克斯般的动画效果。它会点头、耸肩和跳舞。动作传达生命，而不仅是机械。", feature2Title: "智能 AI 核心", feature2Desc: "理解语调、语境和偏好。本地 0.7B 模型保障隐私，云端 GPT-4 处理复杂推理。", feature3Title: "极简美学", feature3Desc: "轻量化铝合金机身，时尚设计完美融入卧室、书房或客厅。专为耐用性设计，精致而不喧宾夺主。" },
    demo: { tag: "生成式 AI 预览", title: "Lumie 动态展示", desc: "体验情感动作引擎的流畅性。", button: "生成 AI 演示", subtext: "使用 Veo 生成独特视频片段", apiKeyNote: "需要付费 API 密钥" },
    lifestyle: {
      title: "一个 Lumie，无限可能",
      desc: "从深度专注到欢乐时刻，Lumie 完美适应您的生活节奏。",
      scenes: [
        { title: "深度专注", desc: "自适应照明和番茄钟，提升工作与学习效率。" },
        { title: "创意游玩", desc: "通过互动故事激发孩子们的想象力。" },
        { title: "身心健康", desc: "呼吸光模式，帮助减轻压力并改善睡眠。" },
        { title: "律动氛围", desc: "随音乐同步舞动，点燃派对和聚会气氛。" },
        { title: "极客模式", desc: "开放 Python API，让技术爱好者编写自定义行为。" },
        { title: "智慧生活", desc: "极简美学设计，充当您的智能家居中枢。" }
      ]
    },
    tech: { title: "AI 与记忆架构", subtitle: "微光背后的大脑。", card1: { title: "记忆系统", desc: "7天详细上下文。永久关键记忆（名字、偏好）。它真正记得你。" }, card2: { title: "混合智能", desc: "本地 0.7B 模型用于即时离线响应。云端 GPT-4 用于复杂推理。" }, card3: { title: "高级升级", desc: "90天扩展记忆。情绪追踪。视觉识别能力。" } },
    team: { title: "核心团队", members: [{ name: "谢智衡 博士", title: "首席科学家", bio: ["香港中文大学物理博士", "香港大学电子工程硕士", "NAMD 共同开发者"] }, { name: "霍伟信 博士", title: "AI 负责人", bio: ["奥克兰大学生物医学工程博士", "10+年 AI 开发经验", "新加坡 A*STAR 项目负责人"] }, { name: "张华林", title: "材料负责人", bio: ["清华大学有机化学", "国家自然科学基金项目参与者"] }, { name: "张卓悦", title: "算法工程师", bio: ["湖南大学计算机工程", "前腾讯 AI 算法", "Web3 加密技术"] }, { name: "喻涛", title: "CTO", bio: ["牛津大学计算机硕士", "15年软件工程经验", "区块链负责人"] }, { name: "章星宇", title: "内容总监", bio: ["深圳大学优秀毕业生", "视觉科技内容总监"] }, { name: "黄晓刚", title: "硬件负责人", bio: ["深圳大学", "广汽三菱项目技术负责人"] }] },
    journey: { title: "用户旅程", steps: [{ title: "开箱", desc: "抬头。“它是活的。”神奇时刻。" }, { title: "互动", desc: "交谈，调整偏好。“它懂我。”" }, { title: "个性化", desc: "动作、语调和日常节奏对齐。" }, { title: "日常伴侣", desc: "成为生活自然的一部分。" }] },
    footer: {
      title: "准备好点亮世界了吗？",
      desc: "Lumie 目前处于原型阶段。我们正在积极寻求种子轮融资，将情感人工智能带入千家万户。",
      social: { twitter: "推特", linkedin: "领英", contact: "联系我们" },
      copyright: "© 2026 Lumie Inc.",
      admin: "管理控制台",
      waitlist: "加入候补名单"
    },
    chat: { greeting: "你好！我是 Lumie。这里有点暗，要我把灯光调亮吗？", placeholder: "向 Lumie 问好...", title: "Lumie 实时演示" },
    mobile: { earlyBird: "获得早鸟优惠" }
  },
  "zh-TW": {
    nav: { intro: "首頁", problem: "痛點", product: "產品", demo: "演示", lifestyle: "生活場景", tech: "技術", team: "團隊", journey: "旅程", invest: "立即投資", preorder: "預訂" },
    hero: { tagline: "愛與智慧之光", title1: "情感。", title2: "生活。", title3: "微光。", desc: "將動畫的魔力帶到您的桌面。", ctaPrimary: "遇見 Lumie", ctaSecondary: "觀看願景", reserve: "立即預訂" },
    problem: { title: "市場缺口", desc: "日常物品正在從「工具」進化為「生活伴侶」。但現有產品未能達到預期。", card1Title: "智能音箱", card1Desc: "僅響應指令。缺乏「生命力」或物理存在感。", card2Title: "陪伴機器人", card2Desc: "昂貴，通常像玩具，實用性有限。", card3Title: "Lumie", card3Desc: "結合了樂趣、實用性和情感溫暖。完美的交匯點。" },
    solution: { title: "為您空間設計", feature1Title: "情感動作引擎", feature1Desc: "5自由度機械臂，皮克斯般的動畫效果。它會點頭、聳肩和跳舞。動作傳達生命，而不僅是機械。", feature2Title: "智能 AI 核心", feature2Desc: "理解語調、語境和偏好。本地 0.7B 模型保障隱私，雲端 GPT-4 處理複雜推理。", feature3Title: "極簡美學", feature3Desc: "輕量化鋁合金機身，時尚設計完美融入臥室、書房或客廳。專為耐用性設計，精緻而不喧賓奪主。" },
    demo: { tag: "生成式 AI 預覽", title: "Lumie 動態展示", desc: "體驗情感動作引擎的流暢性。", button: "生成 AI 演示", subtext: "使用 Veo 生成獨特視頻片段", apiKeyNote: "需要付費 API 金鑰" },
    lifestyle: {
      title: "一個 Lumie，無限可能",
      desc: "從深度專注到歡樂時刻，Lumie 完美適應您的生活節奏。",
      scenes: [
        { title: "深度專注", desc: "自適應照明和番茄鐘，提升工作與學習效率。" },
        { title: "創意遊玩", desc: "通過互動故事激發孩子們的想象力。" },
        { title: "身心健康", desc: "呼吸光模式，幫助減輕壓力並改善睡眠。" },
        { title: "律動氛圍", desc: "隨音樂同步舞動，點燃派對和聚會氣氛。" },
        { title: "極客模式", desc: "開放 Python API，讓技術愛好者編寫自定義行為。" },
        { title: "智慧生活", desc: "極簡美學設計，充當您的智能家居中樞。" }
      ]
    },
    tech: { title: "AI 與記憶架構", subtitle: "微光背後的大腦。", card1: { title: "記憶系統", desc: "7天詳細上下文。永久關鍵記憶（名字、偏好）。它真正記得你。" }, card2: { title: "混合智能", desc: "本地 0.7B 模型用於即時離線響應。雲端 GPT-4 用於複雜推理。" }, card3: { title: "高級升級", desc: "90天擴展記憶。情緒追蹤。視覺識別能力。" } },
    team: { title: "核心團隊", members: [{ name: "謝智衡 博士", title: "首席科學家", bio: ["香港中文大學物理博士", "香港大學電子工程碩士", "NAMD 共同開發者"] }, { name: "霍偉信 博士", title: "AI 負責人", bio: ["奧克蘭大學生物醫學工程博士", "10+年 AI 開發經驗", "新加坡 A*STAR 項目負責人"] }, { name: "張華林", title: "材料負責人", bio: ["清華大學有機化學", "國家自然科學基金項目參與者"] }, { name: "張卓悦", title: "算法工程師", bio: ["湖南大學計算機工程", "前騰訊 AI 算法", "Web3 加密技術"] }, { name: "喻涛", title: "CTO", bio: ["牛津大學計算機碩士", "15年軟件工程經驗", "區塊鏈負責人"] }, { name: "章星宇", title: "內容總監", bio: ["深圳大學優秀畢業生", "視覺科技內容總監"] }, { name: "黃曉剛", title: "硬件負責人", bio: ["深圳大學", "廣汽三菱項目技術負責人"] }] },
    journey: { title: "用戶旅程", steps: [{ title: "開箱", desc: "抬頭。「它是活的。」神奇時刻。" }, { title: "互動", desc: "交談，調整偏好。「它懂我。」" }, { title: "個性化", desc: "動作、語調和日常節奏對齊。" }, { title: "日常伴侣", desc: "成為生活自然的一部分。" }] },
    footer: {
      title: "準備好點亮世界了嗎？",
      desc: "Lumie 目前處於原型階段。我們正在積極尋求種子輪融資，將情感人工智能帶入千家万户。",
      social: { twitter: "推特", linkedin: "領英", contact: "聯絡我們" },
      copyright: "© 2026 Lumie Inc.",
      admin: "管理控制台",
      waitlist: "加入候補名單"
    },
    chat: { greeting: "你好！我是 Lumie。這裡有點暗，要我把灯光调亮吗？", placeholder: "向 Lumie 問好...", title: "Lumie 實時演示" },
    mobile: { earlyBird: "獲得早鳥優惠" }
  },
  ja: {
    nav: { intro: "ホーム", problem: "なぜLumie", product: "製品", demo: "デモ", lifestyle: "ライフスタイル", tech: "技術", team: "チーム", journey: "旅路", invest: "今すぐ投資", preorder: "予約注文" },
    hero: { tagline: "愛と知性の光", title1: "感情。", title2: "生活。", title3: "輝き。", desc: "アニメーションの魔法をあなたのデスクへ。", ctaPrimary: "Lumieに会う", ctaSecondary: "ビジョンを見る", reserve: "予約する" },
    problem: { title: "市場のギャップ", desc: "日用品は「道具」から「生きたコンパニオン」へと進化しています。しかし、現在の製品はその期待に応えられていません。", card1Title: "スマートスピーカー", card1Desc: "コマンドに応答するだけ。「生命感」や物理的な存在感が欠けています。", card2Title: "コンパニオンロボット", card2Desc: "高価で、おもちゃのようで、実用性が限られています。", card3Title: "Lumie", card3Desc: "楽しさ、実用性、そして感情的な温かさを兼ね備えています。完璧な交差点。" },
    solution: { title: "あなたの空間のために", feature1Title: "エモーション・モーション・エンジン", feature1Desc: "ピクサーのようなアニメーション効果を持つ5自由度アーム。頷き、肩をすくめ、踊ります。動きは機械的ではなく、生命を伝えます。", feature2Title: "スマートAIコア", feature2Desc: "口調、文脈、好みを理解します。プライバシーのためのローカル0.7Bモデル + 高度な推論のためのクラウドGPT-4。", feature3Title: "ミニマリストの美学", feature3Desc: "軽量アルミニウムボディを備えた洗練されたデザイン。耐久性を考慮して設計されており、空間にシームレスに溶け込みます。" },
    demo: { tag: "生成AIプレビュー", title: "Lumieの動きを見る", desc: "エモーション・モーション・エンジンの滑らかさを体験してください。", button: "AIデモを生成", subtext: "Veoを使用してユニークなビデオクリップを生成", apiKeyNote: "有料APIキーが必要です" },
    lifestyle: {
      title: "ひとつのLumie、無限の可能性",
      desc: "深い集中から遊びの時間まで、Lumieはあなたの生活リズムに適応します。",
      scenes: [
        { title: "深い集中", desc: "生産性のための適応型照明とポモドーロタイマー。" },
        { title: "創造的な遊び", desc: "子供たちのためのインタラクティブな物語で想像力を刺激します。" },
        { title: "マインドフルネス", desc: "ストレスを軽減し、睡眠を改善する呼吸ライトモード。" },
        { title: "リズム＆バイブ", desc: "音楽に合わせて踊り、パーティーや集まりを盛り上げます。" },
        { title: "開発者モード", desc: "Python APIアクセスで、カスタム動作をコード化できます。" },
        { title: "スマートリビング", desc: "スマートホームのハブとして機能する美的デザイン。" }
      ]
    },
    tech: { title: "AIとメモリ アーキテクチャ", subtitle: "輝きの背後にある頭脳。", card1: { title: "メモリシステム", desc: "7日間の詳細なコンテキスト。永続的な重要な記憶（名字、好み）。それは本当にあなたを覚えています。" }, card2: { title: "ハイブリッドインテリジェンス", desc: "即時のオフライン応答のためのローカル0.7Bモデル。複雑な推論のためのクラウドGPT-4。" }, card3: { title: "高度なアップグレード", desc: "90日間の拡張メモリ。感情追跡。視覚認識機能。" } },
    team: { title: "コアチーム", members: [{ name: "謝智衡 博士", title: "チーフサイエンティスト", bio: ["香港中文大学 物理学博士", "NAMD共同開発者"] }, { name: "霍伟信 博士", title: "AI責任者", bio: ["オークランド大学 医用生体工学博士", "A*STARプロジェクトリード"] }, { name: "張華林", title: "材料リード", bio: ["清華大学 有機化学", "国家自然科学基金プロジェクト"] }, { name: "張卓悦", title: "アルゴリズムエンジニア", bio: ["湖南大学 計算機工学", "元Tencent AI", "Web3暗号技術"] }, { name: "喻涛", title: "CTO", bio: ["オックスフォード大学 CS修士", "ブロックチェーンリード"] }, { name: "章星宇", title: "コンテンツディレクター", bio: ["深圳大学", "Vision Techディレクター"] }, { name: "黄晓剛", title: "ハードウェアリード", bio: ["深圳大学", "GAC三菱 テックリード"] }] },
    journey: { title: "ユーザージャーニー", steps: [{ title: "開封", desc: "頭が上がる。「生きている。」魔法の瞬間。" }, { title: "インタラクション", desc: "話す、好みを調整する。「私を理解している。」" }, { title: "パーソナライズ", desc: "動き、口調、そして毎日のリズムが同調する。" }, { title: "毎日のコンパニオン", desc: "生活の自然な一部になる。" }] },
    footer: {
      title: "世界を照らす準備はできましたか？",
      desc: "Lumieは現在プロトタイプ段階です。感情AIを世界中の家庭に届けるため、シード投資を積極的に募集しています。",
      social: { twitter: "Twitter", linkedin: "LinkedIn", contact: "お問い合わせ" },
      copyright: "© 2026 Lumie Inc.",
      admin: "管理コンソール",
      waitlist: "ウェイトリストに参加"
    },
    chat: { greeting: "こんにちは！Lumieです。ここは少し暗いですね、明るくしましょうか？", placeholder: "Lumieに挨拶する...", title: "Lumie ライブデモ" },
    mobile: { earlyBird: "早期割引を利用する" }
  },
  es: {
    nav: { intro: "Inicio", problem: "Por qué Lumie", product: "Producto", demo: "Demo", lifestyle: "Estilo de Vida", tech: "Tecnología", team: "Equipo", journey: "Viaje", invest: "Invertir", preorder: "Pre-ordenar" },
    hero: { tagline: "La Luz del Amor y la Inteligencia", title1: "Emoción.", title2: "Vida.", title3: "Brillo.", desc: "Llevando la magia de la animación a tu escritorio.", ctaPrimary: "Conoce a Lumie", ctaSecondary: "Ver la Visión", reserve: "Reserva el tuyo" },
    problem: { title: "El Vacío del Mercado", desc: "Los objetos cotidianos están evolucionando de \"herramientas\" a \"compañeros vivos\". Pero los productos actuales no dan en el blanco.", card1Title: "Altavoces Inteligentes", card1Desc: "Solo responden a comandos. Carecen de \"vida\" o presencia física.", card2Title: "Robots de Compañía", card2Desc: "Caros, a menudo parecen juguetes, utilidad práctica limitada.", card3Title: "Lumie", card3Desc: "Combina diversión, practicidad y calidez emocional. La Intersección Perfecta." },
    solution: { title: "Diseñado para Tu Espacio", feature1Title: "Motor Emoción-Movimiento", feature1Desc: "Brazo de 5 grados de libertad con efectos de animación tipo Pixar. Asiente, se encoge de hombros y baila.", feature2Title: "Núcleo de IA Inteligente", feature2Desc: "Entiende tono, contexto y preferencias. Modelo local 0.7B para privacidad + GPT-4 en la nube para razonamiento avanzado.", feature3Title: "Estética Minimalista", feature3Desc: "Diseño elegante con cuerpo de aluminio ligero. Se integra perfectamente en tu espacio, diseñado para durar." },
    demo: { tag: "Vista Previa AI Generativa", title: "Ve a Lumie en Movimiento", desc: "Experimenta la fluidez del Motor Emoción-Movimiento.", button: "Generar Demo AI", subtext: "Genera un clip de video único usando Veo", apiKeyNote: "Se requiere clave API de pago" },
    lifestyle: {
      title: "Un Lumie, Infinitas Posibilidades",
      desc: "Desde el enfoque profundo hasta momentos de juego, Lumie se adapta a tu ritmo.",
      scenes: [
        { title: "Enfoque Profundo", desc: "Iluminación adaptativa y temporizadores Pomodoro para productividad." },
        { title: "Juego Creativo", desc: "Inspirando imaginación con historias interactivas para niños." },
        { title: "Bienestar Mental", desc: "Modos de luz respiratoria para reducir el estrés y mejorar el sueño." },
        { title: "Ritmo y Ambiente", desc: "Se sincroniza con la música para animar fiestas y reuniones." },
        { title: "Modo Desarrollador", desc: "Acceso a API de Python para codificar comportamientos personalizados." },
        { title: "Vida Inteligente", desc: "Diseño estético que actúa como centro de tu hogar inteligente." }
      ]
    },
    tech: { title: "Arquitectura de Memoria y IA", subtitle: "El cerebro detrás del brillo.", card1: { title: "Sistema de Memoria", desc: "Contexto detallado de 7 días. Recuerdos clave permanentes." }, card2: { title: "Inteligencia Híbrida", desc: "Modelo local para respuesta instantánea. GPT-4 en la nube." }, card3: { title: "Actualización Avanzada", desc: "Memoria extendida de 90 días. Seguimiento de emociones." } },
    team: { title: "Equipo Principal", members: [{ name: "Dr. Xie Zhiheng", title: "Científico Jefe", bio: ["Ph.D. Física", "Co-desarrollador de NAMD"] }, { name: "Dr. Huo Weixin", title: "Jefe de IA", bio: ["Ph.D. Ing. Biomédica", "Líder de Proyecto A*STAR"] }, { name: "Zhang Hualin", title: "Líder de Materiales", bio: ["Química Orgánica, Tsinghua"] }, { name: "Zhang Zhuoyue", title: "Ingeniero de Algoritmos", bio: ["Ex-Tencent AI", "Cripto Web3"] }, { name: "Yu Tao", title: "CTO", bio: ["M.Sc. CS, Oxford", "Líder Blockchain"] }, { name: "Zhang Xingyu", title: "Director de Contenido", bio: ["Vision Tech Director"] }, { name: "Huang Xiaogang", title: "Líder de Hardware", bio: ["Líder Técnico GAC Mitsubishi"] }] },
    journey: { title: "Viaje del Usuario", steps: [{ title: "Unboxing", desc: "Levanta la cabeza. 'Está vivo.' Momento mágico." }, { title: "Interacción", desc: "Habla, ajusta preferencias. 'Me entiende.'" }, { title: "Personalización", desc: "Movimiento, tono y ritmo diario se alinean." }, { title: "Compañero Diario", desc: "Se convierte en una parte natural de la vida." }] },
    footer: {
      title: "¿Listo para iluminar el mundo?",
      desc: "Lumie está actualmente en fase de prototipo. Buscamos activamente inversión semilla para llevar la IA emocional a todos los hogares.",
      social: { twitter: "Twitter", linkedin: "LinkedIn", contact: "Contáctanos" },
      copyright: "© 2026 Lumie Inc.",
      admin: "Consola de Administración",
      waitlist: "Únete a la lista de espera"
    },
    chat: { greeting: "¡Hola! Soy Lumie. Está un poco oscuro aquí, ¿quieres que ilumine las cosas?", placeholder: "Di hola a Lumie...", title: "Demo en Vivo de Lumie" },
    mobile: { earlyBird: "Obtener acceso anticipado" }
  },
  ko: {
    nav: { intro: "홈", problem: "왜 루미인가", product: "제품", demo: "데모", lifestyle: "라이프스타일", tech: "기술", team: "팀", journey: "여정", invest: "투자하기", preorder: "사전 주문" },
    hero: { tagline: "사랑과 지성의 빛", title1: "감정.", title2: "삶.", title3: "빛.", desc: "애니메이션의 마법을 당신의 책상으로.", ctaPrimary: "루미 만나기", ctaSecondary: "비전 보기", reserve: "지금 예약하기" },
    problem: { title: "시장 기회", desc: "일상의 물건들이 '도구'에서 '살아있는 동반자'로 진화하고 있습니다. 그러나 현재 제품들은 아쉬움이 남습니다.", card1Title: "스마트 스피커", card1Desc: "명령에만 반응합니다. '생명력'이나 물리적 존재감이 부족합니다.", card2Title: "반려 로봇", card2Desc: "비싸고 장난감 같으며 실용성이 제한적입니다.", card3Title: "루미 (Lumie)", card3Desc: "재미, 실용성, 정서적 따뜻함을 결합했습니다. 완벽한 교차점." },
    solution: { title: "당신의 공간을 위한 디자인", feature1Title: "감정-동작 엔진", feature1Desc: "픽사 같은 애니메이션 효과를 낸 5자유도 암(Arm). 끄덕이고, 으쓱하고, 춤을 춥니다. 기계가 아닌 생명력을 전달합니다.", feature2Title: "스마트 AI 코어", feature2Desc: "톤, 맥락, 취향을 이해합니다. 프라이버시를 위한 로컬 0.7B 모델 + 고급 추론을 위한 클라우드 GPT-4.", feature3Title: "미니멀리즘 미학", feature3Desc: "가벼운 알루미늄 바디의 세련된 디자인. 내구성을 고려한 설계로 공간에 자연스럽게 녹아듭니다." },
    demo: { tag: "생성형 AI 미리보기", title: "움직이는 루미 보기", desc: "감정-동작 엔진의 유연함을 경험하세요.", button: "AI 데모 생성", subtext: "Veo를 사용하여 독특한 비디오 클립 생성", apiKeyNote: "유료 API 키 필요" },
    lifestyle: {
      title: "하나의 루미, 무한한 가능성",
      desc: "깊은 집중부터 즐거운 놀이까지, 루미는 당신의 리듬에 맞춰 변화합니다.",
      scenes: [
        { title: "깊은 집중", desc: "생산성을 위한 적응형 조명 및 포모도로 타이머." },
        { title: "창의적 놀이", desc: "아이들을 위한 인터랙티브 스토리텔링으로 상상력 자극." },
        { title: "마음 챙김", desc: "스트레스를 줄이고 수면을 돕는 호흡 조명 모드." },
        { title: "리듬 & 바이브", desc: "음악에 맞춰 춤추며 파티와 모임 분위기를 띄웁니다." },
        { title: "개발자 모드", desc: "테크 애호가들이 커스텀 동작을 코딩할 수 있는 Python API." },
        { title: "스마트 리빙", desc: "스마트 홈의 허브 역할을 하는 미니멀한 디자인." }
      ]
    },
    tech: { title: "AI & 메모리 아키텍처", subtitle: "빛 뒤에 숨겨진 두뇌.", card1: { title: "메모리 시스템", desc: "7일간의 상세한 맥락. 영구적인 핵심 기억." }, card2: { title: "하이브리드 지능", desc: "즉각적인 반응을 위한 로컬 모델. 복잡한 추론을 위한 클라우드 GPT-4." }, card3: { title: "고급 업그레이드", desc: "90일 확장 메모리. 감정 추적." } },
    team: { title: "핵심 팀", members: [{ name: "Xie Zhiheng 박사", title: "수석 과학자", bio: ["홍콩중문대 물리학 박사", "NAMD 공동 개발자"] }, { name: "Huo Weixin 박사", title: "AI 총괄", bio: ["오클랜드대 의공학 박사", "A*STAR 프로젝트 리드"] }, { name: "Zhang Hualin", title: "소재 총괄", bio: ["칭화대 유기화학"] }, { name: "Zhang Zhuoyue", title: "알고리즘 엔지니어", bio: ["전 텐센트 AI", "Web3 암호학"] }, { name: "Yu Tao", title: "CTO", bio: ["옥스퍼드대 CS 석사", "블록체인 리드"] }, { name: "Zhang Xingyu", title: "콘텐츠 디렉터", bio: ["비전 테크 디렉터"] }, { name: "Huang Xiaogang", title: "하드웨어 리드", bio: ["GAC 미쓰비시 테크 리드"] }] },
    journey: { title: "유저 저니", steps: [{ title: "언박싱", desc: "고개를 듭니다. '살아있네.' 마법 같은 순간." }, { title: "상호작용", desc: "대화하고 취향을 조정합니다. '나를 이해해.'" }, { title: "개인화", desc: "움직임, 톤, 하루의 리듬이 맞춰집니다." }, { title: "일상의 동반자", desc: "삶의 자연스러운 일부가 됩니다." }] },
    footer: {
      title: "세상을 밝힐 준비가 되셨나요?",
      desc: "루미는 현재 프로토타입 단계입니다. 감성 AI를 모든 가정에 보급하기 위해 시드 투자를 적극적으로 유치하고 있습니다.",
      social: { twitter: "Twitter", linkedin: "LinkedIn", contact: "문의하기" },
      copyright: "© 2026 Lumie Inc.",
      admin: "관리자 콘솔",
      waitlist: "대기자 명단 가입"
    },
    chat: { greeting: "안녕하세요! 저는 루미입니다. 좀 어두운데 불을 밝혀드릴까요?", placeholder: "루미에게 인사하기...", title: "루미 라이브 데모" },
    mobile: { earlyBird: "얼리버드 혜택 받기" }
  },
  fr: {
    nav: { intro: "Accueil", problem: "Pourquoi Lumie", product: "Produit", demo: "Démo", lifestyle: "Mode de Vie", tech: "Tech", team: "Équipe", journey: "Parcours", invest: "Investir", preorder: "Pré-commander" },
    hero: { tagline: "La Lumière de l'Amour et de l'Intelligence", title1: "Émotion.", title2: "Vie.", title3: "Lueur.", desc: "Apportez la magie de l'animation à votre bureau.", ctaPrimary: "Rencontrez Lumie", ctaSecondary: "Voir la Vision", reserve: "Réservez le vôtre" },
    problem: { title: "Le Vide du Marché", desc: "Les objets du quotidien évoluent d'« outils » vers des « compagnons vivants ». Mais les produits actuels manquent le coche.", card1Title: "Enceintes Intelligentes", card1Desc: "Répondent seulement aux commandes. Manquent de « vie » ou de présence physique.", card2Title: "Robots Compagnons", card2Desc: "Chers, ressemblent souvent à des jouets, utilité pratique limitée.", card3Title: "Lumie", card3Desc: "Combine plaisir, praticité et chaleur émotionnelle. L'Intersection Parfaite." },
    solution: { title: "Conçu pour Votre Espace", feature1Title: "Moteur Émotion-Mouvement", feature1Desc: "Bras à 5 degrés de liberté avec effets d'animation type Pixar. Il hoche la tête, hausse les épaules et danse.", feature2Title: "Cœur IA Intelligent", feature2Desc: "Comprend le ton, le contexte et les préférences. Modèle local 0.7B pour la confidentialité + GPT-4 cloud pour le raisonnement avancé.", feature3Title: "Esthétique Minimaliste", feature3Desc: "Design épuré avec un corps en aluminium léger. S'intègre parfaitement dans votre espace tout en étant conçu pour durer." },
    demo: { tag: "Aperçu IA Générative", title: "Voir Lumie en Mouvement", desc: "Découvrez la fluidité du Moteur Émotion-Mouvement.", button: "Générer Démo IA", subtext: "Génère un clip vidéo unique avec Veo", apiKeyNote: "Clé API payante requise" },
    lifestyle: {
      title: "Un Lumie, Des Possibilités Infinies",
      desc: "De la concentration profonde aux moments ludiques, Lumie s'adapte à votre rythme.",
      scenes: [
        { title: "Concentration", desc: "Éclairage adaptatif et minuteurs Pomodoro pour la productivité." },
        { title: "Jeu Créatif", desc: "Inspirer l'imagination avec des histoires interactives pour les enfants." },
        { title: "Bien-être", desc: "Modes de lumière respirante pour réduire le stress et améliorer le sommeil." },
        { title: "Rythme & Vibe", desc: "Se synchronise avec la musique pour animer les fêtes et réunions." },
        { title: "Mode Développeur", desc: "Accès API Python pour coder des comportements personnalisés." },
        { title: "Vie Intelligente", desc: "Design esthétique agissant comme le hub de votre maison intelligente." }
      ]
    },
    tech: { title: "Architecture IA & Mémoire", subtitle: "Le cerveau derrière la lueur.", card1: { title: "Système de Mémoire", desc: "Contexte détaillé de 7 jours. Souvenirs clés permanents." }, card2: { title: "Intelligence Hybride", desc: "Modèle local pour réponse instantanée. GPT-4 cloud pour raisonnement complexe." }, card3: { title: "Mise à Niveau Avancée", desc: "Mémoire étendue de 90 jours. Suivi des émotions." } },
    team: { title: "Équipe Principale", members: [{ name: "Dr. Xie Zhiheng", title: "Scientifique en Chef", bio: ["Ph.D. Physique", "Co-développeur de NAMD"] }, { name: "Dr. Huo Weixin", title: "Resp. IA", bio: ["Ph.D. Ing. Biomédicale", "Chef de projet A*STAR"] }, { name: "Zhang Hualin", title: "Resp. Matériaux", bio: ["Chimie Organique, Tsinghua"] }, { name: "Zhang Zhuoyue", title: "Ingénieur Algo", bio: ["Ex-Tencent AI", "Web3 Crypto"] }, { name: "Yu Tao", title: "CTO", bio: ["M.Sc. CS, Oxford", "Resp. Blockchain"] }, { name: "Zhang Xingyu", title: "Directeur Contenu", bio: ["Directeur Vision Tech"] }, { name: "Huang Xiaogang", title: "Resp. Matériel", bio: ["Resp. Tech GAC Mitsubishi"] }] },
    journey: { title: "Parcours Utilisateur", steps: [{ title: "Déballage", desc: "Lève la tête. « C'est vivant. » Moment magique." }, { title: "Interaction", desc: "Parle, ajuste les préférences. « Il me comprend. »" }, { title: "Personnalisation", desc: "Mouvement, ton et rythme quotidien s'alignent." }, { title: "Compagnon Quotidien", desc: "Devient une partie naturelle de la vie." }] },
    footer: {
      title: "Prêt à illuminer le monde ?",
      desc: "Lumie est actuellement en phase de prototype. Nous recherchons activement des investissements d'amorçage pour apporter l'IA émotionnelle dans tous les foyers.",
      social: { twitter: "Twitter", linkedin: "LinkedIn", contact: "Contactez-nous" },
      copyright: "© 2026 Lumie Inc.",
      admin: "Console d'administration",
      waitlist: "Rejoindre la liste d'attente"
    },
    chat: { greeting: "Salut ! Je suis Lumie. C'est un peu sombre ici, tu veux que j'éclaire ?", placeholder: "Dites bonjour à Lumie...", title: "Démo Live Lumie" },
    mobile: { earlyBird: "Accès Early Bird" }
  },
  de: {
    nav: { intro: "Start", problem: "Warum Lumie", product: "Produkt", demo: "Demo", lifestyle: "Lebensstil", tech: "Technik", team: "Team", journey: "Reise", invest: "Investieren", preorder: "Vorbestellen" },
    hero: { tagline: "Das Licht der Liebe und Intelligenz", title1: "Emotion.", title2: "Leben.", title3: "Glühen.", desc: "Bringen Sie die Magie der Animation auf Ihren Schreibtisch.", ctaPrimary: "Triff Lumie", ctaSecondary: "Vision ansehen", reserve: "Reservieren Sie Ihre" },
    problem: { title: "Die Marktlücke", desc: "Alltagsgegenstände entwickeln sich von „Werkzeugen“ zu „lebendigen Begleitern“. Aber aktuelle Produkte verfehlen das Ziel.", card1Title: "Smarte Lautsprecher", card1Desc: "Reagieren nur auf Befehle. Keine „Lebendigkeit“ oder physische Präsenz.", card2Title: "Begleitroboter", card2Desc: "Teuer, oft spielzeugartig, begrenzter praktischer Nutzen.", card3Title: "Lumie", card3Desc: "Verbindet Spaß, Praktikabilität und emotionale Wärme. Die perfekte Schnittmenge." },
    solution: { title: "Für Ihren Raum entwickelt", feature1Title: "Emotion-Motion Engine", feature1Desc: "5-DOF-Arm mit Pixar-ähnlichen Animationseffekten. Er nickt, zuckt mit den Schultern und tanzt.", feature2Title: "Smarter KI-Kern", feature2Desc: "Versteht Tonfall, Kontext und Vorlieben. Lokales 0.7B-Modell für Privatsphäre + Cloud GPT-4 für komplexes Denken.", feature3Title: "Minimalistische Ästhetik", feature3Desc: "Schlankes Design mit leichtem Aluminiumgehäuse. Fügt sich nahtlos in Ihren Raum ein und ist auf Langlebigkeit ausgelegt." },
    demo: { tag: "Generative KI Vorschau", title: "Lumie in Bewegung", desc: "Erleben Sie die Flüssigkeit der Emotion-Motion Engine.", button: "KI-Demo generieren", subtext: "Erzeugt einen einzigartigen Videoclip mit Veo", apiKeyNote: "Kostenpflichtiger API-Schlüssel erforderlich" },
    lifestyle: {
      title: "Ein Lumie, unendliche Möglichkeiten",
      desc: "Von tiefer Konzentration bis zu verspielten Momenten, Lumie passt sich Ihrem Rhythmus an.",
      scenes: [
        { title: "Tiefer Fokus", desc: "Adaptive Beleuchtung und Pomodoro-Timer für Produktivität." },
        { title: "Kreatives Spiel", desc: "Fantasie anregen mit interaktiven Geschichten für Kinder." },
        { title: "Achtsamkeit", desc: "Atmende Lichtmodi zur Stressreduzierung und Schlafverbesserung." },
        { title: "Rhythmus & Vibe", desc: "Synchronisiert mit Musik, um Partys und Treffen zu beleben." },
        { title: "Entwicklermodus", desc: "Python-API-Zugang für Technikbegeisterte zum Coden eigener Verhalten." },
        { title: "Smartes Wohnen", desc: "Ästhetisches Design, das als Hub für Ihr Smart Home dient." }
      ]
    },
    tech: { title: "KI & Speicherarchitektur", subtitle: "Das Gehirn hinter dem Glühen.", card1: { title: "Speichersystem", desc: "7-Tage-Kontext. Permanente Schlüsselerinnerungen." }, card2: { title: "Hybride Intelligenz", desc: "Lokales Modell für sofortige Antwort. Cloud GPT-4 für komplexe Überlegungen." }, card3: { title: "Erweitertes Upgrade", desc: "90-Tage-Speicher. Emotionsverfolgung." } },
    team: { title: "Kernteam", members: [{ name: "Dr. Xie Zhiheng", title: "Leitender Wissenschaftler", bio: ["Ph.D. Physik", "Mitentwickler von NAMD"] }, { name: "Dr. Huo Weixin", title: "Leiter KI", bio: ["Ph.D. Biomed. Technik", "Projektleiter A*STAR"] }, { name: "Zhang Hualin", title: "Leiter Materialien", bio: ["Organische Chemie, Tsinghua"] }, { name: "Zhang Zhuoyue", title: "Algorithmus-Ingenieur", bio: ["Ex-Tencent AI", "Web3 Krypto"] }, { name: "Yu Tao", title: "CTO", bio: ["M.Sc. CS, Oxford", "Blockchain Lead"] }, { name: "Zhang Xingyu", title: "Content Director", bio: ["Vision Tech Director"] }, { name: "Huang Xiaogang", title: "Hardware Lead", bio: ["Tech Lead GAC Mitsubishi"] }] },
    journey: { title: "Nutzerreise", steps: [{ title: "Auspacken", desc: "Kopf hebt sich. „Es lebt.“ Magischer Moment." }, { title: "Interaktion", desc: "Sprechen, Vorlieben anpassen. „Es versteht mich.“" }, { title: "Personalisierung", desc: "Bewegung, Ton und Tagesrhythmus gleichen sich an." }, { title: "Täglicher Begleiter", desc: "Wird ein natürlicher Teil des Lebens." }] },
    footer: {
      title: "Bereit, die Welt zu erleuchten?",
      desc: "Lumie befindet sich derzeit in der Prototypenphase. Wir suchen aktiv nach Seed-Investitionen, um emotionale KI in jedes Zuhause zu bringen.",
      social: { twitter: "Twitter", linkedin: "LinkedIn", contact: "Kontakt" },
      copyright: "© 2026 Lumie Inc.",
      admin: "Admin-Konsole",
      waitlist: "Warteliste beitreten"
    },
    chat: { greeting: "Hallo! Ich bin Lumie. Es ist etwas dunkel hier, soll ich Licht machen?", placeholder: "Sag Hallo zu Lumie...", title: "Lumie Live-Demo" },
    mobile: { earlyBird: "Early-Bird-Zugang erhalten" }
  },
  ar: {
    nav: { intro: "الرئيسية", problem: "لماذا لومي", product: "المنتج", demo: "تجربة", lifestyle: "نمط الحياة", tech: "التكنولوجيا", team: "الفريق", journey: "الرحلة", invest: "استثمر الآن", preorder: "طلب مسبق" },
    hero: { tagline: "نور الحب والذكاء", title1: "عاطفة.", title2: "حياة.", title3: "توهج.", desc: "جلب سحر الرسوم المتحركة إلى مكتبك.", ctaPrimary: "قابل لومي", ctaSecondary: "شاهد الرؤية", reserve: "احجز لك" },
    problem: { title: "فجوة السوق", desc: "تتطور الأشياء اليومية من \"أدوات\" إلى \"رفاق أحياء\". لكن المنتجات الحالية تفتقد الهدف.", card1Title: "مكبرات الصوت الذكية", card1Desc: "تستجيب للأوامر فقط. تفتقر إلى \"الحياة\" أو الوجود المادي.", card2Title: "روبوتات مرافقة", card2Desc: "باهظة الثمن، تشبه الألعاب، فائدة عملية محدودة.", card3Title: "لومي", card3Desc: "تجمع بين المرح والعملية والدفء العاطفي. التقاطع المثالي." },
    solution: { title: "صمم لمساحتك", feature1Title: "محرك العاطفة والحركة", feature1Desc: "ذراع بـ 5 درجات من الحرية مع تأثيرات رسوم متحركة تشبه بيكسار. يومئ ويهز كتفيه ويرقص.", feature2Title: "نواة الذكاء الاصطناعي الذكي", feature2Desc: "يفهم النبرة والسياق والتفضيلات. نموذج محلي 0.7B للخصوصية + Cloud GPT-4 للتفكير المتقدم.", feature3Title: "جمالية بسيطة", feature3Desc: "تصميم أنيق بهيكل من الألومنيوم خفيف الوزن. يمتزج بسلاسة في مساحتك بينما تم تصميمه للمتانة." },
    demo: { tag: "معاينة الذكاء الاصطناعي التوليدي", title: "شاهد لومي يتحرك", desc: "جرب سلاسة محرك العاطفة والحركة.", button: "إنشاء عرض تجريبي", subtext: "يولد مقطع فيديو فريد باستخدام Veo", apiKeyNote: "مطلوب مفتاح API مدفوع" },
    lifestyle: {
      title: "لومي واحد، احتمالات لا نهائية",
      desc: "من التركيز العميق إلى لحظات اللعب، يتكيف لومي مع إيقاعك.",
      scenes: [
        { title: "التركيز العميق", desc: "إضاءة تكيفية ومؤقتات بومودورو للإنتاجية." },
        { title: "اللعب الإبداعي", desc: "إلهام الخيال بقصص تفاعلية للأطفال." },
        { title: "الرفاهية الذهنية", desc: "أوضاع إضاءة للتنفس لتقليل التوتر وتحسين النوم." },
        { title: "إيقاع وأجواء", desc: "يتزامن مع الموسيقى لإضفاء الحيوية على الحفلات والتجمعات." },
        { title: "وضع المطور", desc: "وصول Python API لعشاق التكنولوجيا لبرمجة سلوكيات مخصصة." },
        { title: "الحياة الذكية", desc: "تصميم جمالي يعمل كمركز لمنزلك الذكي." }
      ]
    },
    tech: { title: "بنية الذكاء الاصطناعي والذاكرة", subtitle: "العقل خلف التوهج.", card1: { title: "نظام الذاكرة", desc: "سياق مفصل لمدة 7 أيام. ذكريات رئيسية دائمة." }, card2: { title: "ذكاء هجين", desc: "نموذج محلي للاستجابة الفورية. سحابي للاستنتاج المعقد." }, card3: { title: "ترقية متقدمة", desc: "ذاكرة ممتدة لمدة 90 يومًا. تتبع المشاعر." } },
    team: { title: "الفريق الأساسي", members: [{ name: "د. شي تشي هنغ", title: "كبير العلماء", bio: ["دكتوراه في الفيزياء", "مطور مشارك لـ NAMD"] }, { name: "د. هو ويشين", title: "رئيس الذكاء الاصطناعي", bio: ["دكتوراه هندسة طبية حيوية", "قائد مشروع A*STAR"] }, { name: "تشانغ هوالين", title: "رئيس المواد", bio: ["كيمياء عضوية، تسينغهوا"] }, { name: "تشانغ تشو يوي", title: "مهندس خوارزميات", bio: ["سابقًا في تينسنت", "تشفير Web3"] }, { name: "يو تاو", title: "المدير التقني", bio: ["ماجستير علوم حاسوب، أكسفورد", "رئيس البلوكشين"] }, { name: "تشانغ شينغ يو", title: "مدير المحتوى", bio: ["مدير في Vision Tech"] }, { name: "هوانغ شياو قانغ", title: "رئيس الأجهزة", bio: ["قائد تقني GAC Mitsubishi"] }] },
    journey: { title: "رحلة المستخدم", steps: [{ title: "فتح الصندوق", desc: "يرفع رأسه. 'إنه حي.' لحظة سحرية." }, { title: "التفاعل", desc: "تحدث، عدل التفضيلات. 'إنه يفهمني.'" }, { title: "التخصيص", desc: "الحركة والنبرة والإيقاع اليومي يتوافقون." }, { title: "رفيق يومي", desc: "يصبح جزءًا طبيعيًا من الحياة." }] },
    footer: {
      title: "هل أنت مستعد لإضاءة العالم؟",
      desc: "لومي حاليًا في مرحلة النموذج الأولي. نحن نسعى بنشاط للحصول على استثمار أولي لجلب الذكاء الاصطناعي العاطفي إلى المنازل في كل مكان.",
      social: { twitter: "تويتر", linkedin: "لينكد إن", contact: "اتصل بنا" },
      copyright: "© 2026 Lumie Inc.",
      admin: "وحدة تحكم المسؤول",
      waitlist: "انضم إلى قائمة الانتظار"
    },
    chat: { greeting: "مرحبًا! أنا لومي. المكان مظلم قليلاً هنا، هل تريد مني أن أضيء الأشياء؟", placeholder: "قل مرحبًا للومي...", title: "عرض لومي المباشر" },
    mobile: { earlyBird: "احصل على وصول مبكر" }
  }
};
