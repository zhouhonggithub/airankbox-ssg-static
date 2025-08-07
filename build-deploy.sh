#!/bin/bash

# AI工具箱 SSG 部署脚本
# 功能：生成静态站点，打包部署文件

set -e  # 遇到错误立即退出

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 日志函数
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 获取项目信息
PROJECT_NAME="airankbox-ssg"
BUILD_TIME=$(date +"%Y%m%d_%H%M%S")
DIST_DIR=".output/public"
DEPLOY_DIR="deploy_${BUILD_TIME}"
ARCHIVE_NAME="${PROJECT_NAME}_${BUILD_TIME}.tar.gz"

log_info "开始构建 AI工具箱 SSG 静态站点"
log_info "构建时间: $(date)"
log_info "项目目录: $(pwd)"

# 1. 清理之前的构建文件
log_info "清理之前的构建文件..."
rm -rf .output
rm -rf .nuxt
rm -rf dist
rm -rf deploy_*
rm -rf ${PROJECT_NAME}_*.tar.gz

# 2. 安装依赖
log_info "检查并安装依赖..."
if [ ! -d "node_modules" ]; then
    log_info "安装 Node.js 依赖..."
    npm install
else
    log_info "依赖已存在，跳过安装"
fi

# 3. 生成静态站点
log_info "开始生成静态站点..."
log_info "这可能需要几分钟时间，请耐心等待..."

# 设置环境变量
export NODE_ENV=production
export NITRO_PRESET=static

# 运行构建命令
npm run generate

# 检查构建是否成功
if [ ! -d "$DIST_DIR" ]; then
    log_error "静态站点生成失败！"
    log_error "请检查构建日志中的错误信息"
    exit 1
fi

log_success "静态站点生成完成！"

# 4. 创建部署目录
log_info "创建部署目录: $DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR"

