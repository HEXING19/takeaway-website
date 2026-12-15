export type SandboxMode = 'review' | 'live' | 'voiceprint'

export interface CitationQuote {
  id: string
  speaker: string
  time: string
  seconds: number
  text: string
}

export interface SummaryTopic {
  index: number
  title: string
  bullets: string[]
  citationLabel: string
  citationTime: string
  citationSeconds: number
  quotes: CitationQuote[]
}

export interface TranscriptLine {
  id: string
  code: string
  speaker: string
  isRemote: boolean
  time: string
  seconds: number
  text: string
}

export interface NoteRecord {
  id: string
  tag: '重点标记' | '结论' | '决议' | '想法' | '待办'
  time: string
  seconds: number
  content: string
  linkedSummary?: string
}

export interface SpeakerStat {
  code: string
  name: string
  duration: string
  percent: number
  utterances: number
  samplePhrase: string
  sampleRange: string
  sampleLen: string
}

export interface SummaryTemplateItem {
  id: string
  name: string
  desc: string
  modules: { num: string; title: string; detail: string }[]
}

export const GITHUB_RELEASES_URL = 'https://github.com/HEXING19/bot-less-releases/releases'
export const GITHUB_LATEST_RELEASE_PAGE =
  'https://github.com/HEXING19/bot-less-releases/releases/latest'
export const FALLBACK_DMG_URL =
  'https://github.com/HEXING19/bot-less-releases/releases/download/v2.2.41/Bot-less-2.2.41-universal.dmg'

export const SUMMARY_TEMPLATES: SummaryTemplateItem[] = [
  {
    id: 'general',
    name: '通用会议',
    desc: '按议题归纳，保留结论、待办与未决问题',
    modules: [
      { num: '01', title: '关键结论', detail: '按主题提炼核心共识与数据依据' },
      { num: '02', title: '会议决议', detail: '明确已拍板的方案与方向' },
      { num: '03', title: '待办事项', detail: '按来源段落分组并关联负责人' },
      { num: '04', title: '待确认事项', detail: '保留仍存在分歧或待补充的问题' },
    ],
  },
  {
    id: 'weekly',
    name: '工作例会',
    desc: '聚焦进展同步、阻塞风险与下周计划',
    modules: [
      { num: '01', title: '本周进展', detail: '关键指标、里程碑与交付状态' },
      { num: '02', title: '风险与阻塞', detail: '需要跨团队协调或升级的卡点' },
      { num: '03', title: '下周计划', detail: '优先级排期与核心目标' },
      { num: '04', title: '待办事项', detail: '明确行动人及截止时间' },
    ],
  },
  {
    id: 'topic',
    name: '专题讨论',
    desc: '对比方案与观点，突出依据、共识和分歧',
    modules: [
      { num: '01', title: '方案与观点', detail: '各备选思路的收益与成本对比' },
      { num: '02', title: '会议决议', detail: '最终选定路径与取舍原因' },
      { num: '03', title: '待办事项', detail: '验证实验与后续推进人' },
      { num: '04', title: '待确认事项', detail: '暂未定论的边界条件' },
    ],
  },
  {
    id: 'requirement',
    name: '需求沟通',
    desc: '梳理背景目标、核心诉求与边界约束',
    modules: [
      { num: '01', title: '需求背景', detail: '触发场景与预期业务价值' },
      { num: '02', title: '核心诉求', detail: '关键功能点与验收标准' },
      { num: '03', title: '边界与约束', detail: '工期、性能与兼容性限制' },
      { num: '04', title: '待确认事项', detail: '需产品或设计二次确认的细节' },
    ],
  },
  {
    id: 'retro',
    name: '复盘总结',
    desc: '还原目标结果、根因分析与改进动作',
    modules: [
      { num: '01', title: '目标与结果', detail: '原定目标与实际达成偏差' },
      { num: '02', title: '亮点与不足', detail: '值得复用的经验与暴露短板' },
      { num: '03', title: '根因定位', detail: '逐层深挖问题背后的机制原因' },
      { num: '04', title: '改进行动', detail: '可落地的长期机制优化' },
    ],
  },
  {
    id: 'training',
    name: '培训分享',
    desc: '提炼知识框架、核心要点与实操建议',
    modules: [
      { num: '01', title: '核心主题', detail: '整场分享的主线脉络' },
      { num: '02', title: '关键要点', detail: '方法论拆解与重要结论' },
      { num: '03', title: '案例拆解', detail: '典型实践与踩坑对照' },
      { num: '04', title: '实操建议', detail: '立即可用的工具或规范清单' },
    ],
  },
  {
    id: 'research',
    name: '用户调研',
    desc: '汇总用户画像、高频痛点与原声洞察',
    modules: [
      { num: '01', title: '用户背景', detail: '梳理受访者角色、使用场景与频率' },
      { num: '02', title: '核心痛点', detail: '按发生频次与严重度归纳阻碍' },
      { num: '03', title: '关键原声', detail: '保留高价值原话并关联音频时间戳' },
      { num: '04', title: '产品机会', detail: '提炼潜在优化方向与需求假设' },
    ],
  },
]

