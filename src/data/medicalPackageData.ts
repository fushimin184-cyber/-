export interface CourseRate {
  id: string;
  category: string;
  standardPrice: number; // member hourly price
  originalPrice: number; // original hourly price
  oxbridgePrice?: number; // oxbridge/senior hourly price
  oxbridgeOriginalPrice?: number;
  unitText: string;
  hoursPerSession: number; // e.g. 1 or 2
  description: string;
  features: string[];
}

export interface PackageBenefit {
  title: string;
  desc: string;
  valueText: string;
  badge: 'normal' | 'gift' | 'highlight';
}

export interface MonthlyTask {
  month: number;
  title: string;
  focus: string[];
}

export const MEDICAL_PACKAGE_INFO = {
  title: '医学本科年度成长套餐',
  subtitle: '12个月全方位医学本科升学管理与备考方案',
  price: '49,800',
  accountValue: '43,800',
  planningValue: '6,000',
  period: '12 个月',
  targetStage: '高中阶段及医学本科提前规划阶段',
  curricula: 'IB、A-Level 及其他国际高中课程体系',
  destinations: '英国、澳洲及其他国家和地区的医学本科',
  coreMission: '本计划以学生未来医学本科申请为核心、以申请海外医学本科的学生为目标，围绕学生的学术成绩、语言能力、医学入学考试及长期申请规划提供系统性支持。',
  coverageItems: [
    'IB、A-Level 及其他国际高中课程体系的学术辅导',
    'UCAT / ISAT / MMI / Panel 等医学入学考试及面试辅导',
    'IELTS 雅思语言辅导',
    '医学本科提前规划与选校定位',
    '医学背景提升及 Shadowing（医院跟岗/见习）规划',
    '英国、澳洲等医学本科选校和申请路径分析'
  ],
  serviceFormat: '采用“课程账户＋年度申请规划”的服务形式。学生可根据不同学习阶段和实际需求，在 UCAT、IB/A-Level、雅思、面试等课程之间灵活安排辅导内容。'
};

export const PACKAGE_BENEFITS: PackageBenefit[] = [
  {
    title: '专项课程账户',
    desc: '可用于 UCAT、IB HL/SL、A-Level、竞赛及 IELTS 一对一课程，按需扣减',
    valueText: '¥43,800 额度',
    badge: 'highlight'
  },
  {
    title: '6个月医学本科年度学业规划 (前半程)',
    desc: '每月 1 次，共计 6 次。复盘学习进度，分析薄弱科目并制定下一阶段任务',
    valueText: '¥6,000 价值',
    badge: 'normal'
  },
  {
    title: '6个月医学本科年度学业规划 (后半程)',
    desc: '每月 1 次，共计 6 次。持续跟进 UCAT 进度、阴影见习及选校时间线',
    valueText: '赠送半年',
    badge: 'gift'
  },
  {
    title: 'UCAT 8,000+ 题库及备考资源库',
    desc: '含纸质版+电子版题库、阶段模考、错题复盘模板与进度记录表',
    valueText: '免费赠送',
    badge: 'gift'
  },
  {
    title: '医学背景提升及 Shadowing 规划',
    desc: '包含 Shadowing、志愿活动、医学阅读与反思指导',
    valueText: '免费赠送',
    badge: 'gift'
  },
  {
    title: '全年群内学习进度跟进 & 季度家长汇报',
    desc: '动态调整课程方案，每季度向家长同步学术进展与考试准备情况',
    valueText: '免费赠送',
    badge: 'gift'
  }
];

