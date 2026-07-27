import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  GraduationCap, 
  BookOpen, 
  Building2, 
  Users, 
  Award, 
  ShieldCheck, 
  Info, 
  Phone,
  Sparkles
} from 'lucide-react';

const TABLE1_DATA = [
  { 
    category: '专项课程账户', 
    content: '可用于UCAT、IB HL、IB SL、A-Level及IELTS等一对一课程', 
    price: '¥43,800', 
    isGift: false 
  },
  { 
    category: '6个月医学本科年度学业规划', 
    content: '每月一次，共计6次，复盘学习进度并制定下一阶段任务', 
    price: '¥6,000', 
    isGift: false 
  },
  { 
    category: '6个月医学本科年度学业规划', 
    content: '每月一次，共计6次，复盘学习进度并制定下一阶段任务', 
    price: '赠送半年', 
    isGift: true 
  },
  { 
    category: 'UCAT 8,000+题库资源', 
    content: '包含专项练习、阶段测试、模拟考试及错题复盘资源', 
    price: '赠送', 
    isGift: true 
  },
  { 
    category: '医学背景提升规划', 
    content: '包含影子实习、志愿活动、医学阅读及相关经历的时间安排，建议和反思指导', 
    price: '赠送', 
    isGift: true 
  },
  { 
    category: '全年群内学习进度跟进', 
    content: '根据学生的校内成绩、课程完成情况及考试进度，调整课程使用方案', 
    price: '赠送', 
    isGift: true 
  },
  { 
    category: '季度家长阶段性反馈', 
    content: '阶段性同步学生学习进度、课程使用情况及后续申请重点', 
    price: '赠送', 
    isGift: true 
  },
];