export const SUMMARY_TOPICS: SummaryTopic[] = [
  {
    index: 1,
    title: '产品改版节奏拍板：先做通首屏体验，再补海外文档',
    bullets: [
      '一致同意首屏放弃参数堆砌，让访客一进来就能直接点开原声引用、感受纪要密度。',
      '分歧与边界：细节教程收进帮助文档，避免首屏信息过载。',
    ],
    citationLabel: '00:18 +2',
    citationTime: '00:18',
    citationSeconds: 18,
    quotes: [
      {
        id: 'q1',
        speaker: '林工 · 产品负责',
        time: '00:18',
        seconds: 18,
        text: '我梳理了最近二十位新用户的反馈，大家停在首屏不到五秒就会判断值不值得下载。与其写一堆参数，不如直接让他们点一下纪要里的引用角标，听见原声跳转。',
      },
      {
        id: 'q2',
        speaker: '陈敏 · 体验设计',
        time: '02:14',
        seconds: 134,
        text: '赞同，细节教程可以放到文档里，首页只讲清楚为什么好用、开会怎么用、以及隐私归谁就够了。',
      },
    ],
  },
  {
    index: 2,
    title: '录音存储策略：转录完成后后台静默压缩，默认保留 20 天原始音频',
    bullets: [
      '先以完整音质完成离线转录与纪要整理，随后后台逐片校验压缩以节省硬盘空间，随时支持调整保留天数。',
    ],
    citationLabel: '08:42 +2',
    citationTime: '08:42',
    citationSeconds: 522,
    quotes: [
      {
        id: 'q3',
        speaker: '周远 · 客户端开发',
        time: '08:42',
        seconds: 522,
        text: '转录完成前绝不压缩原音，等纪要全部生成好了再在后台逐片校验压缩，哪怕中途合盖电脑，下次打开也能接着处理。',
      },
      {
        id: 'q4',
        speaker: '林工 · 产品负责',
        time: '09:05',
        seconds: 545,
        text: '这样最稳妥，那就按默认保留 20 天原始录音来落地。',
      },
    ],
  },
  {
    index: 3,
    title: '新增「用户调研」模板，支持导出客户旅程表格',
    bullets: [
      '选模板时右侧实时预览四段式结构，导出 Markdown 自动保留旅程表格与原声时间戳。',
    ],
    citationLabel: '21:15 +1',
    citationTime: '21:15',
    citationSeconds: 1275,
    quotes: [
      {
        id: 'q5',
        speaker: '陈敏 · 体验设计',
        time: '21:15',
        seconds: 1275,
        text: '做用户访谈的时候，大家最需要按客户旅程把痛点、原声引用和机会点拆成表格，选模板的时候右边直接预览四个模块，周四晚上我们打包发版。',
      },
    ],
  },
]

