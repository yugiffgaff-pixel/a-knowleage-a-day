export type Point = {
  title: string
  detail: string
}

export type Entry = {
  id: string
  /** Calendar date this entry is scheduled for (Asia/Shanghai day) */
  date: string
  company: string
  companyEn: string
  systemName: string
  tagline: string
  industry: string
  summary: string[]
  strengths: Point[]
  weaknesses: Point[]
  takeaway: string
}

/**
 * Daily series starts 2026-12-08 (Asia/Shanghai).
 * Add one entry per day; the app picks today's piece by date.
 */
export const entries: Entry[] = [
  {
    id: 'google-okr',
    date: '2026-12-08',
    company: '谷歌',
    companyEn: 'Google',
    systemName: 'OKR + 半年度校准',
    tagline: '用公开的高目标对齐组织，再用校准对冲管理者偏见。',
    industry: '科技 / 平台',
    summary: [
      '目标与关键结果（OKR）按季度设定：Objective 描述想达到的方向，Key Results 用可量化结果衡量进度，通常按 0–1.0 打分。',
      'Google 鼓励“略感不适”的野心目标；理想达成率约在 60%–70%。持续拿满分往往意味着目标定得太保守。',
      'OKR 全员可见，用于对齐与学习，官方立场是：OKR 不等于绩效评价，也不应直接挂钩奖金。',
      '正式绩效以 Mid-Year / Annual Review 为主：自评 → 协同反馈 → 上级初评 → 同岗级校准（Calibration）。档级历史上包括“需要改进”到“杰出”等区间。',
      '校准会议让相似岗位的管理者统一标准与标杆，降低单一上级偏见；谷歌通常不强制各档级名额比例。',
    ],
    strengths: [
      {
        title: '目标透明，跨团队可对齐',
        detail:
          '公开 OKR 让上下游看见彼此优先级，减少“各自为政的忙碌”，把讨论拉回到结果而非活动量。',
      },
      {
        title: '野心与容错被制度化',
        detail:
          '甜区达成率设计鼓励 stretch；失败可被当作下一轮目标的数据，而不是自动的个人污点。',
      },
      {
        title: '绩效与 OKR 刻意解耦',
        detail:
          '高挑战低达成但成果有价值，或审慎试错深化认知，仍可获高评；避免为保奖金而砂袋化目标。',
      },
      {
        title: '校准对冲管理者偏差',
        detail:
          '同岗级横向比较与标杆讨论，能暴露过松/过严打分，降低近因效应与晕轮效应。',
      },
    ],
    weaknesses: [
      {
        title: '写坏的 OKR 会制造官僚主义',
        detail:
          '业务照旧型、低价值目标、KR 不足以支撑 O、把过程指标当结果，都会让系统变成填表游戏。',
      },
      {
        title: '校准体验常被误解为零和竞争',
        detail:
          '即便无强制分布，员工仍常感到“同事抢档位”；标准不够清晰时，裁量权过度集中在会上。',
      },
      {
        title: 'OKR 覆盖不了行为与协作质量',
        detail:
          '结果导向难以单独捕捉价值观违背、协作破坏等；若反馈链路弱，高产出毒行为可能被放过。',
      },
      {
        title: '大规模组织下的成本高',
        detail:
          '季度 OKR 沟通 + 半年度完整评审链路占用大量管理带宽，中小团队照搬易形式化。',
      },
    ],
    takeaway:
      '谷歌模式的精华不是“上 OKR 工具”，而是：公开野心目标用于对齐，评价系统另建，并用校准约束偏见。照搬时最常见的失败，是把 OKR 直接绑薪酬。',
  },
  {
    id: 'netflix-keeper',
    date: '2026-12-09',
    company: '奈飞',
    companyEn: 'Netflix',
    systemName: 'Keeper Test + 持续坦诚反馈',
    tagline: '以“是否会努力留住此人”作为人才密度的核心判断。',
    industry: '娱乐 / 流媒体',
    summary: [
      'Netflix 文化备忘录强调“人才密度”：宁可给顶尖人才充分自由与高薪，也不堆砌平庸流程来管理平庸表现。',
      'Keeper Test：管理者定期自问——若此人提出离职，我会否竭力挽留？若答案是否，则应给足遣散并换人，而不是长期“观察改进”。',
      '反馈被要求及时、具体、可行动；360 与开放讨论用于减少信息不对称，而不是年度惊喜打分。',
      '高度依赖情境判断与管理者勇气，正式强制分布、复杂档级体系相对弱化。',
    ],
    strengths: [
      {
        title: '标准极端清晰',
        detail: '“会不会挽留”把绩效从表格语言拉回经营决策，减少对平庸表现的长期容忍。',
      },
      {
        title: '自由与责任绑定',
        detail: '少流程换高自主，适合创意与高速决策场景，吸引自律型高手。',
      },
      {
        title: '反馈节奏快',
        detail: '问题在当下被指出，避免年度评估才“秋后算账”。',
      },
    ],
    weaknesses: [
      {
        title: '心理安全成本高',
        detail: '持续的去留测试会制造不安；若反馈能力不足，容易变成冷酷而非高标准。',
      },
      {
        title: '对管理者质量极度敏感',
        detail: '没有厚重流程兜底时，偏见、站队、短期主义会被放大。',
      },
      {
        title: '难复制到低薪或强合规行业',
        detail: '依赖顶尖薪酬与遣散机制；在高度管制或资源受限组织中易水土不服。',
      },
    ],
    takeaway:
      '奈飞证明：高人才密度可以用“去留判断 + 即时反馈”替代复杂评级；但前提是薪酬、遣散与管理者勇气都到位，否则只剩压力没有密度。',
  },
  {
    id: 'microsoft-connect',
    date: '2026-12-10',
    company: '微软',
    companyEn: 'Microsoft',
    systemName: 'Connect / 成长型思维绩效',
    tagline: '从堆栈排名转向持续对话、学习与影响力。',
    industry: '科技 / 企业软件',
    summary: [
      '萨提亚时代微软显著弱化昔日 stack ranking 文化，转向更强调成长型思维、协作与客户影响的绩效对话。',
      'Connect 一类机制强调更频繁的一对一：谈目标、谈障碍、谈发展，而不是一年一次的“排序决胜负”。',
      '评价维度更看重影响、学习与他人成就助力，试图纠正内部零和竞争。',
      '仍保留校准与层级判断，但叙事上从“打败同事”转向“一起赢”。',
    ],
    strengths: [
      {
        title: '文化转向与业务转型同向',
        detail: '云与协作产品需要跨团队整合；绩效叙事跟着从内斗转向合作，战略一致性强。',
      },
      {
        title: '降低毒性竞争',
        detail: '弱化强制排名有助于知识分享与平台化协作。',
      },
      {
        title: '发展导向更明确',
        detail: '持续对话把绩效从审判变成教练过程。',
      },
    ],
    weaknesses: [
      {
        title: '标准变软后区分度下降',
        detail: '若管理者回避艰难谈话，会出现“人人不错”的通胀。',
      },
      {
        title: '旧惯性难一次清零',
        detail: '大型组织中政治与隐性比较仍在，制度文本变化不等于行为变化。',
      },
      {
        title: '影响力难量化',
        detail: '协作贡献、赋能他人等维度依赖叙事，校准成本与主观争议仍在。',
      },
    ],
    takeaway:
      '微软案例说明绩效制度可以成为文化转型的杠杆：要协作型战略，就得拆掉奖励内斗的机制；但软化排名后，必须用更强的校准与证据要求守住区分度。',
  },
  {
    id: 'adobe-checkin',
    date: '2026-12-11',
    company: 'Adobe',
    companyEn: 'Adobe',
    systemName: 'Check-in（取消年度强制排名）',
    tagline: '用持续预期设定与反馈，替换年度评级表格。',
    industry: '软件 / 创意工具',
    summary: [
      'Adobe 在 2012 前后取消传统年度绩效评级与强制分布，改为 Check-in：就期望、反馈、成长做持续对话。',
      '管理者被要求更频繁地澄清“什么叫做好”，并即时纠正偏差，而不是攒到年底打分。',
      '薪酬决策仍存在，但不再被单一年度评级标签机械驱动；更依赖累积证据与管理者判断。',
      '该变革常被作为“废除强制排名”的企业标杆案例引用。',
    ],
    strengths: [
      {
        title: '减少年度突击成本',
        detail: '砍掉大规模填表与评级战役，把时间还给真实工作对话。',
      },
      {
        title: '期望管理前置',
        detail: '持续 Check-in 让“你被期望什么”提前清楚，减少年底意外。',
      },
      {
        title: '更适配知识工作',
        detail: '创意与复杂项目难被单一分数概括，对话制更贴合。',
      },
    ],
    weaknesses: [
      {
        title: '依赖管理者纪律',
        detail: '没有表格强迫时，懒惰管理者会什么都不谈，直到出问题。',
      },
      {
        title: '薪酬透明度可能下降',
        detail: '去掉清晰档级后，员工更难理解“为何你加薪我没有”。',
      },
      {
        title: '大规模公平性难证明',
        detail: '审计、劳动合规与跨部门一致性需要额外机制补位。',
      },
    ],
    takeaway:
      'Adobe 证明可以废除年度评级；成功关键不是“取消表格”，而是管理者真的会做期望设定与反馈。没有能力建设，取消评级只是取消了最后一道约束。',
  },
  {
    id: 'deloitte-snapshot',
    date: '2026-12-12',
    company: '德勤',
    companyEn: 'Deloitte',
    systemName: 'Performance Snapshot',
    tagline: '少评人、多问管理者愿不愿意为下属下赌注。',
    industry: '专业服务',
    summary: [
      '德勤曾公开复盘传统绩效：耗时巨大、年度回顾滞后、评级区分度差。',
      '新设计强调更轻的 Performance Snapshot：不问抽象特质，而问管理者可观察的意愿与决策——例如是否愿用项目预算要此人、是否愿为对方加薪等。',
      '配合每周/频繁的 check-in，把教练对话与评价证据流分开又衔接。',
      '目标是用更少时间产生更可行动的人才决策信号。',
    ],
    strengths: [
      {
        title: '问题设计逼近真实决策',
        detail: '“愿不愿意为他下注”比“请打 1–5 分的协作力”更难敷衍。',
      },
      {
        title: '显著降本',
        detail: '针对专业服务高强度工时，削减评价行政负担本身就是收益。',
      },
      {
        title: '反馈时效改善',
        detail: '项目制工作匹配短周期对话，而非年末追溯。',
      },
    ],
    weaknesses: [
      {
        title: '仍高度主观',
        detail: '管理者意愿受私人关系、项目压力与偏见影响，需要聚合与审计。',
      },
      {
        title: '对初级员工发展叙事不足',
        detail: '若只剩“要不要此人”，成长路径与技能诊断可能变弱。',
      },
      {
        title: '合伙制文化难迁移',
        detail: '顾问公司人才逻辑与产品研发组织不同，直接抄作业易失真。',
      },
    ],
    takeaway:
      '德勤提醒我们：绩效系统的第一性问题往往是“信号质量/小时”。把问题改成接近真实人才决策，比增加评分维度更有效。',
  },
  {
    id: 'amazon-lp',
    date: '2026-12-13',
    company: '亚马逊',
    companyEn: 'Amazon',
    systemName: '领导力原则 + 严格校准',
    tagline: '用可叙述的原则当尺子，再用校准维持高标准。',
    industry: '电商 / 云',
    summary: [
      '亚马逊绩效深嵌 Leadership Principles（客户至上、主人翁、深入细节等），评价与晋升材料需用具体事例对齐原则。',
      '写作文化（叙事文档）要求用证据说明影响，而非口头印象。',
      '存在严格的校准与末位压力传统；不同时期机制名称与力度有变化，但“高标准 + 区分”一直是主轴。',
      '管理者需同时证明业务结果与原则践行，晋升委员会审阅材料。',
    ],
    strengths: [
      {
        title: '评价语言统一',
        detail: '领导力原则提供共同词汇，跨团队讨论某人表现时有同一套坐标。',
      },
      {
        title: '证据文化',
        detail: '书面事例降低纯关系导向，强迫沉淀可验证事实。',
      },
      {
        title: '标准感强',
        detail: '对规模化组织维持执行张力很有帮助。',
      },
    ],
    weaknesses: [
      {
        title: '原则可被表演',
        detail: '熟练“写材料”者可能比默默贡献者更占优，文书能力扭曲信号。',
      },
      {
        title: '高压与耗损',
        detail: '持续校准与竞争氛围带来倦怠；协作创新可能被自我保护取代。',
      },
      {
        title: '原则冲突难裁决',
        detail: '例如速度与深入细节、争辩与对齐，现场解释权仍在强势管理者。',
      },
    ],
    takeaway:
      '亚马逊展示了“价值观不是海报”：把原则写进晋升与绩效证据链。风险是材料竞赛与高压文化，需要防止原则成为话术比赛。',
  },
  {
    id: 'ge-vitality',
    date: '2026-12-14',
    company: '通用电气',
    companyEn: 'GE',
    systemName: '活力曲线（强制分布）',
    tagline: '经典 20/70/10：奖励头部、发展中部、处理尾部。',
    industry: '工业 / 多元化集团',
    summary: [
      '杰克·韦尔奇时代 GE 推广活力曲线：大约顶尖 20%、中坚 70%、底部 10%，底部需改进或离开。',
      '与期权、晋升、培训资源强绑定，旨在持续提升组织平均人才质量。',
      '后来该模式在 GE 内外都引发巨大争议，许多公司在 2010 年代后宣布放弃严格强制分布。',
      '今天它仍是理解“强制排名利弊”的必读历史样本，而非推荐照搬模板。',
    ],
    strengths: [
      {
        title: '强迫管理者做区分',
        detail: '杜绝全员“优秀”通胀，让资源真正倾斜给高贡献者。',
      },
      {
        title: '组织新陈代谢',
        detail: '在扩张与竞争激烈阶段，能较快清理长期低产出。',
      },
      {
        title: '简单可传达',
        detail: '曲线叙事易被一线记住，执行指令清晰。',
      },
    ],
    weaknesses: [
      {
        title: '破坏协作',
        detail: '固定尾部名额制造零和游戏，团队互相拆台、甩锅。',
      },
      {
        title: '小数团队统计荒谬',
        detail: '10 人团队硬切 10% 尾部，误差与不公被放大。',
      },
      {
        title: '短期主义',
        detail: '员工回避长期有价值但见效慢的工作，绩效变成季度表演。',
      },
    ],
    takeaway:
      '活力曲线是工业时代规模管理的极端解：换来区分度，付出协作与信任。现代知识组织若要用区分，更常见的是校准而非固定百分比屠刀。',
  },
  {
    id: 'alibaba-271',
    date: '2026-12-15',
    company: '阿里巴巴',
    companyEn: 'Alibaba',
    systemName: '271 与价值观双轨',
    tagline: '业绩与价值观一起打分，用分布塑造奋斗氛围。',
    industry: '互联网 / 平台',
    summary: [
      '阿里长期以“业绩 + 价值观”双轨评估；价值观（如客户第一、拥抱变化等演进版本）可直接影响绩效与去留。',
      '271 大致对应约 20% 优秀、70% 中间、10% 待改进，与强制分布思想同源但嵌入中国互联网语境。',
      '强调主管责任：不仅看结果，也看是否踩线价值观；“有业绩无价值观”往往不可接受。',
      '随着组织阶段变化，比例与文化运动力度会调整，但双轨逻辑影响深远。',
    ],
    strengths: [
      {
        title: '文化可执行',
        detail: '价值观进入打分，避免“文化是宣传、绩效只看数字”。',
      },
      {
        title: '奋斗型组织动员力强',
        detail: '分布与晋升、奖金联动，能在高速增长期拉齐节奏。',
      },
      {
        title: '对毒绩优者有刹车',
        detail: '双轨理论上能挡住伤害团队但短期数字好看的人。',
      },
    ],
    weaknesses: [
      {
        title: '价值观评估易主观与运动化',
        detail: '表述抽象时，打分可能变成站队或话语表演。',
      },
      {
        title: '271 的零和压力',
        detail: '固定尾部比例在业务下行期会加重恐惧与短期行为。',
      },
      {
        title: '创新试错空间受挤压',
        detail: '强结果 + 强分布下，探索性业务更难获得耐心。',
      },
    ],
    takeaway:
      '阿里双轨制的先进处是把文化变成约束变量；不足是分布与运动式管理容易伤及心理安全。关键在价值观条目是否可观察、可举证。',
  },
  {
    id: 'bytedance-continuous',
    date: '2026-12-16',
    company: '字节跳动',
    companyEn: 'ByteDance',
    systemName: '持续绩效与字节范',
    tagline: '高频反馈 + Context 而非 Control，强调坦诚与效率。',
    industry: '互联网 / 内容',
    summary: [
      '字节绩效强调较快节奏的目标回顾与反馈，匹配公司高速试验、快速复盘的业务方式。',
      '“字节范”等文化要求（坦诚清晰、始终创业、多元兼容等）进入评价语境，强调直接反馈而非含蓄。',
      'Context not Control：用信息对齐代替层层审批，绩效讨论也更围绕信息、数据与对错辩论。',
      '对管理者与员工的反馈能力要求高，不适配“面子优先”的沟通习惯。',
    ],
    strengths: [
      {
        title: '与业务节奏同频',
        detail: '内容与增长实验需要周/月级复盘，年度制天然滞后。',
      },
      {
        title: '信息透明降低扯皮',
        detail: 'Context 文化让绩效争论更容易回到数据与逻辑。',
      },
      {
        title: '反馈直接',
        detail: '减少“好好先生”，问题暴露更快。',
      },
    ],
    weaknesses: [
      {
        title: '高压与过劳风险',
        detail: '高频评价若缺缓冲，易变成持续被审视的倦怠感。',
      },
      {
        title: '坦诚被误用为尖锐',
        detail: '缺少反馈训练时，直接会变成伤人，而非清晰。',
      },
      {
        title: '量化偏执',
        detail: '过度数据化可能忽略难量化的长期基建与组织健康。',
      },
    ],
    takeaway:
      '字节样本适合高速试验型组织：用频率和上下文替代沉重年审。复制前先问——你们的管理者经得起高频坦诚吗？',
  },
  {
    id: 'apple-judgment',
    date: '2026-12-17',
    company: '苹果',
    companyEn: 'Apple',
    systemName: '高度管理者裁量 + 保密文化',
    tagline: '少公开方法论，多依赖强管理者与严格标准。',
    industry: '消费电子 / 平台',
    summary: [
      '苹果很少像谷歌那样公开自己的绩效“操作系统”；外部可见的是极强的功能深度、保密与精品标准。',
      '绩效与晋升高度依赖直接管理者判断和对“卓越细节”的主观—专业复合评估。',
      '跨部门协作靠影响力与高层对齐，而非全员公开目标墙。',
      '薪酬与股票杠杆显著，顶尖贡献与关键项目角色权重很大。',
    ],
    strengths: [
      {
        title: '标准极高且产品导向',
        detail: '评价锚定在能否达到苹果级工艺与用户体验，而非平均主义。',
      },
      {
        title: '减少表演型公开目标',
        detail: '保密与裁量降低了为展示而设的空洞 OKR 秀。',
      },
      {
        title: '关键人才杠杆大',
        detail: '对核心领域高手的回报与权威匹配其影响力。',
      },
    ],
    weaknesses: [
      {
        title: '黑箱感强',
        detail: '员工难学习“系统如何运作”，公平感知依赖信任而非透明规则。',
      },
      {
        title: '管理者瓶颈',
        detail: '明星管理者离开后，标准与辅导能力可能断崖。',
      },
      {
        title: '协作税高',
        detail: '保密墙与山头边界增加协调成本，弱影响力者易被埋没。',
      },
    ],
    takeaway:
      '苹果提醒：世界级绩效不一定来自公开框架，也可能来自极强产品标准 + 精英管理裁量。可复制性最差，却在精品组织里有效。',
  },
  {
    id: 'intel-mbo',
    date: '2026-12-18',
    company: '英特尔',
    companyEn: 'Intel',
    systemName: 'MBO 与安迪·格鲁夫输出管理',
    tagline: '目标管理的工业原型：先有产出指标，再层层拆解。',
    industry: '半导体',
    summary: [
      '安迪·格鲁夫在《高产出管理》中系统化了目标与指标思想，影响了后来的 OKR（约翰·杜尔将英特尔实践带入谷歌）。',
      'MBO（Management by Objectives）强调把公司目标逐级变成可衡量产出，管理者通过指标与一对一提升产出。',
      '绩效对话围绕产出、杠杆与活动质量，而非个性印象。',
      '这是现代科技公司目标制绩效的重要源头。',
    ],
    strengths: [
      {
        title: '源头清晰、可教授',
        detail: '把管理当成可训练的生产系统，适合规模化培养经理。',
      },
      {
        title: '输出导向',
        detail: '逼管理者区分“忙”和“产”，提升会议与流程的杠杆意识。',
      },
      {
        title: '为 OKR 提供骨架',
        detail: '理解英特尔有助于看清 OKR 不是时尚，而是目标管理的迭代。',
      },
    ],
    weaknesses: [
      {
        title: '易陷入指标游戏',
        detail: '只剩数字时，质量、学习与长期能力会被牺牲。',
      },
      {
        title: '对不确定性业务不友好',
        detail: '早期探索型工作难以事先设准产出指标。',
      },
      {
        title: '层级拆解可能失真',
        detail: '顶层目标经多层翻译后变成局部最优的 KPI 森林。',
      },
    ],
    takeaway:
      '读英特尔是为了看见 OKR 的祖父：一切现代目标制都在回答格鲁夫的问题——如何提高管理产出。先进处是系统化；不足是指标迷信。',
  },
  {
    id: 'huawei-result',
    date: '2026-12-19',
    company: '华为',
    companyEn: 'Huawei',
    systemName: '结果导向与奋斗者评价',
    tagline: '以客户与商业结果为中心，绩效与艰苦奋斗叙事绑定。',
    industry: '通信 / 企业设备',
    summary: [
      '华为绩效强调为客户创造价值与商业结果，导向“力出一孔”，资源与评价向战略机会点集中。',
      '考核常与项目贡献、责任结果强相关；“奋斗者”文化影响评价与激励资格。',
      '干部选拔强调绩效与作风，末位与调整机制在不同时期有不同程度使用。',
      '在外部压力与长周期研发并存下，既要结果又要战略耐心，是其制度张力所在。',
    ],
    strengths: [
      {
        title: '战略聚焦能力强',
        detail: '评价与资源分配服务主航道，减少组织散焦。',
      },
      {
        title: '执行纪律',
        detail: '结果导向在交付型、工程型组织中能维持高强度履约。',
      },
      {
        title: '干部标准硬',
        detail: '对管理者既看成绩也看作风，降低纯关系晋升（至少在制度意图上）。',
      },
    ],
    weaknesses: [
      {
        title: '压力与加班文化争议',
        detail: '奋斗叙事可能异化为时长竞赛，伤害可持续性与多样性。',
      },
      {
        title: '短期结果挤压研究',
        detail: '基础研究与长周期技术若评价周期过短，会被边缘化。',
      },
      {
        title: '外部社会舆论成本',
        detail: '高强度绩效文化易成为品牌与雇主形象争议点。',
      },
    ],
    takeaway:
      '华为展示了结果导向在硬科技交付中的威力；学习点是战略聚焦，警戒点是把奋斗等同于耗竭。制度设计需给长周期创新留评价出口。',
  },
  {
    id: 'meta-stack',
    date: '2026-12-20',
    company: 'Meta',
    companyEn: 'Meta',
    systemName: '绩效考核强化与分层管理',
    tagline: '增长放缓后，重新加硬绩效区分与末位压力。',
    industry: '社交 / 科技',
    summary: [
      'Meta（Facebook）在不同阶段调整过绩效硬度：高速扩张期更宽松，效率与裁员周期则强调绩效分层与低绩效退出。',
      '常见做法包括绩效评级、校准、以及公开强调“提高绩效条线”。',
      '与股票刷新、层级晋升严格化一起，形成总成本与人才密度的调控工具。',
      '反映了同一家公司会随战略周期切换“培养型”与“筛选型”绩效模式。',
    ],
    strengths: [
      {
        title: '周期匹配',
        detail: '在效率年用绩效工具做组织瘦身，比无差别裁员更讲贡献逻辑（至少叙事上）。',
      },
      {
        title: '重建标准感',
        detail: '明确低绩效不可长期停留，对高贡献者是一种公平。',
      },
      {
        title: '与激励工具联动',
        detail: '股票与晋升阀门可快速改变行为。',
      },
    ],
    weaknesses: [
      {
        title: '信任损伤',
        detail: '突然加硬会被视为卸磨杀驴，幸存者恐惧上升。',
      },
      {
        title: '短视避险',
        detail: '员工转向易展示的短期项目，跨年基建变少。',
      },
      {
        title: '校准政治',
        detail: '名额紧张时，部门话术与管理者谈判力扭曲结果。',
      },
    ],
    takeaway:
      'Meta 说明绩效制度是战略节拍器：扩张养人、收缩筛人。先进的是敢于切换；不足是切换过猛会透支组织信任，需提前沟通标准而非运动式加码。',
  },
  {
    id: 'spotify-trust',
    date: '2026-12-21',
    company: 'Spotify',
    companyEn: 'Spotify',
    systemName: '持续对话与弱评级（工程文化取向）',
    tagline: '用信任、教练与团队健康补充传统打分。',
    industry: '音乐流媒体 / 科技',
    summary: [
      'Spotify 工程文化以自治小队、对齐部落闻名；绩效实践上更强调持续反馈、发展对话与团队效能，而非炫技式强制分布。',
      'Squad 健康检查等工具关注动力、支持、使命清晰度等团队状态，把“绩效”部分上移到系统与环境。',
      '个人评价仍存在，但叙事上常把成长、影响力与团队贡献并置。',
      '适合产品发现与平台工程并存的组织，对命令式管理是一种对照。',
    ],
    strengths: [
      {
        title: '看见系统因素',
        detail: '不只骂个人不努力，也检查团队是否具备成功条件。',
      },
      {
        title: '自治与动机',
        detail: '减少控制感，有利于创意与工程深度工作。',
      },
      {
        title: '健康指标可行动',
        detail: '团队健康检查能触发具体改进，而不是抽象批评。',
      },
    ],
    weaknesses: [
      {
        title: '个人问责可能变糊',
        detail: '过度系统归因时，真正的低绩效会被稀释。',
      },
      {
        title: '规模化后漂移',
        detail: '公司变大后，自治模型常被迫加回更多正式治理。',
      },
      {
        title: '薪酬沟通更难',
        detail: '弱评级下，报酬差异需要更强的解释能力。',
      },
    ],
    takeaway:
      'Spotify 把绩效从“人的分数”扩展到“系统健康”。先进处是完整；不足是缺少硬区分时，组织一长大就容易重新引入被它避开的那套等级工具。',
  },
]

export const SERIES_TITLE = '一天一知'
export const SERIES_SUBTITLE = '世界级公司绩效制度'
export const SERIES_START = entries[0]?.date ?? '2026-12-08'

/** YYYY-MM-DD in Asia/Shanghai */
export function shanghaiDateString(d = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d)
}

export function findEntryByDate(date: string): Entry | undefined {
  return entries.find((e) => e.date === date)
}

export function getEntryForDate(date: string): Entry {
  const exact = findEntryByDate(date)
  if (exact) return exact

  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date))
  const past = sorted.filter((e) => e.date <= date)
  if (past.length) return past[past.length - 1]!

  return sorted[0]!
}

export function formatDisplayDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number)
  const dt = new Date(Date.UTC(y!, m! - 1, d!))
  const weekday = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'UTC',
    weekday: 'long',
  }).format(dt)
  return `${y}年${m}月${d}日 · ${weekday}`
}
