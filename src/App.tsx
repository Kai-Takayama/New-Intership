import { useState, useEffect } from 'react';
import { Download, Mail, ChevronRight, TrendingUp, Shield, Zap, Network, ArrowUp, ChevronDown } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function App() {
  const [activeSection, setActiveSection] = useState('strategy');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [expandedAccordions, setExpandedAccordions] = useState<Set<string>>(new Set());

  const tableOfContents = [
    {
      id: 'strategy',
      title: '业务模式转化',
      subsections: [
        { id: 'strategy-1', title: '"罗布河模式"与权益矿' },
        { id: 'strategy-2', title: '"三国间贸易"与金融闭环' },
      ],
    },
    {
      id: 'industry',
      title: '产业逻辑重估',
      subsections: [
        { id: 'industry-1', title: '三个核心信号' },
        { id: 'industry-2', title: '储能产业发展趋势' },
      ],
    },
    {
      id: 'risk',
      title: '敞口风险对冲',
      subsections: [
        { id: 'risk-1', title: '基差交易逻辑' },
        { id: 'risk-2', title: '主动敞口策略' },
      ],
    },
    {
      id: 'tech',
      title: '交易摩擦削减',
      subsections: [
        { id: 'tech-1', title: 'RWA 技术应用' },
        { id: 'tech-2', title: 'DePIN 物理层' },
      ],
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setScrollProgress(scrollPercent);
      setShowBackToTop(scrollTop > 500);

      const sections = ['strategy', 'industry', 'risk', 'tech'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleAccordion = (id: string) => {
    const newExpanded = new Set(expandedAccordions);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedAccordions(newExpanded);
  };

  const carbonPriceData = [
    { month: '2021Q1', price: 25, marketCap: 120 },
    { month: '2021Q3', price: 45, marketCap: 200 },
    { month: '2022Q1', price: 58, marketCap: 280 },
    { month: '2022Q3', price: 42, marketCap: 180 },
    { month: '2023Q1', price: 15, marketCap: 80 },
    { month: '2023Q3', price: 12, marketCap: 65 },
  ];

  const supplyChainData = [
    { stage: '开采', cost: 15, margin: 8 },
    { stage: '冶炼', cost: 28, margin: 5 },
    { stage: '贸易', cost: 12, margin: 12 },
    { stage: '物流', cost: 8, margin: 3 },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-gray-100">
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 z-50" style={{ width: `${scrollProgress}%` }} />

      <div className="max-w-[1800px] mx-auto px-8 py-20">
        <section className="mb-32">
<div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* 左侧：保留原有的文字与按钮区域 (7列) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h1 className="text-6xl font-bold mb-8 leading-tight tracking-tight">
                大宗商品供应链的<span className="text-blue-400">破局</span>与<span className="text-blue-400">重构</span>
              </h1>
              <p className="text-2xl text-gray-400 mb-12 leading-relaxed">
                从基础单证流转到大宗风控逻辑 —— 厦门国贸新能源业务实习复盘
              </p>
              
              <div className="flex gap-6">
                <a
                  href="/黄浩严_厦门大学经济学_大宗供应链期现业务与风控复盘报告.pdf"
                  download
                  className="px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-sm transition-all duration-300 flex items-center gap-3 group"
                >
                  <Download className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                  下载完整 PDF 报告
                </a>
           <a 
  href="/Resume_Huang_Haoyan.pdf" 
  target="_blank" 
  rel="noopener noreferrer"
  className="px-8 py-4 border border-gray-700 flex items-center gap-2 hover:bg-gray-800 transition-colors" 
>
  <Mail className="w-5 h-5" />
  获取最新简历
</a>
              </div>
            </div>

{/* 右侧：背书照片错位排版区 (5列) */}
            <div className="lg:col-span-5 relative hidden lg:block h-[460px] w-full">
              
              {/* 底层大图：大厦外景 (加高并提升透明度，释放右上角空间) */}
              <img 
                src="/itg-building.jpg" 
                alt="国贸控股总部" 
                className="absolute top-0 right-0 w-[80%] h-[380px] object-cover rounded-xl border border-gray-700 shadow-2xl opacity-80 hover:opacity-100 transition-opacity duration-500 z-0" 
              />
              
              {/* 表层小图：45周年合影 (缩小宽度占比至60%，移至左下角) */}
              <div className="absolute bottom-0 left-0 w-[60%] z-10 p-2 bg-[#0A0A0F]/95 backdrop-blur-xl rounded-xl border border-gray-700 shadow-2xl">
                <img 
                  src="/itg-45.jpg" 
                  alt="45周年庆" 
                  className="w-full h-auto rounded-lg opacity-90 hover:opacity-100 transition-opacity duration-300" 
                />
                <p className="text-[11px] text-gray-400 mt-2 mb-1 text-center tracking-wider leading-tight">
                  依托国贸控股<br/>45周年稳健平台
                </p>
              </div>
              
            </div>
          </div>
        </section>

        <section className="mb-32">
          <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-8">Executive Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#12121A] border border-gray-800 p-8 hover:border-blue-500/50 transition-all duration-300 hover:translate-y-[-4px] group">
              <TrendingUp className="w-10 h-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-4">战略对标</h3>
              <p className="text-gray-400 leading-relaxed">
                对标日本三井物产，通过"权益矿"模式实现外部成本内部化，依托"离岸贸易"建立全球对冲循环
              </p>
            </div>

            <div className="bg-[#12121A] border border-gray-800 p-8 hover:border-blue-500/50 transition-all duration-300 hover:translate-y-[-4px] group">
              <Zap className="w-10 h-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-4">产业重估</h3>
              <p className="text-gray-400 leading-relaxed">
                预判 2026 电改剧变，储能产业从"卷价格"转向"LCOS 度电成本"与动态现货套利策略
              </p>
            </div>

            <div className="bg-[#12121A] border border-gray-800 p-8 hover:border-blue-500/50 transition-all duration-300 hover:translate-y-[-4px] group">
              <Shield className="w-10 h-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-4">风控对冲</h3>
              <p className="text-gray-400 leading-relaxed">
                深度剖析期现结合必要性，巨头企业核心盈利点在于"动态主动敞口"与基差交易
              </p>
             
            </div>

            <div className="bg-[#12121A] border border-gray-800 p-8 hover:border-blue-500/50 transition-all duration-300 hover:translate-y-[-4px] group">
              <Network className="w-10 h-10 text-blue-400 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-4">技术前瞻</h3>
              <p className="text-gray-400 leading-relaxed">
                引入 RWA（真实资产数字化）与物联网（DePIN）技术，抹平传统大宗贸易的信任摩擦与交割成本
              </p>
            </div>
          </div>
        </section>

        <div className="flex gap-8">
          <nav className="hidden lg:block w-72 flex-shrink-0 sticky top-24 h-fit max-h-[calc(100vh-120px)] overflow-y-auto">
            <div className="bg-[#12121A] border border-gray-800 p-6 rounded-sm">
              <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-6">目录导航</h3>
              <ul className="space-y-3 text-sm">
                {tableOfContents.map((section) => (
                  <li key={section.id}>
                    <button
                      onClick={() => scrollToSection(section.id)}
                      className={`flex items-center gap-3 w-full text-left transition-colors py-2 ${
                        activeSection === section.id ? 'text-blue-400' : 'text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      <div
                        className={`w-1 h-6 bg-blue-400 transition-opacity flex-shrink-0 ${
                          activeSection === section.id ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                      <span className="font-medium">{section.title}</span>
                    </button>
                    {activeSection === section.id && (
                      <ul className="ml-4 space-y-2 mt-2">
                        {section.subsections.map((sub) => (
                          <li key={sub.id}>
                            <button
                              onClick={() => scrollToSection(sub.id)}
                              className="text-xs text-gray-500 hover:text-gray-300 transition-colors text-left py-1"
                            >
                              • {sub.title}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <main className="flex-1 max-w-4xl">
            <section id="strategy" className="mb-24 scroll-mt-8">
              <h2 className="text-4xl font-bold mb-8">一、业务模式转化：从传统利差博弈到外部成本内部化</h2>

              <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                大环境下行的经济周期是一个无可避免的话题，类似于国贸这种巨头供应链企业都在面临着同样的问题：资产价值的缩水与重估，传统贸易利差收窄以及数字化智能化下对传统模式的质疑与冲击。
              </p>

              <div className="bg-gradient-to-r from-blue-500/10 to-transparent border-l-4 border-blue-500 p-8 my-8 rounded-sm">
                <p className="text-2xl font-bold text-blue-300">外部成本内部化</p>
                <p className="text-gray-300 mt-2 text-lg leading-relaxed">
                  顶级供应链企业的核心壁垒在于将原始开采成本内化成自身的竞争成本，这非常近似与科斯定理中提到的外部成本内部化。
                </p>
              </div>

              <div className="bg-[#12121A] border border-gray-800 p-6 mb-8 rounded-sm">
                <button
                  onClick={() => toggleAccordion('strategy-accordion-1')}
                  className="flex items-center justify-between w-full text-left hover:bg-[#1A1A28] p-4 -m-4 transition-colors"
                >
                  <div>
                    <h3 id="strategy-1" className="text-xl font-semibold text-blue-300">
                      "罗布河模式"与权益矿
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">权益矿的模式核心解析</p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      expandedAccordions.has('strategy-accordion-1') ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedAccordions.has('strategy-accordion-1') ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="pt-4 px-4 -mx-4 border-t border-gray-700">
                    <p className="text-gray-300 leading-relaxed">
                      三井和力拓开创的"罗布河模式"，通过协商拉扯，三井物产直接拥有矿山 33%的股权。这个权益不仅仅是金融意义上的股权，而是实打实的掌握矿山的开采权，这就是所谓的"权益矿"。权益矿的模式将企业的采购成本从市场价格变为开采成本，极大降低了市场波动的风险，增强了供应链的韧性。
                    </p>
                    <p className="text-gray-400 leading-relaxed mt-4">
                      关键优势：(1) 成本结构优化 - 权益矿模式使企业在穿越大宗商品剧烈波动的周期时，具备了超越单纯贸易商的强大反脆弱性；(2) 定价权获得 - 获得对应比例产品的独家销售权，这意味着手中直接掌握了全球最优质铁矿石的稳定配额；(3) 话语权提升 - 面对下游钢厂时拥有极高的话语权。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#12121A] border border-gray-800 p-6 mb-8 rounded-sm">
                <button
                  onClick={() => toggleAccordion('strategy-accordion-2')}
                  className="flex items-center justify-between w-full text-left hover:bg-[#1A1A28] p-4 -m-4 transition-colors"
                >
                  <div>
                    <h3 id="strategy-2" className="text-xl font-semibold text-blue-300">
                      "三国间贸易"与金融闭环
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">离岸贸易的决策权与风控体系</p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      expandedAccordions.has('strategy-accordion-2') ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedAccordions.has('strategy-accordion-2') ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="pt-4 px-4 -mx-4 border-t border-gray-700">
                    <p className="text-gray-300 leading-relaxed">
                      三井物产同时也打出"三国间贸易""离岸贸易"这套组合拳。以三井物产的一次离岸贸易为例："三井驻伦敦的交易员看到北海布伦特原油价格下跌，同时驻新加坡的交易员发现印尼电厂急需燃料。三井立刻锁定伦敦的货源，租船直接运往印尼。" 这套操作系统的妙处就在于，做出决策的地方不在东京，而是在伦敦，在新加坡。海外平台拥有相当可观的决策权和资金运作权。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#12121A] border border-gray-800 p-8 rounded-sm my-8">
                <h4 className="text-sm uppercase tracking-widest text-gray-500 mb-6">成本结构对比分析</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={supplyChainData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="stage" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1A1A28', border: '1px solid #333' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="cost" fill="#3b82f6" name="成本" />
                    <Bar dataKey="margin" fill="#10b981" name="毛利" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section id="industry" className="mb-24 scroll-mt-8">
              <h2 className="text-4xl font-bold mb-8">二、产业逻辑重估：电改预期下新能源交易的策略化转向</h2>

              <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                进入 2026 年，随着电力系统制度的重构和市场化改革，新能源行业的逻辑有转向之势。2026 年 2 月 11 日，国务院办公厅印发《关于完善全国统一电力市场体系的实施意见》，标志着电改剧变。
              </p>

              <div className="bg-[#12121A] border border-gray-800 p-8 mb-8 rounded-sm">
                <h3 id="industry-1" className="text-2xl font-semibold mb-6">三个核心信号</h3>
                <ul className="space-y-4">
                  <li className="flex gap-4 items-start">
                    <span className="text-blue-400 font-bold text-lg flex-shrink-0">01</span>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">固定分时电价退场，电力彻底回归"商品"属性</h4>
                      <p className="text-gray-400 leading-relaxed">打破固定电价限制，全面铺开电力现货市场，价格迎来高频波动。这将彻底改变传统能源企业依赖政策补贴的商业逻辑。</p>
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="text-blue-400 font-bold text-lg flex-shrink-0">02</span>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">新能源与储能领域的"价值重构"</h4>
                      <p className="text-gray-400 leading-relaxed">从单纯的"卷价格、卷容量"转向拼全生命周期度电成本（LCOS）和动态调配能力。虚拟电厂（VPP）、现货套利、光伏移峰调度等高度市场化的玩法正全面登上牌桌。</p>
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="text-blue-400 font-bold text-lg flex-shrink-0">03</span>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">跨省交易壁垒的打破</h4>
                      <p className="text-gray-400 leading-relaxed">传统靠区域壁垒和信息差的套利模式在消亡，电力资源在全国统一大市场下实现真正的优化配置。</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-blue-500/10 to-transparent border-l-4 border-blue-500 p-8 my-8 rounded-sm">
                <p className="text-2xl font-bold text-blue-300">商业模式转向</p>
                <p className="text-gray-300 mt-2 text-lg leading-relaxed">
                  在此情形下，对贸易模式的重构就显得尤为重要：从卖"组件"转变为卖"模型"/卖"策略"。
                </p>
              </div>

              <div className="bg-[#12121A] border border-gray-800 p-8 rounded-sm my-8">
                <h4 className="text-sm uppercase tracking-widest text-gray-500 mb-6">碳酸锂价格波动与市场容量演变</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={carbonPriceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="month" stroke="#999" />
                    <YAxis yAxisId="left" stroke="#999" />
                    <YAxis yAxisId="right" orientation="right" stroke="#999" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1A1A28', border: '1px solid #333' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="price"
                      stroke="#3b82f6"
                      name="单价 (万元/吨)"
                      strokeWidth={2}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="marketCap"
                      stroke="#10b981"
                      name="市值 (十亿元)"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div id="industry-2" className="bg-[#12121A] border border-gray-800 p-8 rounded-sm">
                <h3 className="text-xl font-semibold text-blue-300 mb-4">储能产业发展趋势</h3>
                <p className="text-gray-300 leading-relaxed">
                  新形势下储能电池可能面临需要一天多次充放电的应用场景。仅凭借购买时的价格高低判断，而忽视整个电池生命周期，将严重低估成本。真正需要纳入考量的是"从买回来、安装、日常运营、维护，一直到报废的所有成本"，而非短时眼前之利。
                </p>
              </div>
            </section>

            <section id="risk" className="mb-24 scroll-mt-8">
              <h2 className="text-4xl font-bold mb-8">三、敞口风险对冲：实体产业视角的期现结合与基差交易</h2>

              <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                对于类似国贸这种巨型大宗商品供应链企业，赚取的从不是单边敞口涨跌的利润，而是"波动"产生的利润。
              </p>

              <div className="bg-gradient-to-br from-orange-500/20 to-transparent border-l-4 border-orange-500 p-8 my-8 rounded-sm">
                <h3 className="text-2xl font-bold text-orange-300 mb-4">家族企业废钢敞口危机</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  回顾 2023 年，宏观经济与黑色系产业链经历了惨烈的下行周期，家族企业因囤积大量废铁难以出手，在价格断崖式下跌中遭遇严重的存货危机。在传统的"囤货待涨"思维下，企业持有庞大现货本质上就是将自身完全暴露在巨大的"裸多头敞口"之中。
                </p>
                <p className="text-gray-400 italic">
                  涉及到品类供应链的企业，第一铁律是生存与风控，因此，通过期货工具锁定单边风险，是参与游戏的前提。
                </p>
              </div>
{/* 黑色系行情终端与风控分析图 */}
<div className="my-10 bg-[#0A0A0F] border border-gray-800 rounded-xl shadow-2xl overflow-hidden">
  {/* 伪终端顶部状态栏 */}
  <div className="bg-gray-900/80 px-4 py-3 border-b border-gray-800 flex justify-between items-center">
    <div className="flex items-center gap-3">
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
      </div>
      <span className="text-xs font-mono text-gray-400 tracking-wider">MARKET DATA / RB9999 DYNAMIC HEDGING</span>
    </div>
    <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
  </div>
  
  {/* 核心行情截图 */}
  <div className="p-1">
    <img
      src="/rb-chart.png"
      alt="螺纹钢期货主连走势与敞口风险"
      className="w-full h-auto opacity-90 hover:opacity-100 transition-opacity duration-300"
    />
  </div>

  {/* 专业业务图注 */}
  <div className="p-5 bg-gray-900/40 border-t border-gray-800">
    <p className="text-sm text-gray-400 border-l-2 border-orange-500 pl-4 leading-relaxed">
      <strong className="text-gray-200">图注：黑色系核心标的（螺纹钢 RB9999）主连 K 线走势复盘。</strong><br />
      在宏观与地产周期共振下，黑色系资产经历了惨烈的单边下行。家族企业在现货端的废钢存货贬值，正是由于缺乏针对此类单边行情的期货套保对冲机制。这构成了我深入供应链巨头研究“期现结合”最原始的产业驱动力。
    </p>
  </div>
</div>
              <div className="bg-[#12121A] border border-gray-800 p-6 mb-8 rounded-sm">
                <button
                  onClick={() => toggleAccordion('risk-accordion-1')}
                  className="flex items-center justify-between w-full text-left hover:bg-[#1A1A28] p-4 -m-4 transition-colors"
                >
                  <div>
                    <h3 id="risk-1" className="text-xl font-semibold text-blue-300">
                      赚取确定性基差利润
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">现期错位与套保逻辑</p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      expandedAccordions.has('risk-accordion-1') ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedAccordions.has('risk-accordion-1') ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="pt-4 px-4 -mx-4 border-t border-gray-700">
                    <p className="text-gray-300 leading-relaxed mb-3">
                      在碳酸锂这种剧烈波动的市场中，现货市场与期货市场往往会出现步调不一致的错位。而基差就会在情绪的波动下走向非理性的收敛和走扩。放在业务场景中会更好理解：
                    </p>
                    <p className="text-gray-400 leading-relaxed mb-3">
                      假设当前现货端电池厂存在"去库存"的压力，需求冰封，现货价格持续走低；但在期货端，市场资金或预期支撑维持相对高位，存在远期升水。此时，利用现货渠道优势低价吸纳产业库存，同步在期货市场卖出高价的远期空单建立对冲头寸。在期现两端完成方向相反、数量相等的锁单操作。
                    </p>
                    <p className="text-gray-400 leading-relaxed">
                      企业赚取的，是剥离了单边风险后的"确定性基差利润"，以及在此期间提供仓储、物流和资金垫付的服务溢价。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#12121A] border border-gray-800 p-6 rounded-sm">
                <button
                  onClick={() => toggleAccordion('risk-accordion-2')}
                  className="flex items-center justify-between w-full text-left hover:bg-[#1A1A28] p-4 -m-4 transition-colors"
                >
                  <div>
                    <h3 id="risk-2" className="text-xl font-semibold text-blue-300">
                      主动敞口带来超额收益
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">套保比例与研究能力转化</p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      expandedAccordions.has('risk-accordion-2') ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedAccordions.has('risk-accordion-2') ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="pt-4 px-4 -mx-4 border-t border-gray-700">
                    <p className="text-gray-300 leading-relaxed mb-3">
                      这是绝对理想化的基差交易构想，最稳定，最严苛，也最机械。既然套保能锁定利润，那优秀的供应链企业和普通的供应链企业，差距究竟在哪？
                    </p>
                    <p className="text-gray-400 leading-relaxed">
                      差距在于"主动敞口"能开到多大。若只进行百分之百比率的套保，能获得的收益相比于交割的金额会显得微乎其微。但如果说，基于公司良好的风控管理和稳健的基本面分析，主动暴露一些敞口，同时量化能接受的最大回撤，那么完全置于宏观市场运作中的非套保货品，可能就会取得超额的收益。普通企业为了套保而套保，沦为赚取微薄通道费的工具人；而巨型企业则依托强大的基本面研究，通过精准调控"套保比例"，将研究能力变现为主动敞口带来的超额收益。
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="tech" className="mb-24 scroll-mt-8">
              <h2 className="text-4xl font-bold mb-8">四、交易摩擦削减：大宗现货资产数字化（RWA）的应用前瞻</h2>

              <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                在一单业务的过程中，主体众多：买方，卖方，上游，下游，公司，银行，物流，甚至还有港口和仓库。货物的运转，有时候光靠一纸合约，效力不足。这就让我们意识到一个关键因素：信任成本的摩擦。
              </p>

              <div className="bg-gradient-to-r from-purple-500/10 to-transparent border-l-4 border-purple-500 p-8 my-8 rounded-sm">
                <p className="text-2xl font-bold text-purple-300">用酒精和胃确立信任</p>
                <p className="text-gray-300 mt-2 text-lg leading-relaxed">
                  业务应酬中的酒局存在的意义正是在"用酒精和胃确立信任"。但真实由风险产生的信用成本依旧存在，只是被酒局粉饰的可以接受。
                </p>
              </div>

              <div className="bg-[#12121A] border border-gray-800 p-6 mb-8 rounded-sm">
                <button
                  onClick={() => toggleAccordion('tech-accordion-1')}
                  className="flex items-center justify-between w-full text-left hover:bg-[#1A1A28] p-4 -m-4 transition-colors"
                >
                  <div>
                    <h3 id="tech-1" className="text-xl font-semibold text-blue-300">
                      RWA 技术：实现资产数字化
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">区块链与现实资产的结合</p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      expandedAccordions.has('tech-accordion-1') ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedAccordions.has('tech-accordion-1') ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="pt-4 px-4 -mx-4 border-t border-gray-700">
                    <p className="text-gray-300 leading-relaxed mb-3">
                      RWA（Real World Asset 真实资产代币化）的目的在于基于区块链技术，将物理世界流动性极差、笨重的商品和物件 1：1 映射到链上世界，形成独一无二且不可篡改的数字凭证。
                    </p>
                    <p className="text-gray-400 leading-relaxed mb-3">
                      从数据层面：提单的流转不再需要漫长的跨国快递和银行审单，货权的转移变成了链上的一次"转账"。结合智能合约，当系统确认货权 Token 转移的瞬间，即可自动、强制地完成资金的清算与拨付。几秒钟内即可完成绝对确权，彻底消灭"粮草先行，兵马未至"的货和货权的分离而产生的高昂摩擦成本。
                    </p>
                  </div>
                </div>
              </div>
<div className="my-12 w-full bg-gray-900/40 p-5 rounded-xl border border-gray-800">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {/* 左侧大图：港口宏观远景 */}
    <div className="md:col-span-2">
      <img 
        src="/port.jpg" 
        alt="泉州石湖港全景" 
        className="w-full h-full min-h-[300px] object-cover rounded-lg shadow-xl opacity-90 hover:opacity-100 transition-opacity duration-300" 
      />
    </div>
    
    {/* 右侧上下小图：标牌与防雨布痛点 */}
    <div className="flex flex-col gap-4">
      <img 
        src="/sign.jpg" 
        alt="厦门国贸收货标牌" 
        className="w-full h-48 object-cover rounded-lg shadow-xl opacity-90 hover:opacity-100 transition-opacity duration-300" 
      />
      <img 
        src="/net.jpg" 
        alt="防雨布破损细节" 
        className="w-full h-48 object-cover rounded-lg shadow-xl opacity-90 hover:opacity-100 transition-opacity duration-300" 
      />
    </div>
  </div>

  {/* 专业图注 */}
  <p className="mt-5 text-sm text-gray-400 border-l-2 border-blue-500 pl-4 leading-relaxed">
    <strong className="text-gray-200">图注：泉州石湖港 锂辉石（碳酸锂上游核心原矿）实地盘库现场。</strong><br />
    大宗商品的真实交割不仅存在于链上与单证中，更在于防雨布下每一吨粗糙的现货。物理世界的极度笨重与防偷漏痛点，正是驱动物联网（DePIN）与资产数字化在供应链行业落地的根本逻辑。（摄于 2026 年 2 月）
  </p>
</div>
              <div className="bg-[#12121A] border border-gray-800 p-6 rounded-sm">
                <button
                  onClick={() => toggleAccordion('tech-accordion-2')}
                  className="flex items-center justify-between w-full text-left hover:bg-[#1A1A28] p-4 -m-4 transition-colors"
                >
                  <div>
                    <h3 id="tech-2" className="text-xl font-semibold text-blue-300">
                      DePIN 技术：物理层的信息确权
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">去中心化物理基础设施网络</p>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      expandedAccordions.has('tech-accordion-2') ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedAccordions.has('tech-accordion-2') ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="pt-4 px-4 -mx-4 border-t border-gray-700">
                    <p className="text-gray-300 leading-relaxed mb-3">
                      从现实层面来说，这项技术在于，将物流网络和仓储节点结合，在货物运输和入库环节接入物联网传感器（智能摄像头，热量监测，重量测度）。货物的重量、位置、温度等物理状态直接上链。
                    </p>
                    <p className="text-gray-400 leading-relaxed">
                      在这种机制下，信用不来自人的肉眼，而是由冰冷但绝对客观的物理节点数据来背书。当未来技术完备且成本低廉的物理基础设施得到建立后，大量无谓的差旅费、成本费都能被大幅覆盖，这将为公司实现极大的降本增效，构建全新的数字护城河。
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-gradient-to-r from-blue-500/10 to-transparent border-l-4 border-blue-500 p-8 my-12 rounded-sm">
              <p className="text-2xl font-bold text-blue-300 mb-4">价值交换永远作为标的</p>
              <p className="text-gray-300 mt-2 leading-relaxed">
                公司的业务部门实质上就是面向 B 端的大公司销售，区别于 C 端对流量与眼球的博取，我们的业务模式更倾向于专业的基本面素养、敏锐的行业洞察以及对于人性的洞悉。价值交换永远作为标的被放在谈判桌上，不可脱离贴近产业一线的务实作风与灵活手腕，但同时也不可本末倒置，卓越的眼光和迭代的思想，才是真正能建立长协合作的基础所在。
              </p>
            </section>
          </main>
        </div>
      </div>

      <footer className="border-t border-gray-800 bg-[#12121A]">
        <div className="max-w-[1600px] mx-auto px-8 py-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-2">黄浩严</h3>
              <p className="text-gray-400 mb-1">厦门大学 · 经济学专业</p>
              <p className="text-gray-500 text-sm">厦门国贸新能源部门 实习生</p>
            </div>
            <button className="flex items-center gap-3 px-6 py-3 border border-gray-700 hover:border-blue-500 text-gray-300 hover:text-blue-400 transition-all duration-300 rounded-sm">
              <Mail className="w-5 h-5" />
              联系我
            </button>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-600 text-sm">
            © 2026 供应链产业研究报告 · 仅供学术交流
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110 z-40"
          aria-label="返回顶部"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

export default App;
