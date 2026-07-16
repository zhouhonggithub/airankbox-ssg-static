# AIRankBox SSG

AI 工具排行榜平台 - 静态站点生成版本

## 技术栈

- **框架**: Nuxt 3 (SSG 模式) + Vue 3 Composition API
- **样式**: Tailwind CSS + @tailwindcss/typography
- **数据**: SQLite (构建时) → JSON 静态文件 (运行时)
- **内容处理**: marked / markdown-it / DOMPurify
- **部署**: Cloudflare Pages / Nginx

## 环境要求

- Node.js 20 (通过 `brew install node@20` 安装)
- npm 10+

## 快速开始

```bash
# 安装依赖
npm install

# 本地开发
npm run dev
# 访问 http://localhost:3000

# 生成静态数据（需要数据库）
npm run build:data

# 构建静态站点
npm run generate

# 预览构建结果
npx serve dist/public
```

## 部署命令

### Cloudflare Pages 部署

```bash
# 首次需要安装 wrangler 并登录
npm install -g wrangler
wrangler login

# 一键构建+部署
npm run deploy:cf
```

部署成功后访问: https://airankbox.pages.dev

### 阿里云远程部署

```bash
npm run deploy:server
```

## 项目结构

```
airankbox-ssg/
├── pages/                  # 页面路由
│   ├── index.vue          # 首页
│   ├── tools/[id].vue     # 工具详情页
│   ├── news/[id].vue      # 资讯详情页
│   ├── news/index.vue     # 资讯列表
│   └── ranking.vue        # 排行榜
├── components/            # Vue 组件
├── composables/           # 组合式函数
├── utils/                 # 工具函数
├── public/data/           # 静态 JSON 数据（构建生成）
├── scripts/               # 构建和部署脚本
│   ├── build-data-from-db.mjs    # 从数据库生成 JSON
│   ├── deploy-cloudflare.sh      # Cloudflare 部署
│   └── deploy-remote-build.sh    # 阿里云远程部署
├── config/                # 环境配置
├── nuxt.config.ts         # Nuxt 配置
└── package.json
```

## 数据流

```
SQLite 数据库
    ↓ npm run build:data
public/data/*.json (静态 JSON)
    ↓ npm run generate
dist/public/ (完整静态站点 HTML/CSS/JS/JSON)
    ↓ npm run deploy:cf
Cloudflare Pages CDN
```

## 可用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 本地开发服务器 |
| `npm run build:data` | 从数据库生成静态 JSON |
| `npm run generate` | 构建静态站点 |
| `npm run deploy:cf` | 构建并部署到 Cloudflare Pages |
| `npm run deploy:server` | 部署到阿里云服务器 |

## 后台管理

后台项目位于 `AIRankBox/` 目录，用于录入和管理 AI 工具数据。

```bash
cd /Users/zhouhong/A.工作空间/9.项目站点/AIRankBox
node server.mjs
# API 运行在 http://localhost:4000

# 另开终端启动前端
npm run dev
# 管理界面 http://localhost:5173
# 账号: admin / 密码: admin123
```