# 5. 复制静态文件
log_info "复制静态文件到部署目录..."
cp -r "$DIST_DIR"/* "$DEPLOY_DIR/"

# 6. 复制额外的配置文件（如果存在）
log_info "复制配置文件..."

# 复制 robots.txt（如果存在）
if [ -f "public/robots.txt" ]; then
    cp public/robots.txt "$DEPLOY_DIR/"
    log_info "已复制 robots.txt"
fi

# 复制 favicon（如果存在）
if [ -f "public/favicon.ico" ]; then
    cp public/favicon.ico "$DEPLOY_DIR/"
    log_info "已复制 favicon.ico"
fi

# 7. 创建部署说明文件
cat > "$DEPLOY_DIR/README.md" << EOF
# AI工具箱 SSG 静态站点

## 构建信息
- 构建时间: $(date)
- 项目版本: ${PROJECT_NAME}
- 构建环境: $(node --version)

## 部署说明

### 1. 上传到服务器
将此目录下的所有文件上传到你的 Web 服务器根目录。

### 2. Nginx 配置示例
\`\`\`nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/your/site;
    index index.html;

    # 处理 SPA 路由
    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # API 数据缓存
    location ~* \.json$ {
        expires 1h;
        add_header Cache-Control "public";
    }

    # Gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
\`\`\`

### 3. Apache 配置示例
创建 .htaccess 文件：
\`\`\`apache
RewriteEngine On
RewriteBase /

# 处理 SPA 路由
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# 静态资源缓存
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>

# Gzip 压缩
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>
\`\`\`

### 4. 常见部署平台

#### Netlify
1. 将整个目录拖放到 Netlify 部署页面
2. 或使用 Netlify CLI: \`netlify deploy --prod --dir=.\`

#### Vercel
1. 将整个目录拖放到 Vercel 部署页面
2. 或使用 Vercel CLI: \`vercel --prod\`

#### GitHub Pages
1. 将文件上传到 GitHub 仓库
2. 在仓库设置中启用 GitHub Pages

## 站点统计
- 总页面数: $(find "$DEPLOY_DIR" -name "*.html" | wc -l)
- 静态资源: $(find "$DEPLOY_DIR" -type f | wc -l) 个文件
- 总大小: $(du -sh "$DEPLOY_DIR" | cut -f1)

## 技术栈
- Nuxt 3 (SSG)
- Vue 3
- TypeScript
- Tailwind CSS
- FloatingUI

## 联系方式
如有问题，请联系开发团队。
EOF

# 8. 生成站点地图验证
if [ -f "$DEPLOY_DIR/sitemap.xml" ]; then
    SITEMAP_URLS=$(grep -c "<url>" "$DEPLOY_DIR/sitemap.xml" || echo "0")
    log_success "站点地图包含 $SITEMAP_URLS 个URL"
fi

# 9. 统计生成的文件
HTML_FILES=$(find "$DEPLOY_DIR" -name "*.html" | wc -l)
CSS_FILES=$(find "$DEPLOY_DIR" -name "*.css" | wc -l)
JS_FILES=$(find "$DEPLOY_DIR" -name "*.js" | wc -l)
JSON_FILES=$(find "$DEPLOY_DIR" -name "*.json" | wc -l)
TOTAL_FILES=$(find "$DEPLOY_DIR" -type f | wc -l)
TOTAL_SIZE=$(du -sh "$DEPLOY_DIR" | cut -f1)

log_success "站点生成统计:"
echo "  📄 HTML 文件: $HTML_FILES"
echo "  🎨 CSS 文件: $CSS_FILES"  
echo "  📜 JavaScript 文件: $JS_FILES"
echo "  📊 JSON 数据文件: $JSON_FILES"
echo "  📁 总文件数: $TOTAL_FILES"
echo "  💾 总大小: $TOTAL_SIZE"

# 10. 创建压缩包
log_info "创建部署压缩包: $ARCHIVE_NAME"
tar -czf "$ARCHIVE_NAME" -C "$DEPLOY_DIR" .

ARCHIVE_SIZE=$(du -sh "$ARCHIVE_NAME" | cut -f1)
log_success "压缩包创建完成: $ARCHIVE_NAME ($ARCHIVE_SIZE)"

# 11. 创建快速部署脚本
cat > "$DEPLOY_DIR/quick-deploy.sh" << 'EOF'
#!/bin/bash
# 快速部署脚本

echo "AI工具箱 SSG 快速部署脚本"
echo "================================"

# 检查是否在正确的目录
if [ ! -f "index.html" ]; then
    echo "错误: 请在包含 index.html 的目录中运行此脚本"
    exit 1
fi

echo "当前目录文件列表:"
ls -la

echo ""
echo "部署选项:"
echo "1. 启动本地预览服务器 (Python)"
echo "2. 启动本地预览服务器 (Node.js)"
echo "3. 显示 Nginx 配置"
echo "4. 显示 Apache 配置"
echo "5. 退出"

read -p "请选择 (1-5): " choice

case $choice in
    1)
        echo "启动 Python 服务器..."
        if command -v python3 &> /dev/null; then
            echo "访问: http://localhost:8000"
            python3 -m http.server 8000
        elif command -v python &> /dev/null; then
            echo "访问: http://localhost:8000"
            python -m SimpleHTTPServer 8000
        else
            echo "错误: 未找到 Python"
        fi
        ;;
    2)
        echo "启动 Node.js 服务器..."
        if command -v npx &> /dev/null; then
            echo "访问: http://localhost:3000"
            npx serve -s . -l 3000
        else
            echo "错误: 未找到 npx"
        fi
        ;;
    3)
        echo "Nginx 配置已显示在 README.md 中"
        ;;
    4)
        echo "Apache 配置已显示在 README.md 中"
        ;;
    5)
        echo "退出"
        exit 0
        ;;
    *)
        echo "无效选择"
        ;;
esac
EOF

chmod +x "$DEPLOY_DIR/quick-deploy.sh"

# 12. 验证关键文件
log_info "验证关键文件..."
REQUIRED_FILES=("index.html" "_nuxt" "data")
MISSING_FILES=()

for file in "${REQUIRED_FILES[@]}"; do
    if [ ! -e "$DEPLOY_DIR/$file" ]; then
        MISSING_FILES+=("$file")
    fi
done

if [ ${#MISSING_FILES[@]} -eq 0 ]; then
    log_success "所有关键文件验证通过"
else
    log_warning "缺少关键文件: ${MISSING_FILES[*]}"
fi

# 13. 最终报告
echo ""
echo "=================================="
log_success "🎉 SSG 静态站点构建完成！"
echo "=================================="
echo ""
echo "📁 部署目录: $DEPLOY_DIR"
echo "📦 压缩包: $ARCHIVE_NAME"
echo "📊 站点统计:"
echo "   - HTML 页面: $HTML_FILES 个"
echo "   - 总文件数: $TOTAL_FILES 个"
echo "   - 总大小: $TOTAL_SIZE"
echo ""
echo "🚀 部署方式:"
echo "   1. 解压 $ARCHIVE_NAME 到服务器"
echo "   2. 或直接使用 $DEPLOY_DIR 目录"
echo "   3. 运行 quick-deploy.sh 进行本地预览"
echo ""
echo "📖 详细说明请查看: $DEPLOY_DIR/README.md"
echo ""

# 14. 询问是否立即预览
read -p "是否立即启动本地预览？(y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    cd "$DEPLOY_DIR"
    log_info "启动本地预览服务器..."
    if command -v python3 &> /dev/null; then
        echo "访问: http://localhost:8000"
        python3 -m http.server 8000
    elif command -v python &> /dev/null; then
        echo "访问: http://localhost:8000"
        python -m SimpleHTTPServer 8000
    else
        log_warning "未找到 Python，请手动进入 $DEPLOY_DIR 目录部署"
    fi
fi

log_success "构建脚本执行完成！"