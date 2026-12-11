export type Locale = 'zh' | 'en'

export const DEFAULT_LOCALE: Locale = 'zh'

const STORAGE_KEY = 'xiaowu_locale'

export function readStoredLocale(): Locale | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v === 'zh' || v === 'en') return v
  } catch {
    /* ignore */
  }
  return null
}

export function persistLocale(locale: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    /* ignore */
  }
}

export const messages = {
  zh: {
    documentTitle: 'Xiaowu Dev · 作品',
    nav: {
      brand: 'Xiaowu Dev',
      appsTag: '作品',
      work: '作品',
      about: '关于我',
      langZh: '中文',
      langEn: 'English',
      langAria: '界面语言',
      themeAria: '切换日间/夜间模式',
    },
    home: {
      portfolioLabel: '作品集',
      heroName: 'Xiaowu Dev',
      heroTagline: '一名程序员，工作之余写写代码。',
      worksTitle: '作品',
      worksCountLabel: '{{count}} 件作品',
      aboutTitle: '关于我',
      aboutBody:
        '小五，一名普通的程序员。工作之外，我喜欢打磨一些小而完整的产品——做出来、用起来、再慢慢改。这里是我目前在做的几款应用，欢迎试用，也欢迎反馈。',
      githubLabel: 'GitHub',
      githubUrl: 'https://github.com/wang-xiaowu',
      blogLabel: '博客',
      blogUrl: 'https://www.xiaowu95.wang/',
      cardOpenDetail: '了解详情',
    },
    apps: {
      kogo: {
        title: 'KOGO（コゴ）· 日语',
        subtitle:
          'KOGO 日语：冒险地图式课程、间隔复习与实战测验。KOGO 家族共享同一套学习引擎，学习数据支持 6 种界面语言。',
      },
      kogoTopik: {
        title: 'KOGO TOPIK · 韩语',
        subtitle:
          'KOGO 韩语：为 TOPIK 打底，词汇语法一天一课，学习数据支持 6 种界面语言。',
      },
      kogoHsk: {
        title: 'KOGO HSK · 汉语',
        subtitle:
          'KOGO 汉语：HSK 单元式课程，拼音、例句一步到位，学习数据支持 6 种界面语言。',
      },
      timeAge: {
        title: 'Time Age',
        subtitle: '倒数日与纪念日：双向时间追踪，支持精确到小时、年月日，还能和伙伴共享事件。',
      },
      screwWorkshop: {
        title: 'Screw Workshop',
        subtitle: '拧螺丝解谜 + 车间修复：动脑排序，放松心情，每天一关。',
      },
    },
    kogo: {
      pageTitle: 'KOGO（コゴ）· 日语学习',
      back: '← 返回首页',
      rangeTag: 'JLPT · 课程 · 复习',
      heroName: 'Kogo（コゴ）',
      sloganMain: 'Learn Japanese, step by step.',
      sloganSub: 'Your daily path to JLPT mastery.',
      sloganHint:
        'KOGO 家族的一员：日语、韩语（KOGO TOPIK）、汉语（KOGO HSK）共享同一套学习引擎，学习数据支持 6 种界面语言。',
      storyHeading: '为什么做 KOGO',
      storyBody: '做 KOGO 前，我一直在找"学完就练"的日语工具：课时里直接嵌小题、按遗忘节奏复习、考试用同一套题型。找不到满意的，就自己写了一个。冒险地图负责推进度，训练场负责刷熟练度，营地负责积累与回顾——三个入口，同一份学习数据。',
      storyChips: '冒险地图课程|课时内嵌小题|间隔复习|JLPT 专项与模拟|6 种界面语言|游客模式',
      featuresHeading: '为真实学习流程做的四件事',
      featuresSub:
        '功能来自我实际在用的应用：学习、练习、记忆、测验共用同一套内容与进度。',
      featureCourseTitle: '课程式学习',
      featureCourseBody:
        '按教材节奏推进，课时里嵌小题，学完即练。',
      featureReviewTitle: '记忆与复习',
      featureReviewBody:
        '间隔复习调度复习队列，把词汇和语法从短期练回长期，而不是堆到考前一晚。',
      featurePracticeTitle: '练习与模拟考',
      featurePracticeBody:
        'JLPT 向专项训练与整套模拟卷，计时与题量尽量贴近正式参考，减少临场陌生感。',
      featureRhythmTitle: '多语言学习数据',
      featureRhythmBody:
        '界面支持中文、英语、日语、印尼语、缅甸语、越南语 6 种语言，随时切换。',
      storeIosTitle: 'iOS 下载',
      storeIosVersion: '最新版本：{{v}}',
      storeAndroidTitle: 'Android 下载',
      storeAndroidVersion: '最新版本：{{v}}',
    },
    kogoTopik: {
      pageTitle: 'KOGO TOPIK · 韩语学习',
      back: '← 返回首页',
      rangeTag: 'TOPIK · 课程 · 复习',
      heroName: 'KOGO TOPIK',
      sloganMain: 'Learn Korean, step by step.',
      sloganSub: 'Daily Korean, from first words to TOPIK.',
      sloganHint:
        'KOGO 家族的一员：与日语（KOGO）、汉语（KOGO HSK）共享同一套学习引擎。',
      storyHeading: '为什么做 KOGO TOPIK',
      storyBody: '学韩语最怕"看得懂、听不懂、写不出"。KOGO TOPIK 把它拆成每天一课：每日韩语一课一课推进，学完立刻做 TOPIK 同款题型的小测，错词自动进入间隔复习。与 KOGO（日语）共享同一套引擎，进度体系完全一致，换语言不用重新习惯。',
      storyChips: '每日韩语一课|TOPIK 题型训练|间隔复习|6 种界面语言|游客模式|KOGO 家族同引擎',
      featuresHeading: '为真实学习流程做的四件事',
      featuresSub:
        '学习、练习、记忆、测验共用同一套内容与进度。',
      featureCourseTitle: '课程式学习',
      featureCourseBody:
        '每日韩语一课一课推进，课时里嵌小题，学完即练。',
      featureReviewTitle: '记忆与复习',
      featureReviewBody:
        '间隔复习调度复习队列，把词汇和语法从短期练回长期。',
      featurePracticeTitle: '练习与测验',
      featurePracticeBody:
        'TOPIK 向专项训练，计时与题量贴近正式参考，减少临场陌生感。',
      featureRhythmTitle: '多语言学习数据',
      featureRhythmBody:
        '界面支持中文、英语、日语、印尼语、缅甸语、越南语 6 种语言，随时切换。',
    },
    kogoHsk: {
      pageTitle: 'KOGO HSK · 汉语学习',
      back: '← 返回首页',
      rangeTag: 'HSK · 课程 · 复习',
      heroName: 'KOGO HSK',
      sloganMain: 'Learn Chinese, step by step.',
      sloganSub: 'From first characters to HSK.',
      sloganHint:
        'KOGO 家族的一员：与日语（KOGO）、韩语（KOGO TOPIK）共享同一套学习引擎。',
      storyHeading: '为什么做 KOGO HSK',
      storyBody: '对外汉语入门工具要么太教材、要么太劝退。KOGO HSK 按 HSK 单元推进，每个词都有拼音、释义和例句，学完立刻小测、即时反馈。它是 KOGO 家族最年轻的成员，与日语、韩语版共享同一套学习引擎——学过哪一门，这门就上手更快。',
      storyChips: 'HSK 单元课程|拼音与例句|间隔复习|测验即时反馈|6 种界面语言|KOGO 家族同引擎',
      featuresHeading: '为真实学习流程做的四件事',
      featuresSub:
        '学习、练习、记忆、测验共用同一套内容与进度。',
      featureCourseTitle: '单元式课程',
      featureCourseBody:
        'HSK 单元一课一课推进，拼音、释义与例句一步到位。',
      featureReviewTitle: '记忆与复习',
      featureReviewBody:
        '间隔复习调度复习队列，把汉字和词汇从短期练回长期。',
      featurePracticeTitle: '练习与测验',
      featurePracticeBody:
        'HSK 向专项训练，计时与题量贴近正式参考。',
      featureRhythmTitle: '多语言学习数据',
      featureRhythmBody:
        '界面支持英语、日语、韩语、马来语、泰语、越南语 6 种语言，随时切换。',
    },
    timeAge: {
      pageTitle: '时光 Age · 倒数日',
      back: '← 返回首页',
      rangeTag: '倒数日 · 纪念日',
      heroName: '时光 Age',
      sloganMain: '每一个值得记住的日子，都值得被好好追踪。',
      sloganSub: '倒数和累计，精确到小时，也不忘分享给在乎的人。',
      sloganHint: '不是日历，是时间的温度计。',
      storyHeading: '为什么做 Time Age',
      storyBody: '时间不只是截止日。Time Age 把每个值得记住的日子做成有温度的卡片：倒数或累计双向追踪，四种精度自由切换，渐变卡片一键分享。为家人、为旅行、为每一个小目标，把时间变成看得见的期待。',
      storyChips: '倒数/累计双向|四种显示精度|渐变事件卡片|群组共享邀请|云同步|VIP 会员',
      featuresHeading: '四个让时间更有意义的功能',
      featuresSub:
        '来自我实际在用的倒数日应用：双向追踪、多精度显示、个性化卡片、群组共享。',
      feature1Title: '双向时间追踪',
      feature1Body:
        '倒数日倒数未来，纪念日累计过往。一个事件，两种视角，随时切换。',
      feature2Title: '多精度显示',
      feature2Body:
        '天数、天+小时、年月日、纯小时——四种精度自由选择，适配不同场景。',
      feature3Title: '渐变卡片',
      feature3Body:
        '每张事件卡片都有专属渐变配色，时间一眼可辨，主页就是你的时间画廊。',
      feature4Title: '群组共享',
      feature4Body:
        '和伙伴共享倒数事件，创建群组、邀请加入，一起期待重要时刻。',
      storeIosTitle: 'iOS 下载',
      storeIosVersion: '最新版本：{{v}}',
      storeAndroidTitle: 'Android 下载',
      storeAndroidVersion: '最新版本：{{v}}',
    },
    screwWorkshop: {
      pageTitle: 'Screw Workshop · 拧螺丝解谜',
      back: '← 返回首页',
      rangeTag: '解谜 · 修复 · 放松',
      heroName: 'Screw Workshop',
      sloganMain: '拧下来，修回去，慢慢来。',
      sloganSub: '动脑排序的拧螺丝解谜，和一间等你修复的老车间。',
      sloganHint: '不赶时间，不逼你氪金，一关一关来。',
      storyHeading: '为什么做 Screw Workshop',
      storyBody: '一个下班后拧两颗螺丝就睡的游戏。没有广告、不氪金、没有体力限制——只有看清螺丝的遮挡关系、规划取出顺序的纯粹解谜。攒下的零件用来修复车间里的老机器，让放松有一点点成就。',
      storyChips: '经典拧螺丝解谜|遮挡顺序策略|车间修复养成|每日任务|每日挑战|无广告压力',
      featuresHeading: '四个让人放松的玩法',
      featuresSub:
        '每一关都是一次小小的动脑：看清螺丝的遮挡关系，规划取出顺序。',
      feature1Title: '经典拧螺丝解谜',
      feature1Body: '从木工区到大师车间，难度一步步上来。',
      feature2Title: '顺序即策略',
      feature2Body: '先拧哪颗、后拧哪颗，每一步都影响整个棋盘。',
      feature3Title: '修复老机器',
      feature3Body: '过关攒零件，把老风扇、老座钟一件件修回来。',
      feature4Title: '每日任务与挑战',
      feature4Body: '每天新目标、每日一关，轻松打卡。',
      storeIosTitle: 'iOS 下载',
      storeIosVersion: '最新版本：{{v}}',
      storeAndroidTitle: 'Android 下载',
      storeAndroidVersion: '最新版本：{{v}}',
    },
    download: {
      comingSoon: '敬请期待',
    },
    footer: {
      copyrightLine: '© Copyright 2026, All Rights Reserved by Xiaowu Dev',
    },
    phone: {
      appLabel: 'Kogo（コゴ）',
      placeholder: '截图占位',
      hint: '可替换为 App Store 预览或应用内截图。',
      carouselPrev: '上一张截图',
      carouselNext: '下一张截图',
    },
  },
  en: {
    documentTitle: 'Xiaowu Dev · Work',
    nav: {
      brand: 'Xiaowu Dev',
      appsTag: 'Work',
      work: 'Work',
      about: 'About',
      langZh: '中文',
      langEn: 'English',
      langAria: 'Interface language',
      themeAria: 'Toggle light/dark mode',
    },
    home: {
      portfolioLabel: 'Portfolio',
      heroName: 'Xiaowu Dev',
      heroTagline: 'A developer writing code and small products after hours.',
      worksTitle: 'Work',
      worksCountLabel: '{{count}} works',
      aboutTitle: 'About',
      aboutBody:
        "Xiaowu, a regular developer. Outside work, I like polishing small, complete products — build, use, then refine slowly. Below are the apps I'm working on. Try them and feedback is welcome.",
      githubLabel: 'GitHub',
      githubUrl: 'https://github.com/wang-xiaowu',
      blogLabel: 'Blog',
      blogUrl: 'https://www.xiaowu95.wang/',
      cardOpenDetail: 'Learn more',
    },
    apps: {
      kogo: {
        title: 'KOGO — Japanese',
        subtitle:
          'Adventure-based Japanese study with spaced review and quizzes. Part of the KOGO family — study data in 6 interface languages.',
      },
      kogoTopik: {
        title: 'KOGO TOPIK — Korean',
        subtitle:
          'Korean study, one lesson a day, built for TOPIK. Study data in 6 interface languages.',
      },
      kogoHsk: {
        title: 'KOGO HSK — Chinese',
        subtitle:
          'Chinese study from first characters to HSK, with pinyin and examples. Study data in 6 interface languages.',
      },
      timeAge: {
        title: 'Time Age',
        subtitle:
          'Countdown and anniversary tracker with bi-directional time tracking, precision modes, and group sharing.',
      },
      screwWorkshop: {
        title: 'Screw Workshop',
        subtitle:
          'Screw puzzles and workshop restoration — plan the order, relax your mind.',
      },
    },
    kogo: {
      pageTitle: 'KOGO · Japanese study',
      back: '← Home',
      rangeTag: 'JLPT · Course · Review',
      heroName: 'Kogo（コゴ）',
      sloganMain: 'Learn Japanese, step by step.',
      sloganSub: 'Your daily path to JLPT mastery.',
      sloganHint:
        'Part of the KOGO family: Japanese, Korean (KOGO TOPIK), and Chinese (KOGO HSK) share one study engine, with study data in 6 interface languages.',
      storyHeading: 'Why KOGO',
      storyBody: 'Before building KOGO I kept looking for a Japanese app that practices right after teaching: micro-quizzes inside each lesson, review on a forgetting curve, and drills in the same format as the real exam. Not finding one, I built it. The adventure map drives progress, the training ground builds fluency, and the camp collects what you learned — three doors, one set of study data.',
      storyChips: 'Adventure-map lessons|Micro-quizzes in lessons|Spaced review|JLPT drills and mocks|6 interface languages|Guest mode',
      featuresHeading: 'Four things built around real study loops',
      featuresSub:
        'These match the app I actually use: learn, practice, review, and quizzes share one content layer.',
      featureCourseTitle: 'Structured lessons',
      featureCourseBody:
        'Progress along the adventure map one lesson at a time, with micro-quizzes inside each lesson.',
      featureReviewTitle: 'Memory and review',
      featureReviewBody:
        'Spaced scheduling drives the review queue so vocabulary and grammar move toward long-term recall.',
      featurePracticeTitle: 'Drills and mock exams',
      featurePracticeBody:
        'JLPT-style section practice and full timed papers sized closer to official references, so the room feels familiar earlier.',
      featureRhythmTitle: 'Study data in 6 languages',
      featureRhythmBody:
        'Interface in Chinese, English, Japanese, Indonesian, Burmese, and Vietnamese — switch anytime.',
      storeIosTitle: 'iOS download',
      storeIosVersion: 'Latest version: {{v}}',
      storeAndroidTitle: 'Android download',
      storeAndroidVersion: 'Latest version: {{v}}',
    },
    kogoTopik: {
      pageTitle: 'KOGO TOPIK · Korean study',
      back: '← Home',
      rangeTag: 'TOPIK · Course · Review',
      heroName: 'KOGO TOPIK',
      sloganMain: 'Learn Korean, step by step.',
      sloganSub: 'Daily Korean, from first words to TOPIK.',
      sloganHint:
        'Part of the KOGO family: shares one study engine with KOGO (Japanese) and KOGO HSK (Chinese).',
      storyHeading: 'Why KOGO TOPIK',
      storyBody: 'The hardest part of learning Korean is reading fine but not writing or hearing. KOGO TOPIK breaks it into one lesson a day: study daily Korean step by step, quiz immediately with real TOPIK question types, and send mistakes straight into spaced review. It shares the KOGO engine, so the progress system feels instantly familiar.',
      storyChips: 'A daily Korean lesson|TOPIK-style training|Spaced review|6 interface languages|Guest mode|One engine across KOGO',
      featuresHeading: 'Four things built around real study loops',
      featuresSub:
        'Learn, practice, review, and quizzes share one content layer.',
      featureCourseTitle: 'Structured lessons',
      featureCourseBody:
        'Daily Korean lessons along the adventure map, with micro-quizzes inside each lesson.',
      featureReviewTitle: 'Memory and review',
      featureReviewBody:
        'Spaced scheduling drives the review queue so vocabulary and grammar move toward long-term recall.',
      featurePracticeTitle: 'Drills and mock exams',
      featurePracticeBody:
        'TOPIK-style section practice timed closer to the real reference.',
      featureRhythmTitle: 'Study data in 6 languages',
      featureRhythmBody:
        'Interface in Chinese, English, Japanese, Indonesian, Burmese, and Vietnamese — switch anytime.',
    },
    kogoHsk: {
      pageTitle: 'KOGO HSK · Chinese study',
      back: '← Home',
      rangeTag: 'HSK · Course · Review',
      heroName: 'KOGO HSK',
      sloganMain: 'Learn Chinese, step by step.',
      sloganSub: 'From first characters to HSK.',
      sloganHint:
        'Part of the KOGO family: shares one study engine with KOGO (Japanese) and KOGO TOPIK (Korean).',
      storyHeading: 'Why KOGO HSK',
      storyBody: 'Beginner Chinese tools tend to be either textbook-dry or overwhelming. KOGO HSK moves unit by unit through HSK, giving every word pinyin, meaning and an example sentence, then an instant mini-quiz after each lesson. It is the youngest member of the KOGO family and shares the same study engine as the Japanese and Korean apps.',
      storyChips: 'HSK unit courses|Pinyin and example sentences|Spaced review|Instant quiz feedback|6 interface languages|One engine across KOGO',
      featuresHeading: 'Four things built around real study loops',
      featuresSub:
        'Learn, practice, review, and quizzes share one content layer.',
      featureCourseTitle: 'Unit-based lessons',
      featureCourseBody:
        'HSK units one lesson at a time, with pinyin, meaning, and example sentences built in.',
      featureReviewTitle: 'Memory and review',
      featureReviewBody:
        'Spaced scheduling moves characters and vocabulary toward long-term recall.',
      featurePracticeTitle: 'Drills and mock exams',
      featurePracticeBody:
        'HSK-style section practice timed closer to the real reference.',
      featureRhythmTitle: 'Study data in 6 languages',
      featureRhythmBody:
        'Interface in English, Japanese, Korean, Malay, Thai, and Vietnamese — switch anytime.',
    },
    timeAge: {
      pageTitle: 'Time Age · Countdown',
      back: '← Home',
      rangeTag: 'Countdown · Anniversary',
      heroName: 'Time Age',
      sloganMain: 'Every day worth remembering deserves proper tracking.',
      sloganSub: 'Count down or count up, precise to the hour, and share with those who matter.',
      sloganHint: 'Not a calendar — a thermometer for time.',
      storyHeading: 'Why Time Age',
      storyBody: 'Time is more than deadlines. Time Age turns every day worth remembering into a card with warmth: count down or count up in both directions, four precision modes, and one-tap sharing of gradient cards. For family, for trips, for every small goal — make time something you can see coming.',
      storyChips: 'Countdown & count-up|Four precision modes|Gradient event cards|Group sharing and invites|Cloud sync|VIP membership',
      featuresHeading: 'Four features that make time more meaningful',
      featuresSub:
        'From the countdown app I actually use: bi-directional tracking, multi-precision display, personalized cards, and group sharing.',
      feature1Title: 'Bi-directional tracking',
      feature1Body:
        'Count down to future events, count up from past ones. One event, two perspectives, switch anytime.',
      feature2Title: 'Precision modes',
      feature2Body:
        'Days, days+hours, year/month/day, or pure hours — four precision options for different needs.',
      feature3Title: 'Gradient cards',
      feature3Body:
        'Each event card has its own gradient palette. Time at a glance, your home screen is a time gallery.',
      feature4Title: 'Group sharing',
      feature4Body:
        'Share countdown events with friends. Create groups, invite members, and look forward to moments together.',
      storeIosTitle: 'iOS download',
      storeIosVersion: 'Latest version: {{v}}',
      storeAndroidTitle: 'Android download',
      storeAndroidVersion: 'Latest version: {{v}}',
    },
    screwWorkshop: {
      pageTitle: 'Screw Workshop · Screw puzzles',
      back: '← Home',
      rangeTag: 'Puzzle · Restore · Relax',
      heroName: 'Screw Workshop',
      sloganMain: 'Unscrew, restore, take it slow.',
      sloganSub: 'Screw puzzles that make you think, and a workshop waiting to be restored.',
      sloganHint: 'No timers, no pressure — one level at a time.',
      storyHeading: 'Why Screw Workshop',
      storyBody: 'A game for unscrewing two screws after work and going to bed. No ads, no pay-to-win, no energy limits — just pure puzzles: read how the screws overlap, plan the order to pull them. Collected parts go into restoring the old machines in your workshop, so relaxing comes with a little achievement.',
      storyChips: 'Classic screw puzzles|Overlap-order strategy|Workshop restoration|Daily tasks|Daily challenge|No ads, no pressure',
      featuresHeading: 'Four ways to unwind',
      featuresSub:
        'Every level is a small brain teaser: read how the plates overlap, plan the removal order.',
      feature1Title: 'Classic screw puzzles',
      feature1Body: 'From woodwork to the master workshop, difficulty ramps up gently.',
      feature2Title: 'Order is strategy',
      feature2Body: 'Which screw first, which last — every move reshapes the board.',
      feature3Title: 'Restore old machines',
      feature3Body: 'Earn parts as you clear levels and bring vintage fans and clocks back to life.',
      feature4Title: 'Daily tasks and challenges',
      feature4Body: 'Fresh goals every day and a new challenge level daily.',
      storeIosTitle: 'iOS download',
      storeIosVersion: 'Latest version: {{v}}',
      storeAndroidTitle: 'Android download',
      storeAndroidVersion: 'Latest version: {{v}}',
    },
    download: {
      comingSoon: 'Coming soon',
    },
    footer: {
      copyrightLine: '© Copyright 2026, All Rights Reserved by Xiaowu Dev',
    },
    phone: {
      appLabel: 'Kogo（コゴ）',
      placeholder: 'Screenshot placeholder',
      hint: 'Swap in an App Store preview or in-app capture.',
      carouselPrev: 'Previous screenshot',
      carouselNext: 'Next screenshot',
    },
  },
} as const satisfies Record<Locale, Record<string, unknown>>

export function getMessage(locale: Locale, path: string): string {
  const parts = path.split('.')
  let cur: unknown = messages[locale]
  for (const p of parts) {
    if (cur === null || typeof cur !== 'object' || !(p in cur)) return path
    cur = (cur as Record<string, unknown>)[p]
  }
  return typeof cur === 'string' ? cur : path
}
