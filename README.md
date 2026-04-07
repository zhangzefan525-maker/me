# 张泽凡 (Zefan Zhang) - 个人作品集

> 产品经理实习生 | 天津大学 985 计算机科学与技术

## 项目简介

这是一个专业的个人作品集网站，展示 AI 产品经理的项目经验与专业技能。网站采用现代化的左侧边栏 + 右侧内容布局设计，为招聘方和技术管理者提供直观的了解窗口。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Next.js 15.3.0 (App Router) |
| UI 库 | React 19, Tailwind CSS |
| 组件 | Radix UI, shadcn/ui |
| 图标 | Lucide React |
| 语言 | TypeScript |

## 项目结构

```
个人前端/
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页（主页面）
├── components/             # React 组件
│   ├── hero.tsx          # Hero 区域
│   └── ui/               # UI 组件库
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       └── tabs.tsx
├── content/               # 项目内容
│   └── projects/         # PRD 文档（Markdown 格式）
├── prd-documents/         # PRD 原始文档
│   └── README.md         # 使用说明
├── lib/                    # 工具函数
│   └── utils.ts          # className 合并工具
├── public/                # 静态资源
│   └── prototypes/       # 原型图存放目录
├── package.json           # 项目依赖
├── tailwind.config.ts     # Tailwind 配置
├── tsconfig.json          # TypeScript 配置
├── SPEC.md               # 项目规范文档
└── README.md            # 项目说明文档
```

## 功能特性

### 🎯 左侧边栏导航
- 个人简介入口
- 三个项目快速导航
- 核心技能展示

### 📂 项目详情页
展示 3 个完整的 0-1 产品项目，每个项目包含：

#### 项目一：文学可视化 AI 分析 SaaS 平台
- **标签**: SaaS, AI, MVP
- **链接**: 
  - [体验上传功能](https://literature-saas-zf.streamlit.app/)
  - [体验可视化](https://literature-saas-web.onrender.com/visualization)

#### 项目二：医疗领域高可靠性 AI 智能问答助手
- **标签**: RAG, Healthcare, Enterprise

#### 项目三：天津大学全角色校园生活服务平台
- **标签**: B-end, State Machine, 985
- **链接**: [财务对账中心](https://campus-card-settlement-admin.vercel.app/)

每个项目支持三个标签页切换：
- 核心 PRD - 产品需求文档（详细结构化展示）
- 交互与原型 - UX 设计（预留图片位置）
- 业务价值 - 项目成果

### 📱 响应式设计
- 移动端优先的设计理念
- 适配桌面、平板、手机等多种设备

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000 查看网站。

### 生产构建

```bash
npm run build
npm start
```

## 如何更新内容

### 更新 PRD 内容

#### 方式一：上传 Word 文档
1. 将 PRD Word 文档放入 `prd-documents/` 文件夹
2. 文件命名为 `项目名-prd.docx`（如 `literature-prd.docx`）
3. 告诉我文件名，我会帮你读取并整理

#### 方式二：提供文本内容
直接把你写好的 PRD 内容发给我，我会帮你格式化并更新到网页上。

#### 方式三：编辑代码
直接在 `app/page.tsx` 文件的 `projects` 数组中修改 `prd` 对象的内容。

### 添加原型图

1. 将设计稿截图放入对应目录：
   ```
   public/prototypes/
   ├── literature/
   │   ├── homepage.png
   │   ├── core-page.png
   │   └── mobile.png
   ├── medical/
   │   ├── homepage.png
   │   └── core-page.png
   └── campus/
       ├── homepage.png
       └── core-page.png
   ```

2. 然后在代码中引入图片即可显示。

### 更新项目链接

在 `app/page.tsx` 文件中修改对应项目的 `link` 字段：
- 单个链接：直接填写 URL
- 多个链接：使用对象格式 `{ demo: "...", upload: "..." }`

## 设计规范

### 色彩系统

| 颜色 | 值 | 用途 |
|------|-----|------|
| Corporate Blue | `#1F497D` | 主色调 |
| Primary | HSL(215, 50%, 37%) | 主要元素 |
| Background | `#FFFFFF` | 页面背景 |
| Muted | HSL(210, 40%, 96.1%) | 次要背景 |

### 布局规范

- **左侧边栏**: 固定宽度 288px (w-72)
- **内容区域**: 最大宽度 896px (max-w-4xl)
- **卡片间距**: 24px (gap-6)
- **内边距**: 48px (p-12)

## 开发指南

### 添加新组件

1. 在 `components/ui/` 目录下创建新组件
2. 使用 `cn()` 工具函数处理 className
3. 参考 shadcn/ui 组件风格

## 关于作者

- **职位**: 产品经理实习生
- **教育**: 天津大学 985 计算机科学与技术
- **技能**: 需求拆解、Figma 原型设计、MVP 敏捷交付、RAG 与 LLM 应用

## License

MIT License
