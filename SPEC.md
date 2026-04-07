# SPEC.md - AI Product Manager Portfolio

## 1. Project Overview
- **Project Name**: 张泽凡 (Zefan Zhang) - Personal Portfolio
- **Type**: Single Page Application (SPA)
- **Core Functionality**: Professional portfolio showcasing AI Product Management experience, featuring detailed project case studies with interactive tabs and medical-grade aesthetic.
- **Target Users**: Recruiters, Technical Managers, and Tech Startups.

## 2. Visual & Rendering Specification

### Scene Setup
- **Layout**: Vertical scrolling single-page application.
- **Background**: Pure white (#FFFFFF) with subtle slate-50 for alternating sections.
- **Typography**: Inter or system-ui for Chinese text, ensuring high readability.

### Materials & Effects
- **Color Palette**:
  - Primary Accent: Corporate Blue (#1F497D)
  - Secondary: Slate/Gray tones for text and borders.
  - Success/Info Badges: Soft blues and slate-100 backgrounds.
- **Effects**: Soft shadows for cards (`shadow-sm` to `shadow-md`), smooth hover transitions (`transition-all duration-300`), rounded corners (`rounded-xl`).
- **Animations**: Subtle fade-in for the Hero section, smooth expansion for Tabs.

### 3D/2D Assets
- **Icons**: Lucide React (Rocket, FileText, Palette, TrendingUp, etc.).
- **Components**: shadcn/ui (Card, Tabs, Badge, Dialog).

## 3. Simulation Specification
- **N/A**: Static portfolio site with client-side interactions.

## 4. Interaction Specification
- **Navigation**: Smooth scroll to sections (if links added).
- **Tabs**: Three distinct tabs per project card.
  - [📄 核心 PRD]
  - [🎨 交互与原型]
  - [📈 业务价值]
- **Image Placeholders**: Interactive placeholders indicating where to upload Figma screenshots.
- **Responsiveness**: Mobile-first approach, stacking cards on small screens.

## 5. Content Details
- **Hero**: Name, Title (AI PM Intern @ TJU), Bio.
- **Projects**:
  1. **文学可视化 AI 分析 SaaS 平台**: SaaS, MVP.
  2. **医疗领域高可靠性 AI 智能问答助手**: RAG, Healthcare.
  3. **天津大学全角色校园生活服务平台**: B-end, State Machine.
- **Styling**: Enterprise SaaS (Vercel/Linear) aesthetic. Blue (#1F497D) accents.

## 6. Acceptance Criteria
- [ ] Next.js project initializes successfully.
- [ ] Hero section displays Chinese content correctly.
- [ ] Projects section renders 3 vertical Cards.
- [ ] Tabs switch content smoothly.
- [ ] Badge styling is consistent.
- [ ] Layout is responsive (Desktop/Mobile).
- [ ] No console errors on load.