const TABLE2_DATA = [
  {
    name: 'UCAT/ISAT课程辅导',
    standardPrice: '¥1,000/小时',
    standardOrig: '(原价¥1,200/小时)',
    seniorPrice: '¥1,300/小时',
    seniorOrig: '(原价¥1,500/小时)'
  },
  {
    name: 'IB /Alevel课程辅导',
    standardPrice: '¥900/小时',
    standardOrig: '(原价¥1,000/小时)',
    seniorPrice: '¥1,200/小时',
    seniorOrig: '(原价¥1,300/小时)'
  },
  {
    name: '医学相关竞赛辅导',
    standardPrice: '¥950/小时',
    standardOrig: '(原价¥1,000/小时)',
    seniorPrice: '¥1,200/小时',
    seniorOrig: '(原价¥1,300/小时)'
  },
  {
    name: 'IELTS雅思辅导',
    standardPrice: '¥850/2小时',
    standardOrig: '(原价¥950/2小时)',
    seniorPrice: '—',
    seniorOrig: ''
  },
  {
    name: '医学本科面试辅导',
    standardPrice: '¥1,880/小时',
    standardOrig: '(原价¥2,000/小时)',
    seniorPrice: '¥2,400/小时',
    seniorOrig: '(原价¥2,500/小时)'
  }
];

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-gray-800 font-sans selection:bg-yushi-200 pb-12 sm:pb-16 overflow-x-hidden">
      
      {/* Main Brochure Content Container */}
      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-3 sm:pt-6 md:pt-10 space-y-5 sm:space-y-8 md:space-y-12">

        {/* Clean Page Title Banner */}
        <div className="bg-yushi-500 text-white p-4 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-md border border-yushi-400">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div>
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-yushi-100 block mb-1">
                YUSHI 博睿医智
              </span>
              <h1 className="text-xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
                医学本科年度成长套餐
              </h1>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto bg-white/15 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl border border-white/20">
              <span className="text-xs text-yushi-100 font-bold">套餐定价：</span>
              <span className="text-sm sm:text-lg md:text-xl font-black text-amber-200">¥49,800 / 12个月</span>
            </div>
          </div>
        </div>

        {/* 一、套餐基本信息 */}
        <section className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-10 border border-yushi-100 shadow-md">
          <div className="flex items-center gap-2.5 mb-3.5 sm:mb-6 pb-2.5 border-b border-gray-100">
            <div className="w-1.5 sm:w-2 h-6 sm:h-7 bg-yushi-500 rounded-full"></div>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
              一、套餐基本信息
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4 mb-4 sm:mb-6">
            <div className="p-2.5 sm:p-4 rounded-xl bg-yushi-50/60 border border-yushi-100/80 flex items-start gap-2.5">
              <Clock className="text-yushi-500 shrink-0 mt-0.5" size={16} />
              <div>
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 block uppercase">服务周期</span>
                <span className="text-xs sm:text-base font-black text-gray-900">12个月</span>
              </div>
            </div>

            <div className="p-2.5 sm:p-4 rounded-xl bg-yushi-50/60 border border-yushi-100/80 flex items-start gap-2.5">
              <GraduationCap className="text-yushi-500 shrink-0 mt-0.5" size={16} />
              <div>
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 block uppercase">适用阶段</span>
                <span className="text-xs sm:text-base font-black text-gray-900">高中阶段及医学本科提前规划阶段</span>
              </div>
            </div>

            <div className="p-2.5 sm:p-4 rounded-xl bg-yushi-50/60 border border-yushi-100/80 flex items-start gap-2.5">
              <BookOpen className="text-yushi-500 shrink-0 mt-0.5" size={16} />
              <div>
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 block uppercase">适用课程体系</span>
                <span className="text-xs sm:text-base font-black text-gray-900">IB、A-Level及其他国际高中课程体系</span>
              </div>
            </div>

            <div className="p-2.5 sm:p-4 rounded-xl bg-yushi-50/60 border border-yushi-100/80 flex items-start gap-2.5">
              <Building2 className="text-yushi-500 shrink-0 mt-0.5" size={16} />
              <div>
                <span className="text-[10px] sm:text-xs font-bold text-gray-400 block uppercase">申请方向</span>
                <span className="text-xs sm:text-base font-black text-yushi-600">英国、澳洲及其他国家和地区的医学本科</span>
              </div>
            </div>
          </div>

          <div className="p-3 sm:p-5 bg-yushi-100/40 rounded-xl border border-yushi-200/60 mb-4 sm:mb-6">
            <p className="text-xs sm:text-sm md:text-base text-gray-700 leading-relaxed font-medium">
              本计划以学生未来医学本科申请为核心、以申请海外医学本科的学生为目标，围绕学生的学术成绩、语言能力、医学入学考试及长期申请规划提供系统性支持。
            </p>
          </div>

          <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
            <h3 className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-yushi-600">套餐内容覆盖：</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
              {[
                'IB、A-Level及其他国际高中课程体系的学术辅导',
                'UCAT/ISAT/MMI/Panel等医学入学考试辅导',
                'IELTS雅思辅导',
                '医学背景提升及影子实习规划',
                '英国、澳洲等医学本科选校和申请路径分析'
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2 sm:p-3 rounded-lg bg-gray-50 border border-gray-100">
                  <CheckCircle2 size={15} className="text-yushi-500 shrink-0 mt-0.5" />
                  <span className="text-xs md:text-sm font-bold text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 sm:p-4 bg-amber-50/80 rounded-xl border border-amber-200/60 flex items-start gap-2 text-xs md:text-sm text-gray-700 font-medium">
            <Info size={16} className="text-yushi-500 shrink-0 mt-0.5" />
            <span>
              套餐采用“课程账户＋年度申请规划”的服务形式。学生可根据不同学习阶段和实际需求，在UCAT、IB、A-Level及IELTS、面试等课程之间灵活安排辅导内容。
            </span>
          </div>
        </section>


        {/* 二、套餐费用构成及服务权益 */}
        <section className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-10 border border-yushi-100 shadow-md">
          <div className="flex items-center justify-between mb-4 sm:mb-6 pb-2.5 border-b border-gray-100 flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-1.5 sm:w-2 h-6 sm:h-7 bg-yushi-500 rounded-full"></div>
              <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
                二、套餐费用构成及服务权益
              </h2>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 bg-yushi-500 text-white font-black text-[11px] sm:text-xs rounded-full">
                套餐总价：¥49,800
              </span>
              <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 bg-gray-100 text-gray-700 font-bold text-[11px] sm:text-xs rounded-full">
                服务周期：12个月
              </span>
            </div>
          </div>

          {/* 表格 1 移动端：与电脑版本内容完全一致 */}
          <div className="md:hidden space-y-2 mb-5">
            <div className="text-[11px] font-black text-yushi-700 uppercase tracking-wider mb-1 flex items-center justify-between">
              <span>服务权益与费用明细</span>
            </div>
            {TABLE1_DATA.map((item, index) => (
              <div 
                key={index} 
                className={`p-3 rounded-lg border ${item.isGift ? 'bg-amber-50/50 border-amber-200/80' : 'bg-yushi-50/40 border-yushi-200/80'} space-y-1`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-black text-gray-900 text-xs sm:text-sm">{item.category}</span>
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-black shrink-0 ${item.isGift ? 'bg-amber-100 text-amber-700' : 'bg-yushi-500 text-white'}`}>
                    {item.price}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-gray-600 leading-normal font-medium">
                  {item.content}
                </p>
              </div>
            ))}
          </div>

          {/* 表格 1 桌面端：标准数据表格 */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-yushi-200 mb-8 shadow-xs">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-yushi-500 text-white text-xs md:text-sm font-bold">
                  <th className="p-3.5 border-r border-yushi-600/30 w-[25%]">服务类别</th>
                  <th className="p-3.5 border-r border-yushi-600/30">套餐内容</th>
                  <th className="p-3.5 w-[22%] text-center">套餐内费用</th>
                </tr>
              </thead>
              <tbody className="text-xs md:text-sm text-gray-700 divide-y divide-gray-100 font-medium">
                {TABLE1_DATA.map((item, index) => (
                  <tr key={index} className={item.isGift ? "bg-amber-50/40 hover:bg-amber-50" : "hover:bg-yushi-50/40"}>
                    <td className="p-3.5 border-r border-gray-100 font-bold text-gray-900">{item.category}</td>
                    <td className="p-3.5 border-r border-gray-100">{item.content}</td>
                    <td className={`p-3.5 text-center font-black ${item.isGift ? "text-amber-600" : "text-yushi-600 text-base"}`}>
                      {item.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 表格 2：专项课程账户使用标准 */}
          <div className="space-y-3 sm:space-y-4">
            <div className="bg-yushi-50 p-3 sm:p-4 rounded-xl border border-yushi-100">
              <h3 className="text-sm sm:text-base font-black text-yushi-700 mb-0.5">
                其中专项课程账户使用标准
              </h3>
              <p className="text-xs md:text-sm font-bold text-gray-800">
                ¥43,800专项课程账户可用于以下课程：
              </p>
            </div>

            {/* 表格 2 移动端：与电脑版本文字完全一致（无划线原价） */}
            <div className="md:hidden space-y-2">
              {TABLE2_DATA.map((course, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-yushi-200 bg-white shadow-2xs space-y-1.5">
                  <div className="font-black text-gray-900 text-xs border-b border-gray-100 pb-1 flex justify-between items-center">
                    <span>{course.name}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-xs">
                    <div className="bg-yushi-50/70 p-2 rounded-md border border-yushi-100/70">
                      <span className="text-[10px] font-bold text-gray-400 block mb-0.5">标准套餐课时价格</span>
                      <span className="font-black text-yushi-600 block text-[11px]">{course.standardPrice}</span>
                      {course.standardOrig && (
                        <span className="text-[10px] text-gray-400 block mt-0.5">{course.standardOrig}</span>
                      )}
                    </div>
                    <div className="bg-amber-50/70 p-2 rounded-md border border-amber-100/70">
                      <span className="text-[10px] font-bold text-gray-400 block mb-0.5">牛剑导师套餐课时价格</span>
                      <span className="font-black text-yushi-600 block text-[11px]">{course.seniorPrice}</span>
                      {course.seniorOrig && (
                        <span className="text-[10px] text-gray-400 block mt-0.5">{course.seniorOrig}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 表格 2 桌面端：标准数据表格（无划线原价） */}
            <div className="hidden md:block overflow-x-auto rounded-xl border border-yushi-200 shadow-xs">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-yushi-600 text-white text-xs md:text-sm font-bold">
                    <th className="p-3.5 border-r border-yushi-500/30 w-[30%]">课程类别</th>
                    <th className="p-3.5 border-r border-yushi-500/30">标准套餐课时价格</th>
                    <th className="p-3.5">牛剑导师套餐课时价格</th>
                  </tr>
                </thead>
                <tbody className="text-xs md:text-sm text-gray-700 divide-y divide-gray-100 font-medium">
                  {TABLE2_DATA.map((row, idx) => (
                    <tr key={idx} className="hover:bg-yushi-50/30">
                      <td className="p-3.5 border-r border-gray-100 font-bold text-gray-900">{row.name}</td>
                      <td className="p-3.5 border-r border-gray-100">
                        <span className="font-bold text-yushi-600">{row.standardPrice}</span>
                        {row.standardOrig && (
                          <span className="text-gray-400 text-xs ml-1.5">{row.standardOrig}</span>
                        )}
                      </td>
                      <td className="p-3.5">
                        {row.seniorPrice === '—' ? (
                          <span className="text-gray-300 font-mono">—</span>
                        ) : (
                          <>
                            <span className="font-bold text-yushi-600">{row.seniorPrice}</span>
                            {row.seniorOrig && (
                              <span className="text-gray-400 text-xs ml-1.5">{row.seniorOrig}</span>
                            )}
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3 sm:p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-1.5 text-xs md:text-sm text-gray-600 leading-relaxed font-medium">
              <p>
                A-Level及其他国际高中课程体系的学术辅导，将根据具体科目、课程难度及导师等级，按照对应课程标准从专项课程账户中扣除。套餐内课程无需在签约时一次性固定分配。正式开案后，将根据学生的课程体系、选科情况、校内成绩、语言水平、UCAT备考阶段及目标院校要求，动态安排不同课程的使用比例。
              </p>
              <p className="text-yushi-600 font-bold">
                如¥43,800专项课程账户使用完毕，学生可继续按照本套餐对应的课程价格加购课时。
              </p>
            </div>
          </div>
        </section>


        {/* 三、套餐内课程配置 */}
        <section className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-10 border border-yushi-100 shadow-md">
          <div className="flex items-center gap-2.5 mb-3.5 sm:mb-6 pb-2.5 border-b border-gray-100">
            <div className="w-1.5 sm:w-2 h-6 sm:h-7 bg-yushi-500 rounded-full"></div>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
              三、套餐内课程配置
            </h2>
          </div>

          <div className="space-y-3.5 sm:space-y-6 md:space-y-8">
            {/* 1. UCAT/ISAT */}
            <div className="p-3.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-yushi-50/30 border border-yushi-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2.5 sm:mb-4 border-b border-yushi-100 pb-2 sm:pb-3">
                <h3 className="text-base sm:text-lg md:text-xl font-black text-gray-900">1. UCAT/ISAT课程辅导</h3>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs md:text-sm">
                  <div>
                    <span className="text-gray-500 font-bold text-[11px] sm:text-xs">标准导师：</span>
                    <span className="font-black text-yushi-600 text-xs sm:text-sm">¥1,000/小时</span>
                    <span className="text-gray-400 text-[10px] sm:text-xs ml-0.5">（原价¥1,200/小时）</span>
                  </div>
                  <div className="border-l border-yushi-200 pl-2 sm:pl-3">
                    <span className="text-gray-500 font-bold text-[11px] sm:text-xs">牛剑导师：</span>
                    <span className="font-black text-yushi-600 text-xs sm:text-sm">¥1,300/小时</span>
                    <span className="text-gray-400 text-[10px] sm:text-xs ml-0.5">（原价¥1,500/小时）</span>
                  </div>
                </div>
              </div>

              <span className="text-[10px] sm:text-xs font-black uppercase text-yushi-600 block mb-1.5">包含：</span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs md:text-sm text-gray-700 font-medium">
                {[
                  'UCAT标准导师一对一辅导',
                  'UCAT各部分基础方法讲解',
                  '题型分析及答题策略训练',
                  '时间管理及答题速度训练',
                  '阶段性练习及错题分析',
                  '后续UCAT正式备考计划制定'
                ].map((bullet, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <div className="w-1.5 h-1.5 bg-yushi-500 rounded-full mt-1.5 shrink-0"></div>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. IB /Alevel */}
            <div className="p-3.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-yushi-50/30 border border-yushi-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2.5 sm:mb-4 border-b border-yushi-100 pb-2 sm:pb-3">
                <h3 className="text-base sm:text-lg md:text-xl font-black text-gray-900">2. IB /Alevel课程辅导</h3>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs md:text-sm">
                  <div>
                    <span className="text-gray-500 font-bold text-[11px] sm:text-xs">标准导师：</span>
                    <span className="font-black text-yushi-600 text-xs sm:text-sm">¥900/小时</span>
                    <span className="text-gray-400 text-[10px] sm:text-xs ml-0.5">（原价¥1,000/小时）</span>
                  </div>
                  <div className="border-l border-yushi-200 pl-2 sm:pl-3">
                    <span className="text-gray-500 font-bold text-[11px] sm:text-xs">牛剑导师：</span>
                    <span className="font-black text-yushi-600 text-xs sm:text-sm">¥1,200/小时</span>
                    <span className="text-gray-400 text-[10px] sm:text-xs ml-0.5">（原价¥1,300/小时）</span>
                  </div>
                </div>
              </div>

              <span className="text-[10px] sm:text-xs font-black uppercase text-yushi-600 block mb-1.5">包含：</span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs md:text-sm text-gray-700 font-medium">
                {[
                  '生物、物理、化学等医学相关科目辅导',
                  '根据学生实际选科及薄弱科目安排课程',
                  '核心知识点梳理',
                  '校内考试及阶段性测评准备',
                  '学术难点专项讲解',
                  '答题结构及评分标准分析'
                ].map((bullet, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <div className="w-1.5 h-1.5 bg-yushi-500 rounded-full mt-1.5 shrink-0"></div>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. 医学相关竞赛 */}
            <div className="p-3.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-yushi-50/30 border border-yushi-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2.5 sm:mb-4 border-b border-yushi-100 pb-2 sm:pb-3">
                <h3 className="text-base sm:text-lg md:text-xl font-black text-gray-900">3. 医学相关竞赛辅导</h3>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs md:text-sm">
                  <div>
                    <span className="text-gray-500 font-bold text-[11px] sm:text-xs">标准导师：</span>
                    <span className="font-black text-yushi-600 text-xs sm:text-sm">¥950/小时</span>
                    <span className="text-gray-400 text-[10px] sm:text-xs ml-0.5">（原价¥1,000/小时）</span>
                  </div>
                  <div className="border-l border-yushi-200 pl-2 sm:pl-3">
                    <span className="text-gray-500 font-bold text-[11px] sm:text-xs">牛剑导师：</span>
                    <span className="font-black text-yushi-600 text-xs sm:text-sm">¥1,200/小时</span>
                    <span className="text-gray-400 text-[10px] sm:text-xs ml-0.5">（原价¥1,300/小时）</span>
                  </div>
                </div>
              </div>

              <span className="text-[10px] sm:text-xs font-black uppercase text-yushi-600 block mb-1.5">包含：</span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs md:text-sm text-gray-700 font-medium">
                {[
                  '根据学生申请方向及学术基础，评估适合参加的学科竞赛',
                  '提供生物、化学、数学等相关竞赛的一对一辅导',
                  '梳理竞赛核心知识点及重点考查内容',
                  '进行历年真题、典型题型及解题方法训练',
                  '制定分阶段竞赛备考计划',
                  '跟进学生备考进度及阶段性表现',
                  '指导学生整理竞赛经历，为后续医学本科申请积累学术素材'
                ].map((bullet, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <div className="w-1.5 h-1.5 bg-yushi-500 rounded-full mt-1.5 shrink-0"></div>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. IELTS雅思辅导 */}
            <div className="p-3.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-yushi-50/30 border border-yushi-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2.5 sm:mb-4 border-b border-yushi-100 pb-2 sm:pb-3">
                <h3 className="text-base sm:text-lg md:text-xl font-black text-gray-900">4. IELTS雅思辅导</h3>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] sm:text-xs font-bold text-gray-500">套餐会员价：</span>
                  <span className="text-xs sm:text-base font-black text-yushi-600">¥850/2小时</span>
                  <span className="text-[10px] sm:text-xs text-gray-400">（原价¥950/2小时）</span>
                </div>
              </div>

              <span className="text-[10px] sm:text-xs font-black uppercase text-yushi-600 block mb-1.5">包含：</span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs md:text-sm text-gray-700 font-medium">
                {[
                  'IELTS入学水平评估',
                  '根据目标院校要求制定雅思学习计划',
                  '听力题型分析及专项训练',
                  '阅读解题技巧及时间管理训练',
                  'Writing Task 1及Task 2写作辅导',
                  '口语话题准备及表达能力训练',
                  '语法、词汇及语言基础薄弱点提升',
                  '作业批改及阶段性学习反馈',
                  '模拟考试及考试前冲刺辅导'
                ].map((bullet, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <div className="w-1.5 h-1.5 bg-yushi-500 rounded-full mt-1.5 shrink-0"></div>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. 医学本科面试辅导 */}
            <div className="p-3.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-yushi-50/30 border border-yushi-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2.5 sm:mb-4 border-b border-yushi-100 pb-2 sm:pb-3">
                <h3 className="text-base sm:text-lg md:text-xl font-black text-gray-900">5. 医学本科面试辅导</h3>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs md:text-sm">
                  <div>
                    <span className="text-gray-500 font-bold text-[11px] sm:text-xs">标准导师：</span>
                    <span className="font-black text-yushi-600 text-xs sm:text-sm">¥1,880/小时</span>
                    <span className="text-gray-400 text-[10px] sm:text-xs ml-0.5">（原价¥2,000/小时）</span>
                  </div>
                  <div className="border-l border-yushi-200 pl-2 sm:pl-3">
                    <span className="text-gray-500 font-bold text-[11px] sm:text-xs">牛剑导师：</span>
                    <span className="font-black text-yushi-600 text-xs sm:text-sm">¥2,400/小时</span>
                    <span className="text-gray-400 text-[10px] sm:text-xs ml-0.5">（原价¥2,500/小时）</span>
                  </div>
                </div>
              </div>

              <span className="text-[10px] sm:text-xs font-black uppercase text-yushi-600 block mb-1.5">包含：</span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs md:text-sm text-gray-700 font-medium">
                {[
                  'MMI多站式面试及Panel Interview面试形式讲解',
                  '医学动机、个人经历及职业理解梳理',
                  '医学伦理、沟通合作及情景题专项训练',
                  '高频题型分析、答题框架及表达能力提升',
                  '一对一模拟面试、针对性反馈及群内日常答疑'
                ].map((bullet, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <div className="w-1.5 h-1.5 bg-yushi-500 rounded-full mt-1.5 shrink-0"></div>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>


        {/* 五、12个月医学本科月度学业规划 */}
        <section className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-10 border border-yushi-100 shadow-md">
          <div className="flex items-center gap-2.5 mb-3.5 sm:mb-6 pb-2.5 border-b border-gray-100">
            <div className="w-1.5 sm:w-2 h-6 sm:h-7 bg-yushi-500 rounded-full"></div>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
              五、12个月医学本科月度学业规划
            </h2>
          </div>

          <div className="bg-yushi-50 p-3 sm:p-4 rounded-xl border border-yushi-100 mb-3.5 sm:mb-6">
            <p className="text-xs sm:text-sm font-black text-yushi-700">
              套餐服务期内，学生可参加：每月一次正式规划会议，共计 12 次。
            </p>
          </div>

          <div className="space-y-2 sm:space-y-3 mb-3.5 sm:mb-6">
            <h3 className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-yushi-600">会议内容包括：</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2.5">
              {[
                '复盘学生当月学习情况',
                '检查学业进度',
                '分析阶段性成绩及薄弱科目',
                '调整下一阶段课程安排',
                '检查UCAT学习和题库完成情况',
                '规划医学相关活动及背景提升',
                '跟进影子实习、志愿活动、社团及医学阅读',
                '更新英国及澳洲医学申请时间线',
                '安排下一个月的具体执行任务'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-2 sm:p-3 rounded-lg bg-gray-50 border border-gray-100">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-yushi-500 text-white font-black text-[10px] sm:text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <span className="text-xs md:text-sm font-bold text-gray-800">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 sm:p-4 bg-amber-50 rounded-xl border border-amber-200/80 text-xs md:text-sm font-bold text-gray-800">
            每次会议后，学生将获得下一阶段的明确任务及学习重点。
          </div>
        </section>


        {/* 六、UCAT题库及备考资源 */}
        <section className="bg-gradient-to-br from-yushi-600 via-yushi-500 to-amber-600 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-10 text-white shadow-xl border border-yushi-400">
          <div className="flex items-center gap-2.5 mb-3.5 sm:mb-6 pb-2.5 border-b border-white/20">
            <div className="w-1.5 sm:w-2 h-6 sm:h-7 bg-amber-300 rounded-full"></div>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-white">
              六、UCAT题库及备考资源
            </h2>
          </div>

          <p className="text-[11px] sm:text-xs font-black uppercase text-yushi-100 tracking-wider mb-2.5 sm:mb-4">
            套餐学生可获得：
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-3.5 sm:mb-6">
            {[
              'UCAT 8,000+道专项练习题库（纸质版+电子版）',
              'UCAT各部分专项训练题',
              '阶段性练习及模拟测试'
            ].map((res, i) => (
              <div key={i} className="bg-white/15 backdrop-blur-md p-2.5 sm:p-3.5 rounded-xl border border-white/20 flex items-center gap-2">
                <Award size={16} className="text-amber-200 shrink-0" />
                <span className="text-xs md:text-sm font-bold">{res}</span>
              </div>
            ))}
          </div>

          <div className="p-3 sm:p-4 bg-black/15 rounded-xl border border-white/20 text-xs md:text-sm font-medium text-yushi-100">
            题库将在服务周期内向学生开放，用于日常练习、阶段测评及后续UCAT正式考试准备。
          </div>
        </section>


        {/* 七、家长阶段性沟通 */}
        <section className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-10 border border-yushi-100 shadow-md">
          <div className="flex items-center gap-2.5 mb-3.5 sm:mb-6 pb-2.5 border-b border-gray-100">
            <div className="w-1.5 sm:w-2 h-6 sm:h-7 bg-yushi-500 rounded-full"></div>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
              七、家长阶段性沟通
            </h2>
          </div>

          <p className="text-xs md:text-sm font-bold text-gray-700 mb-3">
            服务期内安排季度性阶段家长反馈，汇报：
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
            {[
              '学生学术进展',
              '课程使用情况',
              '医学考试前准备情况',
              '医学申请路径变化',
              '下一阶段重点任务'
            ].map((item, i) => (
              <div key={i} className="p-2.5 sm:p-4 rounded-xl bg-yushi-50/50 border border-yushi-100 flex items-center gap-2 sm:gap-3">
                <Users size={16} className="text-yushi-500 shrink-0" />
                <span className="text-xs md:text-sm font-bold text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </section>


        {/* 八、课时调整规则 & 九、超出套餐课时的加课标准 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-6">
          <div className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 border border-yushi-100 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="text-yushi-500" size={20} />
                <h3 className="text-base sm:text-xl font-black text-gray-900">八、课时调整规则</h3>
              </div>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium">
                套餐内课程将按照学生实际需求进行安排。如学生某一阶段暂时不需要原定课程，可在顾问评估后，对未使用课程金额进行适当调整，用于套餐内其他课程类别。不同课程按照对应套餐会员价进行折算，具体以实际使用课时为准。已经完成或已经预约并进入取消时限的课程，不再进行转换。
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-gray-100 text-[10px] sm:text-[11px] font-bold text-yushi-600">
              按需弹性流转 · 精准保障收益
            </div>
          </div>

          <div className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 border border-yushi-100 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="text-yushi-500" size={20} />
                <h3 className="text-base sm:text-xl font-black text-gray-900">九、超出套餐课时的加课标准</h3>
              </div>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium">
                如套餐内课时使用完毕，学生仍需继续增加课程，可按照本套餐会员价格进行加购：加购课程可以根据学生实际需要按阶段安排，无需重新购买完整课程套餐。
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-gray-100 text-[10px] sm:text-[11px] font-bold text-yushi-600">
              锁定优惠原折加购 · 无需重复购包
            </div>
          </div>
        </section>


        {/* 十、套餐说明 */}
        <section className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-10 border border-yushi-100 shadow-md">
          <div className="flex items-center gap-2.5 mb-3.5 sm:mb-6 pb-2.5 border-b border-gray-100">
            <div className="w-1.5 sm:w-2 h-6 sm:h-7 bg-yushi-500 rounded-full"></div>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
              十、套餐说明
            </h2>
          </div>

          <div className="space-y-2 sm:space-y-3.5">
            {[
              '套餐服务周期为付款及正式开案之日起 12 个月',
              '套餐主要针对学生当前年度的学术提升及医学申请提前规划，不等同于最终申请年度的完整网申服务',
              '正式申请阶段涉及的 UCAS 申请、文书撰写、申请递交、面试强化及完整申请服务，可根据学生后续申请年份另行制定续约方案',
              '套餐不包含考试报名费、学校申请费、第三方平台费用、交通、住宿及影子实习项目费用',
              '未使用课时不得转让给其他学生。课时有效期与 12 个月套餐服务周期保持一致'
            ].map((text, idx) => (
              <div key={idx} className="p-2.5 sm:p-3.5 rounded-xl bg-gray-50 border border-gray-100 flex items-start gap-2.5">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-yushi-100 text-yushi-700 font-extrabold text-[10px] sm:text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-xs md:text-sm font-medium text-gray-700 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </section>


        {/* 十一、套餐核心价值 */}
        <section className="bg-gradient-to-br from-yushi-600 via-yushi-500 to-amber-600 text-white rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-12 shadow-2xl border border-yushi-400">
          <div className="max-w-3xl">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-yushi-100 block mb-1.5">
              十一、套餐核心价值 CORE VALUES
            </span>
            <h2 className="text-xl sm:text-2xl md:text-4xl font-black mb-3 sm:mb-4 tracking-tight text-white">
              建立一套完整的医学本科升学管理体系
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-yushi-50 mb-4 sm:mb-6 leading-relaxed font-medium">
              该计划并非单独购买 UCAT 或 学术课程等考试性课程，而是为学生建立一套完整的医学本科升学管理体系。
            </p>

            <p className="text-[11px] sm:text-xs font-black uppercase text-amber-200 mb-2 sm:mb-3 tracking-wider">
              在 12 个月内，我们将持续跟进学生的：
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-8">
              {[
                '学校学术成绩',
                '竞赛/科研等情况',
                'UCAT/ISAT等准备情况',
                '医学申请竞争力',
                '医学相关经历',
                '英国及澳洲选校方向',
                '后续申请时间线'
              ].map((val, i) => (
                <div key={i} className="p-2 sm:p-3 bg-white/15 backdrop-blur-md rounded-lg sm:rounded-xl border border-white/20 text-xs md:text-sm font-bold flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0"></div>
                  <span>{val}</span>
                </div>
              ))}
            </div>

            <p className="text-xs md:text-sm text-yushi-100 italic leading-relaxed pt-3 sm:pt-4 border-t border-white/20">
              通过每月规划、课程辅导、题库训练及阶段性复盘，帮助学生在正式进入医学本科申请阶段前，提前完成学术、考试及背景方面的系统准备。
            </p>
          </div>
        </section>

      </main>

      {/* Official Brochure Footer */}
      <footer className="mt-10 sm:mt-16 bg-yushi-600 text-white py-8 sm:py-12 px-4 sm:px-6 border-t border-yushi-500">
        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6">
          <div>
            <h3 className="text-xl sm:text-2xl md:text-4xl font-black text-amber-200 tracking-tight mb-1">
              YUSHI (博睿医智)
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-yushi-100 font-medium">
              以医学与心理学为核心，提供覆盖学术成长与职业发展的全程支持
            </p>
          </div>

          <div className="w-16 sm:w-24 h-px bg-yushi-400 mx-auto"></div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs md:text-sm font-bold text-yushi-100">
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-amber-300" />
              <span>国内咨询热线：+86 13162611127</span>
            </div>
            <div className="hidden sm:block text-yushi-300">•</div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-amber-300" />
              <span>英国地区热线：+44 07419735373</span>
            </div>
          </div>


        </div>
      </footer>

    </div>
  );
};

export default App;