export const COURSE_CATALOG: CourseRate[] = [
  {
    id: 'ucat',
    category: 'UCAT / ISAT 课程辅导',
    standardPrice: 1000,
    originalPrice: 1200,
    oxbridgePrice: 1300,
    oxbridgeOriginalPrice: 1500,
    unitText: '元 / 小时',
    hoursPerSession: 1,
    description: '针对英国/澳洲医学入学考试，进行分模块题型拆解与解题速度训练。',
    features: [
      'UCAT / ISAT 标准及资深导师一对一针对性辅导',
      'UCAT 各部分 (Verbal, Decision, Quantitative, Abstract, Situational) 基础方法讲解',
      '题型深度拆解及高频答题策略训练',
      '严苛的时间管理及答题速度极限训练',
      '阶段性全真模拟测试及错题归因分析',
      '制定个人专属后续 UCAT 正式备考冲刺计划'
    ]
  },
  {
    id: 'alevel_ib',
    category: 'IB / A-Level 学术课程辅导',
    standardPrice: 900,
    originalPrice: 1000,
    oxbridgePrice: 1200,
    oxbridgeOriginalPrice: 1300,
    unitText: '元 / 小时',
    hoursPerSession: 1,
    description: '针对生物、化学、物理等医学核心学科进行考点梳理与提分辅导。',
    features: [
      '生物 (Biology)、化学 (Chemistry)、物理等医学必修相关科目一对一辅导',
      '根据学生实际选科及校内薄弱知识点定制课时',
      '核心知识点与高频考点梳理强化',
      '校内 Exam & 阶段性测评冲刺准备',
      '学术难点、逻辑推导专项精讲',
      '答题结构 (Mark Scheme) 及评分标准深度分析'
    ]
  },
  {
    id: 'competition',
    category: '医学相关竞赛辅导',
    standardPrice: 950,
    originalPrice: 1000,
    oxbridgePrice: 1200,
    oxbridgeOriginalPrice: 1300,
    unitText: '元 / 小时',
    hoursPerSession: 1,
    description: 'USABO、BBO、UKChO等生化竞赛辅导，打造顶级学术履历。',
    features: [
      '根据学生申请方向与学术基础，评估最适宜的学科竞赛',
      '生物、化学、数学等相关竞赛一对一针对性辅导',
      '梳理竞赛核心知识点与超纲重点考查内容',
      '历年真题演练、典型题型及高阶解题逻辑训练',
      '制定分阶段竞赛备考计划并跟进学习表现',
      '指导整理竞赛成果与反思，为医学申请积累重磅学术素材'
    ]
  },
  {
    id: 'ielts',
    category: 'IELTS 雅思语言辅导',
    standardPrice: 400, // 800 for 2 hours
    originalPrice: 450, // 900 for 2 hours
    unitText: '元 / 小时 (800元/2小时)',
    hoursPerSession: 2,
    description: '听/说/读/写全科突破，满足医学院严苛的语言及单项要求。',
    features: [
      'IELTS 入学全方位水平评估与诊断',
      '根据目标医学院要求 (如雅思 7.5 / 7.0) 制定个性化学习计划',
      '听力高频题型拆解与专项听音训练',
      '阅读长难句解题技巧与精准时间管理',
      'Writing Task 1 及 Task 2 写作结构与逻辑批改',
      '口语医学生常用话题准备与表达流畅度训练',
      '语法、词汇及语言基础薄弱点针对性提升',
      '作业精批、阶段反馈及考前全真模拟冲刺'
    ]
  },
  {
    id: 'interview',
    category: '医学本科面试辅导',
    standardPrice: 2000,
    originalPrice: 1880,
    oxbridgePrice: 2500,
    oxbridgeOriginalPrice: 2400,
    unitText: '元 / 小时',
    hoursPerSession: 1,
    description: 'MMI 多站式面试与 Panel 面试精讲，涵盖医学伦理与角色扮演。',
    features: [
      'MMI (Multiple Mini Interview) 多站式面试及 Panel 面试形式全解析',
      '医学动机、个人经历及对医疗职业理解的深入梳理',
      '医学伦理 (Medical Ethics)、沟通合作及情景题 (Role-play) 专项训练',
      '高频题型分析、答题逻辑框架与表达感染力提升',
      '一对一全真模拟面试、导师针对性打分反馈及群内日常答疑'
    ]
  }
];

export const MONTHLY_ROADMAP = [
  {
    title: '月度会议内容 (共12次)',
    items: [
      '复盘学生当月学习情况及任务完成度',
      '检查学校学术成绩 (IB/A-Level) 与 GPA 进阶',
      '分析阶段性成绩及薄弱科目，动态调整后续课程',
      '检查 UCAT 学习和 8,000+ 题库完成与错题率',
      '规划医学相关活动、背景提升与论文/竞赛',
      '跟进 Shadowing (医院跟岗见习)、志愿活动、社团及医学阅读',
      '更新英国及澳洲医学申请最新政策与时间线',
      '布置并安排下一个月的具体执行清单与学习重点'
    ]
  }
];

export const UCAT_RESOURCES = [
  'UCAT 8,000+ 道专项练习题库（纸质版 + 电子版）',
  'UCAT 各部分 (VR, DM, QR, AR, SJT) 专项训练题集',
  '阶段性全真模拟测试及模考报告',
  '错题记录及专属复盘分析模板',
  'UCAT 学习进度与刷题效率记录表',
  '各部分秒杀技巧、解题快捷键及方法秘籍',
  '个性化 UCAT 阶段性备考规划表',
  '根据学生即时表现动态分发阶段性题库任务'
];

export const PACKAGE_TERMS = [
  '套餐服务周期为付款及正式开案之日起 12 个月。',
  '套餐主要针对学生当前年度的学术提升及医学申请提前规划，不等同于最终申请年度的完整网申服务。',
  '正式申请阶段涉及的 UCAS 申请、文书撰写、申请递交、面试强化及完整申请服务，可根据学生后续申请年份另行制定续约方案。',
  '套餐不包含考试报名费、学校申请费、第三方平台费用、交通、住宿及 Shadowing 项目第三方费用。',
  '未使用课时不得转让给其他学生。课时有效期与 12 个月套餐服务周期保持一致。'
];

export const CORE_VALUES = [
  '学校学术成绩 (IB / A-Level / AP)',
  '竞赛 / 科研及学术项目进展',
  'UCAT / ISAT 备考进度与成绩突破',
  '医学申请综合竞争力打造',
  '医学相关背景与 Shadowing 见习经历',
  '英国 & 澳洲目标医学院选校定位',
  '后续申请关键时间线节点把控'
];
