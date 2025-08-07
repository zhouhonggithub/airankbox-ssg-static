
# 🚀 静态站点部署指南

本项目已成功构建为静态站点（SSG），可以部署到任何支持静态文件托管的服务器。

## 📁 静态文件位置

构建完成后，静态文件位于：
```
dist/public/
```

## 🔧 本地测试

### 方法一：使用内置服务器
```bash
npm run serve
```
然后访问：http://localhost:3001

### 方法二：使用简单HTTP服务器
```bash
cd dist/public
python3 -m http.server 8000
```
然后访问：http://localhost:8000

## 🌐 部署到服务器

### 1. 准备静态文件
将 `dist/public/` 目录下的所有文件复制到您的Web服务器根目录。

### 2. Nginx 配置示例
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /path/to/your/site/dist/public;
    index index.html;

    # 处理SPA路由
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip压缩
    gzip on;
    gzip_types
        text/plain
        text/css
        text/js
        text/xml
        text/javascript
        application/javascript
        application/xml+rss
        application/json;
}
```

### 3. Apache 配置示例
```apache
<Directory "/path/to/your/site/dist/public">
    Options Indexes FollowSymLinks
    AllowOverride All
    Require all granted
    
    # 处理SPA路由
    RewriteEngine On
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
</Directory>

# 静态资源缓存
<FilesMatch "\.(css|js|png|jpg|jpeg|gif|ico|svg)$">
    ExpiresActive On
    ExpiresDefault "access plus 1 year"
    Header append Cache-Control "public, immutable"
</FilesMatch>
```

## ☁️ CDN/云服务部署

### Netlify
1. 将 `dist/public` 目录拖拽到 Netlify 部署页面
2. 或者连接 Git 仓库，设置构建命令：`npm run generate`，发布目录：`dist/public`

### Vercel
1. 连接 Git 仓库
2. 设置构建命令：`npm run generate`
3. 设置输出目录：`dist/public`

### GitHub Pages
1. 将 `dist/public` 内容推送到 `gh-pages` 分支
2. 在仓库设置中启用 GitHub Pages

## 📊 数据更新

当需要更新数据时：

1. **更新SQLite数据库**：更新 `/Users/zhouhong/A.工作空间/9.项目站点/AIRankBox/server/ai_tools.db`
2. **重新构建**：
   ```bash
   npm run generate
   ```
3. **重新部署**：将新的 `dist/public` 内容上传到服务器

## 🔍 站点内容

构建成功后包含以下页面：
- ✅ **首页** (`/`) - 热门工具展示
- ✅ **排行榜** (`/ranking`) - AI工具排行榜
- ✅ **资讯** (`/news`) - AI相关资讯
- ✅ **工具详情页** - 916个工具详情
- ✅ **资讯详情页** - 212篇资讯详情
- ✅ **站点地图** (`/sitemap.xml`) - SEO优化

## 📈 性能特点

- 🚀 **快速加载**：预生成的静态HTML
- 🔍 **SEO友好**：完整的meta标签和结构化数据  
- 📱 **响应式设计**：完美适配移动端
- 💾 **低带宽消耗**：Gzip压缩和资源优化
- 🌐 **CDN友好**：静态资源可缓存

## 🛠️ 构建统计

最新构建包含：
- 📊 分类数据: 47 个
- 👥 角色数据: 11 个  
- 🔧 所有工具: 916 个
- 🔥 热门工具: 100 个
- 🆕 最新工具: 50 个
- 📰 推荐资讯: 10 篇
- 📝 最新资讯: 50 篇
- 📋 资讯列表: 212 篇
- 🏆 排行榜: 12 个
- 📄 工具详情: 916 个页面
- 📖 资讯详情: 212 个页面

总计生成 **1000+** 个静态页面，完全满足SEO和性能要求！
