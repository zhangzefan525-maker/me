"use client";

import { useState } from "react";
import Image from "next/image";
import { Rocket, FileText, TrendingUp, ExternalLink, ImageIcon, BookOpen, BrainCircuit, Sparkles, Bot } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const projects = [
  {
    id: "literature",
    title: "文学可视化 AI 分析 SaaS 平台",
    tags: ["SaaS", "AI", "MVP"],
    description: "打造零代码、一键式文本分析与可视化 SaaS 平台，帮助非技术用户快速定位叙事节奏突变点、作者风格漂移。",
    link: {
      demo: "https://literature-saas-web.onrender.com/visualization",
      upload: "https://literature-saas-zf.streamlit.app/"
    },
    prototypeImage: null,
    prd: {
      overview: "高校文科研究员、文学院学生等非技术用户在进行计量风格学分析时，需依赖 Python 脚本、专业统计工具完成文本处理，存在技术门槛高、分析流程分散、结果不直观等痛点。本项目旨在打造零代码、一键式文本分析与可视化 SaaS 平台。",
      background: "现有工具难以满足「文本清洗—指标计算—可视化—片段回看—多文本对比」的完整链路需求。",
      target: "高校文科研究员、文学院学生、语言学研究人员、创意写作爱好者",
      successMetrics: [
        "用户从上传到生成报告的平均时间 < 3 分钟",
        "热力图下钻功能使用率 > 60%",
        "测试用户满意度 ≥ 4.5 / 5",
        "非技术用户独立完成分析流程比例 ≥ 80%",
        "100 万字文本处理时间 ≤ 10 秒"
      ],
      painPoints: [
        "工具门槛高：依赖编程脚本、参数配置与数据清洗，非技术用户难以独立完成",
        "结果不直观：指标计算后，难以将数值变化与具体文本片段建立关联",
        "对比分析成本高：多部作品横向比较需重复处理，缺乏统一视图",
        "研究输出割裂：分析图表、原文证据、结论整理分散在不同工具"
      ],
      mvpScope: {
        included: [
          "文本上传（txt/pdf ≤ 200MB）与基础清洗",
          "滑动窗口切片分析（500 字窗口，90% 重叠率）",
          "文学指纹热力图展示与多指标切换",
          "点击下钻查看原文片段、高频词与指标数值",
          "2–4 本文本并排对比与 PCA 降维聚类图",
          "自动化 PDF 报告生成与导出"
        ],
        excluded: [
          "OCR 扫描识别",
          "用户协作批注",
          "在线论文写作辅助",
          "风格迁移/作者识别等复杂模型"
        ]
      },
      workflow: "用户上传 txt/pdf → 系统滑动窗口切片 → 数据清洗 → NLP 指标计算 → 热力图渲染 + 高频词云生成 → 用户下钻查看原文片段 → 多文本并排对比 → 自动生成 PDF 报告",
      features: {
        fileUpload: {
          title: "文件上传模块",
          specs: [
            "支持格式：txt、pdf（≤200MB）",
            "非 txt/pdf 格式 → 弹窗提示「请上传 txt 或 pdf 文件」",
            "文件过大 → 提示「文件超过 200MB，请拆分后上传」",
            "上传中断 → 显示进度条，支持断点续传",
            "并发限制：同时最多处理 4 个文件"
          ]
        },
        heatmap: {
          title: "文学指纹热力图",
          specs: [
            "二维像素热力图，X 轴为切片序号，Y 轴为指标值",
            "采用 RdBu 双极色谱：蓝色表示句长偏长/词汇复杂，红色表示句长偏短/词汇简单",
            "鼠标悬停显示该切片的指标数值",
            "点击色块，右侧抽屉展开显示原文片段（前后各 50 字）、Top5 高频词、指标数值"
          ]
        },
        comparison: {
          title: "多书对比与诊断报告",
          specs: [
            "支持同时选择 2~4 本书并排展示热力图",
            "同步显示 PCA 降维聚类图（展示风格相似性）",
            "自动生成 PDF 报告，包含：各文本均值指标对比表、PCA 降维聚类图、异常段落列表"
          ]
        }
      },
      myRole: "产品负责人。明确目标用户与核心使用场景，梳理非技术用户的完整分析链路需求。将脚本化分析流程重构为低门槛 SaaS 工作流。设计滑动窗口切片、热力图、下钻交互、多文本对比等核心方案。输出高保真原型与标准化 PRD，定义验收标准与数据指标。",
      deliverables: "PRD、Figma 高保真原型、用户流程图、功能结构图、报告导出模板、异常场景处理清单、测试用户反馈分析报告"
    },
    value: "用户从上传到生成报告平均时间 < 3 分钟，非技术用户独立完成分析流程比例 ≥ 80%。"
  },
  {
    id: "medical",
    title: "医疗领域高可靠性 AI 智能问答助手 MediRAG",
    tags: ["RAG", "Healthcare", "Enterprise"],
    description: "构建「零幻觉、可溯源、高可靠」的医疗辅助问答助手，通过混合检索策略与交互设计，实现 100% 结果可溯源。",
    link: "",
    prototypeImage: "/prototypes/medical/医疗.jpg",
    prd: {
      overview: "医疗场景属于「零容错」高风险场景，通用大模型在医疗垂类易产生事实性幻觉。基层临床医生、医学生需快速检索最新临床指南与罕见病用药禁忌，但缺乏时间查阅海量全英文献。本项目旨在构建零幻觉、可溯源的医疗辅助问答助手。",
      background: "通用大模型在医疗垂类易产生事实性幻觉（伪造用药指南、编造文献），导致临床信任度极低，存在重大合规风险。",
      target: "基层临床医生、全科医生、医学生、医学实习生、护理人员",
      successMetrics: [
        "事实性幻觉率 ≤ 5%（通过 200 条测试集人工评测）",
        "用户引用点击率 > 70%",
        "单次诊断信息核验耗时缩短 ≥ 40%",
        "检索低置信问题拦截率 ≥ 90%",
        "高风险问题 Fallback 覆盖率 100%"
      ],
      painPoints: [
        "大模型易生成貌似合理但缺少证据的内容，事实性幻觉风险高",
        "用户难以判断回答依据来源，无法验证信息真实性",
        "医疗信息更新快，仅依赖模型参数易导致知识过时",
        "检索结果不足时，模型可能强行作答，带来高风险"
      ],
      mvpScope: {
        included: [
          "医疗问答输入与问题规范化处理",
          "双路混合检索（BM25 + BioBERT）与 Cross-Encoder 重排序",
          "带引用角标的约束性生成回答",
          "引用侧边栏（展示文献原文、来源链接、高亮依据）",
          "低置信度 Fallback 拒答机制",
          "知识库管理员上传更新功能（支持 PDF 格式）"
        ],
        excluded: [
          "个性化诊疗建议生成",
          "多轮病程管理",
          "医患档案系统接入",
          "处方或诊断级自动决策",
          "多语言问答支持"
        ]
      },
      workflow: "用户输入病理/药理查询 → 系统问题改写与规范化 → 双路检索（BM25 + BioBERT）→ Cross-Encoder 重排序筛选 Top5 → Llama-3 约束式生成 → 用户点击角标查看溯源 → 低置信时触发 Fallback 拒答",
      features: {
        tracing: {
          title: "强溯源对话界面",
          specs: [
            "AI 生成的所有医学断言必须强制包含蓝色可点击的引用角标（如[1]）",
            "角标与 Top5 权威文献一一对应，每条回答至少附带 1 处可验证来源",
            "点击角标后，屏幕右侧滑出溯源侧边栏，展示文献标题、期刊名称、发表年份、PubMed 链接",
            "高亮标注 AI 依据的原始句子（黄色背景）",
            "回答顶部显示「本内容仅为医疗知识参考，不构成诊疗建议，请遵医嘱」"
          ]
        },
        retrieval: {
          title: "混合检索与边界约束",
          specs: [
            "双路召回：BM25 精准匹配医学专有名词 + BioBERT 捕捉语义相似性",
            "对召回的 50 篇文献用 Cross-Encoder 打分，筛选 Top5 权威文献",
            "当 Top5 最高匹配分 < 0.7 时，系统不生成回答，输出拒答提示",
            "严禁模型动用内部参数生成无依据回答，高风险场景直接触发拒答并引导就医"
          ]
        },
        knowledgeBase: {
          title: "知识库管理后台",
          specs: [
            "支持管理员上传最新临床指南、期刊论文（PDF 格式）",
            "系统自动解析文本并向量化存储，无需重新训练模型",
            "支持按文献类型、发表时间、疾病领域分类管理",
            "支持知识库检索效果监控，统计高频查询未命中场景"
          ]
        }
      },
      myRole: "AI 产品经理。定义「高可靠、可溯源」的产品核心目标，确立「拒答为能力而非失败」的产品原则。设计混合检索、约束式生成、引用溯源、Fallback 拒答等核心机制。参与 Prompt 策略优化与 Bad Case 分析。制定效果评估指标与测试方案。",
      deliverables: "PRD、Figma 高保真原型、问答流程图、Bad Case 分类表、风险场景清单、评测指标方案、知识库管理规则文档"
    },
    value: "事实性幻觉率 ≤ 5%，用户引用点击率 > 70%，单次诊断信息核验耗时缩短 ≥ 40%。"
  },
  {
    id: "campus",
    title: "天津大学全角色校园生活服务平台",
    tags: ["B-end", "State Machine", "985"],
    description: "重构校园卡系统底层状态机与核心交易链路，实现挂失、补卡、对账的全链路自动化闭环。",
    link: "https://campus-card-settlement-admin.onrender.com/",
    prototypeImage: "/prototypes/campus/财务.jpg",
    prd: {
      overview: "原校园卡系统业务流割裂，涉及学生、商户、财务、管理员等多角色，存在挂失补卡流程断裂、状态流转不清晰、财务手工对账耗时过长等问题。本项目旨在重构系统底层状态机与核心交易链路，实现全链路自动化闭环。",
      background: "网络异常导致重复扣款/单边账、多角色权限边界不清，影响校园支付体验与财务管理效率。",
      target: "全体在校师生、行政管理人员、后勤服务人员",
      successMetrics: [
        "商户对账人工介入耗时缩短 ≥ 60%",
        "异常交易自动处理率 ≥ 90%",
        "用户挂失响应时间 ≤ 3 秒",
        "支付成功率 ≥ 99.9%",
        "三库对账差异率 ≤ 0.01%"
      ],
      painPoints: [
        "挂失、补卡、注销流程断裂，状态流转不清晰，资金冻结不及时",
        "对账依赖人工核对系统交易库、第三方支付网关流水、商户 POS 流水，效率低且易遗漏",
        "网络波动、重复提交支付请求、支付超时等场景易导致重复扣款、单边账",
        "多角色权限边界不清，易出现误操作",
        "异常订单追溯困难，缺乏完整的日志与处理链路"
      ],
      mvpScope: {
        included: [
          "校园卡挂失/补卡/注销状态机重构",
          "自动化对账流程（三方流水比对）",
          "单边账、重复扣款、支付超时等异常场景处理机制",
          "RBAC 权限模型设计（角色隔离与权限控制）",
          "异常订单日志与追溯功能"
        ],
        excluded: [
          "全量校园生活服务扩展（如校园缴费、活动报名）",
          "商户营销系统（如优惠券、满减活动）",
          "用户积分体系",
          "外部支付生态深度打通（如支付宝/微信支付原生功能集成）"
        ]
      },
      workflow: "状态机流转：正常 → 紧急挂失（3秒内冻结）→ 【找回+验证密码 → 恢复正常】/ 【确认丢失+缴纳补卡费 → 已注销 → 新卡激活】",
      features: {
        stateMachine: {
          title: "挂失与补卡闭环逻辑",
          specs: [
            "状态机流转：正常 → 已挂失 → 【分支1：找回卡片+验证密码 → 正常】/ 【分支2：确认丢失+缴纳补卡费 → 已注销 → 新卡激活】",
            "挂失后 3 秒内冻结卡片消费与转账功能，防止资损",
            "补卡费用支付失败时，挂失状态保持不变，不创建新卡",
            "注销流程全程可审计，保留操作日志与余额变更记录"
          ]
        },
        reconciliation: {
          title: "自动化对账机制",
          specs: [
            "触发时间：每日凌晨 2:00 自动执行",
            "比对源：系统交易库 vs 第三方支付网关流水 vs 商户 POS 流水",
            "三方完全匹配 → 标记为「已平账」",
            "金额不符/单边账/状态不一致 → 推送至财务管理员后台",
            "延迟到账订单 → 自动轮询（最多 3 次），仍未匹配则标记异常"
          ]
        },
        errorPrevention: {
          title: "充值与消费防错机制",
          specs: [
            "并发支付处理：系统生成唯一订单号，通过幂等处理防止重复扣款",
            "网络超时处理：订单状态设为「pending」，触发事务重试机制（最多 3 次，每次间隔 5 秒）",
            "3 次重试失败后，订单变为「failed」，自动触发资金原路退回",
            "所有关键操作均记录日志，保留 3 年，便于追溯"
          ]
        }
      },
      myRole: "产品策划（全链路）。梳理学生、商户、财务、管理员多角色需求，用 Kano 模型进行优先级排序。重构挂失/补卡/对账的核心业务流程，绘制跨角色泳道图与状态机图。设计异常场景处理机制与 RBAC 权限模型。输出标准化 PRD 与高保真原型，明确验收标准与数据指标。",
      deliverables: "PRD、Figma 高保真原型、业务流程图、状态机图、权限矩阵表、异常场景清单、验收标准文档、灰度测试报告"
    },
    value: "商户对账人工介入耗时缩短 ≥ 60%，异常交易自动处理率 ≥ 90%，支付成功率 ≥ 99.9%。"
  }
];