export const RESEARCH_SUMMARY_TOPICS: SummaryTopic[] = [
  {
    index: 1,
    title: '01 用户背景：每周 12+ 场跨软件沟通与客户访谈的高频 macOS 用户',
    bullets: [
      '受访者 Kimi 为独立产品设计师，日常在企业微信、腾讯会议、微信语音与线下会议室之间频繁切换，记录分散在各处极难回查。',
    ],
    citationLabel: '01:05 +1',
    citationTime: '01:05',
    citationSeconds: 65,
    quotes: [
      {
        id: 'rq1',
        speaker: 'Kimi · 受访设计师',
        time: '01:05',
        seconds: 65,
        text: '我每周开十二三场会，有企业微信、有腾讯会议，很多客户还直接弹微信语音，之前记录全散在不同软件里，而且对方开不开录制全看主持人。',
      },
    ],
  },
  {
    index: 2,
    title: '02 核心痛点 & 03 关键原声：会后核对成本太高，怕 AI 漏掉否定与前提',
    bullets: [
      '“我不是怕 AI 总结得不够快，我是怕它把‘先不做’写成‘确定做’，不点回原声我根本不敢直接发群里。”',
    ],
    citationLabel: '07:20 +1',
    citationTime: '07:20',
    citationSeconds: 440,
    quotes: [
      {
        id: 'rq2',
        speaker: 'Kimi · 受访设计师',
        time: '07:20',
        seconds: 440,
        text: '我不是怕 AI 总结得不够快，我是怕它把先不做写成确定做，没有时间戳直接跳回去听那一两句话，我根本不敢直接把纪要发群里。',
      },
    ],
  },
  {
    index: 3,
    title: '04 产品机会：客户旅程表格导出 + 会中 1 秒插旗成为最高频功能',
    bullets: [
      '受访者表示「重点标记」加「用户调研」表格导出 Markdown 后可直接粘进文档，平均每场节省约 40 分钟整理时间。',
    ],
    citationLabel: '16:40 +1',
    citationTime: '16:40',
    citationSeconds: 1000,
    quotes: [
      {
        id: 'rq3',
        speaker: 'Kimi · 受访设计师',
        time: '16:40',
        seconds: 1000,
        text: '如果导出 Markdown 时能保留客户旅程表格和每句原话的时间点，我整理一份访谈纪要能省四十分钟。',
      },
    ],
  },
]

export const ACTION_TEMPLATE_ITEMS = [
  {
    segment: '分段 01 · 首屏体验定调',
    type: '决议',
    title: '首屏聚焦“高密度结论 + 原声回听”，把复杂设置从主视觉精简剥离',
    owner: '林工 / 陈敏',
    citation: '02:14',
    seconds: 134,
  },
  {
    segment: '分段 02 · 存储与压缩',
    type: '待办',
    title: '上线转录后后台静默校验压缩机制，默认保留原始音频 20 天',
    owner: '周远',
    citation: '09:05',
    seconds: 545,
  },
  {
    segment: '分段 03 · 调研模板',
    type: '待办',
    title: '完成「用户调研」旅程表格 Markdown 导出联调，周四晚更新上线',
    owner: '陈敏',
    citation: '21:15',
    seconds: 1275,
  },
]

export const TRANSCRIPT_LINES: TranscriptLine[] = [
  {
    id: 't1',
    code: 'S01',
    speaker: '林工 · 产品负责',
    isRemote: false,
    time: '00:00:18',
    seconds: 18,
    text: '我梳理了最近二十位新用户的反馈，大家停在首屏不到五秒就会判断值不值得下载。与其写一堆参数，不如直接让他们点一下纪要里的引用角标，听见原声跳转。',
  },
  {
    id: 't2',
    code: 'R02',
    speaker: '陈敏 · 体验设计',
    isRemote: true,
    time: '00:02:14',
    seconds: 134,
    text: '赞同，细节教程可以放到文档里，首页只讲清楚为什么好用、开会怎么用、以及隐私归谁就够了。',
  },
  {
    id: 't3',
    code: 'R03',
    speaker: '周远 · 客户端开发',
    isRemote: true,
    time: '00:08:42',
    seconds: 522,
    text: '转录完成前绝不压缩原音，等纪要全部生成好了再在后台逐片校验压缩，哪怕中途合盖电脑，下次打开也能接着处理。',
  },
  {
    id: 't4',
    code: 'S01',
    speaker: '林工 · 产品负责',
    isRemote: false,
    time: '00:09:05',
    seconds: 545,
    text: '这样最稳妥，那就按默认保留 20 天原始录音来落地。',
  },
]

