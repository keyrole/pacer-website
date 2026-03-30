# Pacer 官网部署指南

本文档提供多种部署方案，你可以根据自己的云服务选择合适的方式。

## 目录

- [方案一：Vercel 部署（推荐）](#方案一vercel-部署推荐)
- [方案二：Docker 部署](#方案二docker-部署)
- [方案三：传统服务器部署](#方案三传统服务器部署)
- [方案四：静态导出部署](#方案四静态导出部署)

---

## 方案一：Vercel 部署（推荐）

Vercel 是 Next.js 的官方托管平台，部署最简单。

### 步骤

1. **安装 Vercel CLI**
```bash
npm install -g vercel
```

2. **登录 Vercel**
```bash
vercel login
```

3. **部署项目**
```bash
# 在项目根目录执行
vercel
```

4. **生产环境部署**
```bash
vercel --prod
```

### 优点
- ✅ 零配置，自动识别 Next.js
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 自动 CI/CD
- ✅ 免费额度充足

---

## 方案二：Docker 部署

适用于任何支持 Docker 的云服务（阿里云、腾讯云、AWS 等）。

### 1. 创建 Dockerfile

在项目根目录创建 `Dockerfile`：

```dockerfile
# 构建阶段
FROM node:20-alpine AS builder

WORKDIR /app

# 安装 pnpm
RUN npm install -g pnpm

# 复制依赖文件
COPY package.json pnpm-lock.yaml ./

# 安装依赖
RUN pnpm install --frozen-lockfile

# 复制源代码
COPY . .

# 构建项目
RUN pnpm run build

# 运行阶段
FROM node:20-alpine AS runner

WORKDIR /app

# 设置环境变量
ENV NODE_ENV=production
ENV PORT=5000

# 复制必要文件
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# 暴露端口
EXPOSE 5000

# 启动服务
CMD ["node", "server.js"]
```

### 2. 修改 next.config.ts

```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone', // 添加这行，支持独立部署
};

export default nextConfig;
```

### 3. 构建和运行

```bash
# 构建镜像
docker build -t pacer-website .

# 运行容器
docker run -d -p 5000:5000 --name pacer pacer-website
```

### 4. 使用 Docker Compose

创建 `docker-compose.yml`：

```yaml
version: '3.8'

services:
  pacer:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

运行：
```bash
docker-compose up -d
```

---

## 方案三：传统服务器部署

适用于阿里云 ECS、腾讯云 CVM、AWS EC2 等。

### 1. 服务器要求

- **操作系统**: Ubuntu 20.04+ / CentOS 7+
- **内存**: 至少 1GB
- **Node.js**: 18.x 或以上

### 2. 安装环境

```bash
# 安装 Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装 pnpm
npm install -g pnpm

# 安装 PM2（进程管理器）
npm install -g pm2
```

### 3. 上传代码

```bash
# 方式一：使用 Git
git clone <your-repo-url>
cd pacer-website

# 方式二：使用 scp 上传
scp -r ./pacer-website user@your-server:/var/www/
```

### 4. 构建和启动

```bash
# 安装依赖
pnpm install

# 构建项目
pnpm run build

# 使用 PM2 启动
pm2 start pnpm --name "pacer" -- start

# 保存 PM2 配置
pm2 save

# 设置开机自启
pm2 startup
```

### 5. 配置 Nginx 反向代理

```nginx
# /etc/nginx/sites-available/pacer
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

启用配置：
```bash
sudo ln -s /etc/nginx/sites-available/pacer /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 6. 配置 HTTPS（使用 Let's Encrypt）

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d your-domain.com

# 自动续期
sudo certbot renew --dry-run
```

---

## 方案四：静态导出部署

如果不需要服务端渲染，可以导出为纯静态网站。

### 1. 修改配置

```typescript
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

### 2. 构建静态文件

```bash
pnpm run build
```

静态文件会生成在 `out/` 目录。

### 3. 部署到静态托管

#### 阿里云 OSS
```bash
# 安装 ossutil
wget http://gosspublic.alicdn.com/ossutil/1.7.14/ossutil64
chmod 755 ossutil64

# 配置
./ossutil64 config

# 上传
./ossutil64 cp -r out/ oss://your-bucket-name/
```

#### 腾讯云 COS
```bash
# 安装 coscmd
pip install coscmd

# 配置
coscmd config -a your-secret-id -s your-secret-key -b your-bucket

# 上传
coscmd upload -r out/ /
```

#### GitHub Pages
```bash
# 安装 gh-pages
pnpm add -D gh-pages

# 在 package.json 添加脚本
# "deploy": "gh-pages -d out"

pnpm run deploy
```

---

## 环境变量配置

创建 `.env.production` 文件：

```env
# 生产环境配置
NODE_ENV=production

# 如需配置域名
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

---

## 常见问题

### 1. 端口被占用

```bash
# 查看端口占用
lsof -i:5000

# 修改端口
PORT=3000 pnpm start
```

### 2. 内存不足

```bash
# 增加 Node.js 内存限制
NODE_OPTIONS="--max-old-space-size=2048" pnpm build
```

### 3. 构建失败

```bash
# 清理缓存
rm -rf .next node_modules
pnpm install
pnpm build
```

---

## 推荐部署方案

| 场景 | 推荐方案 |
|------|----------|
| 快速上线、个人项目 | Vercel |
| 企业项目、需要控制 | Docker + 云服务器 |
| 静态网站、成本低 | 静态导出 + OSS/COS |
| 已有 Kubernetes | Docker + K8s |

---

## 监控与日志

### PM2 监控
```bash
pm2 monit
pm2 logs pacer
```

### Docker 日志
```bash
docker logs -f pacer
```

---

## 更新部署

### Vercel
```bash
vercel --prod
```

### Docker
```bash
docker build -t pacer-website .
docker stop pacer
docker rm pacer
docker run -d -p 5000:5000 --name pacer pacer-website
```

### 传统服务器
```bash
git pull
pnpm install
pnpm build
pm2 restart pacer
```
