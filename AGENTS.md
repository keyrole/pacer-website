# Pacer 官网

## 项目概览

Pacer 是一个企业 AI Agent 一站式解决方案提供商的官方网站。网站采用极客科技风格设计，具有以下特点：

- **品牌名称**: Pacer
- **核心业务**: 企业 Agent 一站式解决方案
- **设计风格**: 极客科技风、霓虹光效、深色主题
- **联系方式**: andyyi0624@163.com

### 版本技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4

## 目录结构

```
├── public/
│   └── logo.png            # Pacer 品牌 Logo (渐变背景 + 字母 P)
├── scripts/                # 构建与启动脚本
├── src/
│   ├── app/
│   │   ├── globals.css     # 全局样式 (霓虹主题、粒子效果)
│   │   ├── layout.tsx      # 根布局
│   │   └── page.tsx        # 首页 (单页应用)
│   ├── components/ui/      # Shadcn UI 组件库
│   └── lib/                # 工具库
├── next.config.ts          # Next.js 配置
└── package.json            # 项目依赖管理
```

## 页面结构

首页为单页应用 (SPA)，包含以下区块：

1. **导航栏** - 玻璃拟态效果，滚动时背景变化
2. **Hero 区域** - 打字机效果标题、粒子背景、CTA 按钮
3. **服务介绍** - 6 大核心服务卡片
4. **核心优势** - 特色功能展示 + 代码可视化
5. **合作流程** - 四步流程指引
6. **联系我们** - CTA 行动召唤区域
7. **页脚** - 品牌信息

## 核心服务

- 企业智能体定制开发
- AI 技术咨询与培训
- 企业知识库建设
- 智能客服系统
- 流程自动化解决方案
- 数据分析与洞察

## 设计特色

### 颜色系统
- 主色: 霓虹青 (#00f5ff)
- 辅助色: 霓虹紫 (#bf00ff)
- 强调色: 霓虹绿 (#00ff88)
- 背景: 深色 (#0a0a0f)

### 动效
- 粒子漂浮动画
- 打字机效果
- 卡片悬停放大 + 发光
- 渐变文字动画
- 扫描线效果

## 开发规范

### 包管理
**仅允许使用 pnpm**，严禁使用 npm 或 yarn。

```bash
pnpm add <package>      # 安装依赖
pnpm add -D <package>   # 安装开发依赖
pnpm install            # 安装所有依赖
pnpm remove <package>   # 移除依赖
```

### 开发命令

```bash
pnpm dev                # 启动开发服务器 (端口 5000)
pnpm build              # 构建生产版本
pnpm start              # 启动生产服务器
```

### Hydration 错误预防

严禁在 JSX 渲染逻辑中直接使用 `typeof window`、`Date.now()`、`Math.random()` 等动态数据。必须使用 `'use client'` 并配合 `useEffect` + `useState` 确保动态内容仅在客户端挂载后渲染。

## UI 设计规范

- 项目使用 `shadcn/ui` 组件库
- 深色主题为主，霓虹色彩点缀
- 卡片使用玻璃拟态效果 (glass-card)
- 按钮使用 cyber-btn 样式 + 光效动画