export const INITIAL_NOTES: NoteRecord[] = [
  {
    id: 'n1',
    tag: '结论',
    time: '00:18',
    seconds: 18,
    content: '首屏重点让访客直接体验「纪要结论 + 点击回听原声」，不堆砌底层参数',
  },
  {
    id: 'n2',
    tag: '决议',
    time: '09:05',
    seconds: 545,
    content: '转录完成后后台逐片压缩录音省空间，原始录音默认保留 20 天',
  },
  {
    id: 'n3',
    tag: '重点标记',
    time: '21:15',
    seconds: 1275,
    content: '“做用户访谈的时候，大家最需要按客户旅程把痛点、原声引用和机会点拆成表格，选模板时右侧直接预览。”',
    linkedSummary: '#3 新增「用户调研」模板，支持导出客户旅程表格',
  },
  {
    id: 'n4',
    tag: '待办',
    time: '21:30',
    seconds: 1290,
    content: '周四晚间完成用户调研模板 Markdown 旅程表导出联调',
  },
]

export const SPEAKER_STATS: SpeakerStat[] = [
  {
    code: 'S01',
    name: '林工 · 产品负责',
    duration: '00:19:40',
    percent: 46,
    utterances: 18,
    samplePhrase: '与其写一堆参数，不如直接让用户点一下纪要里的引用角标，听见原声跳转…',
    sampleRange: '00:00:18 – 00:00:37',
    sampleLen: '19.0 秒 · 清晰样本',
  },
  {
    code: 'R02',
    name: '陈敏 · 体验设计',
    duration: '00:12:18',
    percent: 29,
    utterances: 11,
    samplePhrase: '做用户访谈的时候，大家最需要按客户旅程把痛点、原声引用和机会点拆成表格…',
    sampleRange: '00:21:15 – 00:21:33',
    sampleLen: '18.2 秒 · 清晰样本',
  },
  {
    code: 'R03',
    name: '周远 · 客户端开发',
    duration: '00:07:24',
    percent: 18,
    utterances: 6,
    samplePhrase: '转录完成前绝不压缩原音，等纪要全部生成好了再在后台逐片校验压缩…',
    sampleRange: '00:08:42 – 00:08:59',
    sampleLen: '17.0 秒 · 清晰样本',
  },
  {
    code: 'R04',
    name: '阿哲 · 质量测试',
    duration: '00:02:56',
    percent: 7,
    utterances: 4,
    samplePhrase: '麦克风切换和耳机热插拔的回归测试已经全部通过。',
    sampleRange: '00:34:10 – 00:34:25',
    sampleLen: '15.0 秒 · 清晰样本',
  },
]

export const TERMINOLOGY_ITEMS = [
  { term: 'Markdown', wrong: ['马可党'] },
  { term: 'TypeScript', wrong: ['Type Script'] },
  { term: 'Figma', wrong: ['飞格玛'] },
  { term: 'Notion', wrong: ['诺神'] },
  { term: 'Webhook', wrong: ['维布胡克'] },
  { term: 'Keynote', wrong: ['基诺特'] },
]

export const SUPPORTED_PLATFORMS = [
  '企业微信',
  '腾讯会议',
  '飞书会议',
  'Zoom / Teams',
  '微信语音 / 视频',
  '浏览器网页通话',
  '线下会议室面谈',
]

export const FAQ_ITEMS = [
  {
    q: '没有主持人录制权限，或微信语音、线下会议能录吗？',
    a: '可以。Takeaway 直接从 macOS 系统音频与麦克风拾音，不依赖任何会议平台权限或链接，企业微信、腾讯会议、微信语音和线下沟通都通用。',
  },
  {
    q: '授权“屏幕与系统音频录制”会录屏吗？',
    a: '不会。捕获其他软件的声音在 macOS 上归属该系统权限名，Takeaway 只采集音轨，绝不截图或录屏。',
  },
  {
    q: '断网或不想把音频传到云端时能用吗？',
    a: '可以。从录音、声纹认人到逐字稿转写全在 Mac 本地离线完成；软件不默认内置 Key，只有你自行填入自己的大模型 API Key 并触发整理时，才会直连接口发送纯文本生成纪要。',
  },
  {
    q: '录音存在哪里？需要我填入什么配置？',
    a: '全部会议文件默认只留在本机目录，转写完成后后台会自动校验压缩录音并支持设置保留天数；你需要自行在设置中填入自己的模型 API Key，凭证会加密存在 macOS 钥匙串中。',
  },
]