const sidebarItems = [
  { id: "intro", label: "个人简介", icon: BookOpen },
  { id: "literature", label: "项目一：文学可视化", icon: Rocket },
  { id: "medical", label: "项目二：医疗问答", icon: Bot },
  { id: "campus", label: "项目三：校园平台", icon: BrainCircuit },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("intro");
  const [activeTab, setActiveTab] = useState("prd");

  const currentProject = projects.find(p => p.id === activeSection);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* 左侧边栏 */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col fixed h-full">
        {/* Logo/Name */}
        <div className="p-6 border-b border-slate-200">
          <h1 className="text-xl font-bold text-slate-900">
            张泽凡 <span className="text-corporate">Zefan</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">产品经理实习生</p>
          <p className="text-xs text-slate-400 mt-0.5">天津大学 · 计算机科学与技术</p>
        </div>

        {/* 导航列表 */}
        <nav className="flex-1 p-4 space-y-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const projectCount = projects.findIndex(p => p.id === item.id);
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setActiveTab("prd");
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                  isActive 
                    ? "bg-corporate/10 text-corporate font-medium" 
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
                {projectCount >= 0 && (
                  <Badge variant={isActive ? "corporate" : "outline"} className="ml-auto text-xs">
                    {projectCount + 1}
                  </Badge>
                )}
              </button>
            );
          })}
        </nav>

        {/* 底部联系信息 */}
        <div className="p-4 border-t border-slate-200">
          <div className="space-y-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3" />
              <span>复杂信息降维</span>
            </div>
            <div className="flex items-center gap-2">
              <Bot className="w-3 h-3" />
              <span>RAG 与 LLM 应用</span>
            </div>
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-3 h-3" />
              <span>B端中后台设计</span>
            </div>
          </div>
        </div>
      </aside>

      {/* 右侧内容区 */}
      <main className="flex-1 ml-72">
        {activeSection === "intro" ? (
          /* 个人简介页面 */
          <div className="p-12 max-w-4xl">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">关于我</h2>
            
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>自我介绍</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-slate-600">
                <p>
                  具备扎实的底层技术逻辑，深谙大语言模型与 RAG 架构边界。擅长把复杂的概率性技术转化为稳定可靠的商业产品方案。
                </p>
                <p>
                  拥有 <span className="font-bold text-corporate">3 个 0-1 产品项目全链路落地经验</span>，熟练掌握需求拆解、Figma 高保真原型设计与 MVP 敏捷交付。
                </p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">核心能力</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-corporate mt-0.5" />
                      <span>复杂信息降维与结构化呈现</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Bot className="w-4 h-4 text-corporate mt-0.5" />
                      <span>RAG 与 LLM 应用产品设计</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <BrainCircuit className="w-4 h-4 text-corporate mt-0.5" />
                      <span>B 端中后台系统设计</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">教育背景</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p className="font-medium text-slate-900">天津大学</p>
                    <p className="text-slate-600">计算机科学与技术 · 985 工程</p>
                    <p className="text-slate-500">2022 - 2026</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : currentProject ? (
          /* 项目详情页面 */
          <div className="p-12">
            {/* 项目头部 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                {currentProject.tags.map((tag, i) => (
                  <Badge key={i} variant="corporate">{tag}</Badge>
                ))}
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">{currentProject.title}</h2>
              <p className="text-slate-600">{currentProject.description}</p>
              
              {/* 外部链接按钮 */}
              {typeof currentProject.link === 'object' ? (
                <div className="flex gap-3 mt-4">
                  <Button asChild className="bg-corporate hover:bg-corporate/90">
                    <a href={currentProject.link.upload} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      体验上传功能
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={currentProject.link.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      体验可视化
                    </a>
                  </Button>
                </div>
              ) : currentProject.link ? (
                <Button asChild className="mt-4 bg-corporate hover:bg-corporate/90">
                  <a href={currentProject.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    访问项目
                  </a>
                </Button>
              ) : null}
            </div>

            {/* 标签页切换 */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className={`grid w-full ${currentProject.prototypeImage ? 'grid-cols-3' : 'grid-cols-2'} max-w-2xl`}>
                <TabsTrigger value="prd">
                  <FileText className="w-4 h-4 mr-2" />
                  核心 PRD
                </TabsTrigger>
                {currentProject.prototypeImage ? (
                  <TabsTrigger value="prototype">
                    <Rocket className="w-4 h-4 mr-2" />
                    交互与原型
                  </TabsTrigger>
                ) : null}
                <TabsTrigger value="value">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  业务价值
                </TabsTrigger>
              </TabsList>

              {/* PRD 详细内容 */}
              <TabsContent value="prd" className="space-y-6">
                {/* 项目概述 */}
                <Card>
                  <CardHeader>
                    <CardTitle>📋 项目概述</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-slate-600">{currentProject.prd.overview}</p>
                    {currentProject.prd.background && (
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-medium text-slate-900 mb-2">背景补充</h4>
                        <p className="text-slate-600 text-sm">{currentProject.prd.background}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* 目标用户 */}
                <Card>
                  <CardHeader>
                    <CardTitle>🎯 目标用户</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600">{currentProject.prd.target}</p>
                  </CardContent>
                </Card>

                {/* 成功指标 */}
                <Card>
                  <CardHeader>
                    <CardTitle>📊 成功指标</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {currentProject.prd.successMetrics.map((metric, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                          <span className="w-2 h-2 rounded-full bg-corporate mt-1.5 flex-shrink-0"></span>
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* 核心痛点 */}
                <Card>
                  <CardHeader>
                    <CardTitle>💡 核心痛点</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {currentProject.prd.painPoints.map((pain, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 text-red-600 text-xs font-medium flex items-center justify-center">
                            {i + 1}
                          </span>
                          <span>{pain}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* MVP 范围 */}
                <Card>
                  <CardHeader>
                    <CardTitle>📦 MVP 范围</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2 text-sm">✅ 本期纳入</h4>
                      <ul className="space-y-1.5">
                        {currentProject.prd.mvpScope.included.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                            <span className="text-green-500 mt-0.5">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2 text-sm">⏸ 暂不纳入</h4>
                      <ul className="space-y-1.5">
                        {currentProject.prd.mvpScope.excluded.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                            <span className="mt-0.5">-</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* 核心业务流程 */}
                <Card>
                  <CardHeader>
                    <CardTitle>🔄 核心业务流程</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-slate-700 text-sm leading-relaxed">
                        {currentProject.prd.workflow}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* 功能详细说明 */}
                <Card>
                  <CardHeader>
                    <CardTitle>⚙️ 功能详细说明</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {Object.entries(currentProject.prd.features).map(([key, feature]) => (
                      <div key={key} className="border-l-2 border-corporate/20 pl-4">
                        <h4 className="font-medium text-slate-900 mb-3">{feature.title}</h4>
                        <ul className="space-y-2">
                          {feature.specs.map((spec: any, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                              <span className="text-corporate mt-0.5">•</span>
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* 我的角色 */}
                <Card>
                  <CardHeader>
                    <CardTitle>👤 我的角色与产出</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-corporate/5 rounded-lg p-4">
                      <p className="text-slate-700 font-medium mb-2">{currentProject.prd.myRole}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900 mb-2 text-sm">产出物</h4>
                      <p className="text-slate-600 text-sm">{currentProject.prd.deliverables}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* 原型图展示 */}
              {currentProject.prototypeImage && (
                <TabsContent value="prototype">
                  <Card>
                    <CardHeader>
                      <CardTitle>🎨 交互原型</CardTitle>
                      <CardDescription>
                        Figma 高保真原型设计
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="relative w-full rounded-xl overflow-hidden border border-slate-200">
                        <img 
                          src={currentProject.prototypeImage} 
                          alt={`${currentProject.title} 原型图`}
                          className="w-full h-auto"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              )}

              {/* 业务价值 */}
              <TabsContent value="value">
                <Card>
                  <CardHeader>
                    <CardTitle>📈 业务成果</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-corporate/5 rounded-xl p-6">
                      <p className="text-lg text-slate-700 font-medium">
                        {currentProject.value}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        ) : null}
      </main>
    </div>
  );
}
