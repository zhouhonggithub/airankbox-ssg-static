# AI工具箱 SSG 部署指南

本项目提供了完整的SSG（静态站点生成）部署方案，可以生成一个完全静态的、可直接部署的网站。

## 🚀 快速部署

### 方法1：使用简化脚本（推荐）
```bash
# 直接运行部署脚本
./deploy.sh

# 或使用 npm 命令
npm run deploy
```

### 方法2：使用完整版脚本
```bash
# 运行完整版部署脚本（包含详细说明和配置）
./build-deploy.sh

# 或使用 npm 命令
npm run deploy:full
```

### 方法3：手动执行
```bash
# 1. 安装依赖
npm install

# 2. 生成静态站点
npm run generate

# 3. 部署文件位于 .output/public 目录
```

## 📁 输出文件说明

部署脚本会生成以下文件：

```
airankbox-static-YYYYMMDD_HHMMSS/          # 部署目录
├── index.html                              # 主页面
├── _nuxt/                                  # Nuxt 生成的资源
│   ├── *.js                               # JavaScript 文件
│   ├── *.css                              # 样式文件
│   └── *.png, *.svg                       # 图片资源
├── data/                                   # 静态数据文件
│   ├── categories.json                     # 分类数据
│   ├── hot-tools.json                      # 热门工具
│   ├── latest-tools.json                   # 最新工具
│   ├── homepage.json                       # 首页数据
│   ├── ranking/                            # 排行榜数据
│   ├── tools/                              # 工具详情数据
│   └── news/                               # 资讯详情数据
├── tools/                                  # 工具详情页面
├── news/                                   # 资讯详情页面
├── search/                                 # 搜索页面
├── ranking/                                # 排行榜页面
├── sitemap.xml                             # 站点地图
├── robots.txt                              # 搜索引擎爬虫规则
└── README.md                               # 部署说明

airankbox-static-YYYYMMDD_HHMMSS.tar.gz    # 压缩包
```

## 🌐 部署到各种平台

### 1. 传统Web服务器（Apache/Nginx）

#### Nginx 配置
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/airankbox-static-YYYYMMDD_HHMMSS;
    index index.html;

    # SPA 路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # JSON 数据缓存
    location ~* \.json$ {
        expires 1h;
        add_header Cache-Control "public";
    }

    # Gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
}
```

#### Apache 配置（.htaccess）
```apache
RewriteEngine On

# SPA 路由支持
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# 缓存设置
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType application/json "access plus 1 hour"
</IfModule>
```

### 2. 云平台部署

#### Netlify
```bash
# 方法1: 拖拽部署
# 将部署目录直接拖拽到 Netlify 部署页面

# 方法2: CLI 部署
npm install -g netlify-cli
netlify deploy --prod --dir=airankbox-static-YYYYMMDD_HHMMSS
```

#### Vercel
```bash
# 方法1: 拖拽部署
# 将部署目录直接拖拽到 Vercel 部署页面

# 方法2: CLI 部署
npm install -g vercel
cd airankbox-static-YYYYMMDD_HHMMSS
vercel --prod
```

#### GitHub Pages
```bash
# 1. 创建 GitHub 仓库
# 2. 将部署目录内容推送到仓库
cd airankbox-static-YYYYMMDD_HHMMSS
git init
git add .
git commit -m "Deploy static site"
git branch -M main
git remote add origin https://github.com/username/repo.git
git push -u origin main

# 3. 在 GitHub 仓库设置中启用 Pages
```

#### 阿里云 OSS / 腾讯云 COS
```bash
# 1. 开通静态网站托管
# 2. 上传部署目录所有文件
# 3. 设置默认页面为 index.html
# 4. 配置错误页面为 index.html（支持SPA路由）
```

### 3. Docker 部署

创建 Dockerfile：
```dockerfile
FROM nginx:alpine

# 复制静态文件
COPY airankbox-static-YYYYMMDD_HHMMSS /usr/share/nginx/html

# 复制 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

构建和运行：
```bash
docker build -t airankbox-ssg .
docker run -p 8080:80 airankbox-ssg
```

## 🔧 本地预览

部署脚本会询问是否启动本地预览，你也可以手动启动：

### Python 服务器
```bash
cd airankbox-static-YYYYMMDD_HHMMSS
python3 -m http.server 8000
# 访问 http://localhost:8000
```

### Node.js 服务器
```bash
cd airankbox-static-YYYYMMDD_HHMMSS
npx serve -s . -l 3000
# 访问 http://localhost:3000
```

### PHP 服务器
```bash
cd airankbox-static-YYYYMMDD_HHMMSS
php -S localhost:8000
# 访问 http://localhost:8000
```

## 📊 性能优化建议

### 1. CDN 加速
- 将静态资源上传到 CDN
- 配置合适的缓存策略

### 2. Gzip 压缩
- 启用服务器 Gzip 压缩
- 减少传输大小

### 3. 缓存策略
- 静态资源长期缓存（1年）
- JSON 数据短期缓存（1小时）
- HTML 页面不缓存或短期缓存

### 4. 监控和分析
- 配置 Google Analytics
- 使用 PageSpeed Insights 检测性能
- 监控 Core Web Vitals

## 🐛 常见问题

### Q: 页面刷新后显示404
A: 需要配置服务器支持SPA路由，将所有请求重定向到 index.html

### Q: 静态资源加载失败
A: 检查服务器配置，确保静态资源路径正确

### Q: 数据显示不正确
A: 确保 data 目录中的 JSON 文件完整且格式正确

### Q: SEO 不生效
A: 确保 sitemap.xml 和 robots.txt 文件存在且可访问

## 📞 技术支持

如果在部署过程中遇到问题：

1. 检查构建日志中的错误信息
2. 确保所有依赖正确安装
3. 验证生成的文件完整性
4. 检查服务器配置

更多技术支持，请参考项目文档或联系开发团队。