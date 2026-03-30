# Vercel 部署步骤

## 方式一：通过 GitHub 集成（推荐）⭐

这是最推荐的方式，支持自动 CI/CD，每次 push 代码都会自动部署。

### 步骤 1：将代码推送到 GitHub

```bash
# 初始化 Git（如果还没有）
git init

# 添加所有文件
git add .

# 提交
git commit -m "feat: Pacer 官网初始化"

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/pacer-website.git

# 推送到 GitHub
git push -u origin main
```

### 步骤 2：连接 Vercel

1. 访问 [vercel.com](https://vercel.com)
2. 使用 GitHub 账号登录
3. 点击 **"Add New Project"**
4. 选择你的 GitHub 仓库 `pacer-website`
5. Vercel 会自动检测到 Next.js 项目

### 步骤 3：配置项目

Vercel 会自动配置，确认以下设置：

| 配置项 | 值 |
|--------|-----|
| Framework Preset | Next.js |
| Root Directory | ./ |
| Build Command | `pnpm run vercel-build` |
| Output Directory | `.next` |
| Install Command | `pnpm install` |

### 步骤 4：部署

1. 点击 **"Deploy"** 按钮
2. 等待构建完成（约 1-2 分钟）
3. 部署成功后会获得一个 `.vercel.app` 域名

### 步骤 5：绑定自定义域名（可选）

1. 进入项目设置 → Domains
2. 添加你的域名（如 `pacer.ai`）
3. 按提示配置 DNS 解析

---

## 方式二：通过 Vercel CLI 部署

适合快速测试或不想使用 GitHub 的场景。

### 步骤 1：安装 Vercel CLI

```bash
npm install -g vercel
```

### 步骤 2：登录 Vercel

```bash
vercel login
```

按提示选择登录方式（GitHub/GitLab/Email）。

### 步骤 3：部署到预览环境

```bash
# 在项目根目录执行
vercel
```

首次部署会询问一些配置，直接按回车使用默认值即可。

### 步骤 4：部署到生产环境

```bash
vercel --prod
```

部署成功后会显示生产环境 URL。

---

## 常见问题

### 1. pnpm 版本问题

如果遇到 pnpm 相关错误，在项目根目录创建 `.npmrc`：

```
shamefully-hoist=true
strict-peer-dependencies=false
```

### 2. Node.js 版本

在 `package.json` 中添加：

```json
"engines": {
  "node": ">=18.x"
}
```

### 3. 环境变量

如果有环境变量：
1. 进入 Vercel 项目设置 → Environment Variables
2. 添加变量（如 `NEXT_PUBLIC_SITE_URL`）

### 4. 构建失败

查看 Vercel 控制台的构建日志，常见原因：
- 依赖版本冲突 → 删除 `pnpm-lock.yaml` 重新生成
- TypeScript 错误 → 本地运行 `pnpm ts-check` 检查

---

## 部署后的操作

### 查看部署状态

```bash
vercel ls
```

### 查看部署日志

```bash
vercel logs
```

### 回滚部署

在 Vercel 控制台 → Deployments，选择之前的部署点击 "Promote to Production"。

---

## 自动部署

如果使用 GitHub 集成，配置自动部署：

1. 进入项目设置 → Git
2. 配置 Production Branch（默认 main）
3. 每次 push 到 main 分支会自动部署到生产环境
4. Push 到其他分支会创建预览部署

---

## 预计部署时间

- 首次部署：2-3 分钟
- 后续部署：1-2 分钟

---

## 费用说明

Vercel 免费套餐包含：
- 100GB 带宽/月
- 无限次部署
- 自动 HTTPS
- 全球 CDN

对于官网项目完全够用！
