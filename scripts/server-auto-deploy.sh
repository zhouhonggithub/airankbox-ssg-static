#!/bin/bash

# 服务器端自动化部署脚本
# 此脚本放在服务器上，可以通过webhook或定时任务触发

set -e

# 配置变量
PROJECT_NAME="airankbox-ssg"
REMOTE_DIR="/var/www/${PROJECT_NAME}"
AIRANKBOX_DIR="/var/www/airankbox"
GIT_REPO="https://github.com/zhouhonggithub/airankbox-ssg-static.git"
BRANCH="${1:-main}"  # 默认main分支，可通过参数指定

# 日志配置
LOG_FILE="/var/log/airankbox-ssg-deploy.log"
exec > >(tee -a "$LOG_FILE") 2>&1

echo "🚀 $(date): 开始自动化部署..."
echo "📂 项目: $PROJECT_NAME"
echo "🌿 分支: $BRANCH"
echo "📁 目录: $REMOTE_DIR"

# 检查必要条件
check_requirements() {
    echo "🔍 检查部署环境..."
    
    # 检查Node.js
    if ! command -v node &> /dev/null; then
        echo "❌ Node.js 未安装"
        exit 1
    fi
    
    echo "✅ Node.js: $(node --version)"
    
    # 检查数据库
    if [ ! -f "$AIRANKBOX_DIR/server/ai_tools.db" ]; then
        echo "❌ 数据库文件不存在: $AIRANKBOX_DIR/server/ai_tools.db"
        exit 1
    fi
    
    echo "✅ 数据库文件存在"
    
    # 检查nginx
    if ! command -v nginx &> /dev/null; then
        echo "❌ Nginx 未安装"
        exit 1
    fi
    
    echo "✅ Nginx: $(nginx -v 2>&1)"
}

# Git操作
update_code() {
    echo "📥 更新代码..."
    
    # 创建或进入项目目录
    mkdir -p "$REMOTE_DIR"
    cd "$REMOTE_DIR"
    
    if [ ! -d ".git" ]; then
        echo "  🔄 克隆仓库..."
        rm -rf * .* 2>/dev/null || true
        git clone "$GIT_REPO" .
    else
        echo "  🔄 拉取最新更改..."
        git fetch origin
        git reset --hard "origin/$BRANCH"
    fi
    
    echo "✅ 代码更新完成"
    echo "📋 最新提交: $(git log -1 --oneline)"
}

# 安装依赖
install_dependencies() {
    echo "📦 安装依赖..."
    cd "$REMOTE_DIR"
    
    # 检查package.json是否有变化
    if [ ! -f "node_modules/.package-lock.json" ] || [ "package.json" -nt "node_modules/.package-lock.json" ]; then
        echo "  🔄 安装npm依赖..."
        npm ci --production=false
    else
        echo "  ✅ 依赖已是最新"
    fi
}

# 数据同步
sync_data() {
    echo "🔄 同步生产数据..."
    cd "$REMOTE_DIR"
    
    # 设置数据库路径
    export DATABASE_PATH="$AIRANKBOX_DIR/server/ai_tools.db"
    
    # 执行数据同步
    node scripts/sync-data.js
    
    echo "✅ 数据同步完成"
}

# 构建静态站点
build_site() {
    echo "🏗️ 构建静态站点..."
    cd "$REMOTE_DIR"
    
    # 使用generate进行完全静态化
    npm run generate
    
    echo "✅ 静态站点构建完成"
}

# 设置软链接
setup_links() {
    echo "🔗 设置资源链接..."
    cd "$REMOTE_DIR"
    
    # 链接原系统资源
    ln -sf "$AIRANKBOX_DIR/public" "$REMOTE_DIR/public"
    ln -sf "$AIRANKBOX_DIR/public/uploads" "$REMOTE_DIR/dist/uploads"
    ln -sf "$AIRANKBOX_DIR/public/images" "$REMOTE_DIR/dist/images"
    
    echo "✅ 资源链接设置完成"
}

# 设置权限
set_permissions() {
    echo "🔐 设置权限..."
    
    chown -R www-data:www-data "$REMOTE_DIR"
    chmod -R 755 "$REMOTE_DIR"
    
    echo "✅ 权限设置完成"
}

# 更新Nginx配置
update_nginx() {
    echo "🌐 更新Nginx配置..."
    
    # 创建nginx配置
    cat > /etc/nginx/sites-available/airankbox-ssg << 'NGINXEOF'
server {
    listen 80;
    server_name airankbox.com www.airankbox.com;
    
    # 管理后台 - 转发到Node.js原系统
    location /admin {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # API接口 - 转发到Node.js原系统  
    location /api {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # 上传文件和图片 - 直接访问原系统
    location /uploads/ {
        alias /var/www/airankbox/public/uploads/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
    
    location /images/ {
        alias /var/www/airankbox/public/images/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
    
    # 用户页面 - SSG静态文件
    location / {
        root /var/www/airankbox-ssg/dist;
        try_files $uri $uri/ $uri.html /index.html;
        
        # 静态资源缓存
        location ~* \.(js|css|png|jpg|jpeg|gif|svg|ico|webp)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
        
        # HTML文件缓存
        location ~* \.html$ {
            expires 1h;
            add_header Cache-Control "public, must-revalidate";
        }
    }
    
    # 安全头
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
}
NGINXEOF
    
    # 启用配置
    if [ ! -L /etc/nginx/sites-enabled/airankbox-ssg ]; then
        rm -f /etc/nginx/sites-enabled/default
        rm -f /etc/nginx/sites-enabled/airankbox-*
        ln -s /etc/nginx/sites-available/airankbox-ssg /etc/nginx/sites-enabled/
    fi
    
    # 测试配置
    if nginx -t; then
        echo "✅ Nginx配置测试通过"
        nginx -s reload
        echo "✅ Nginx配置重载完成"
    else
        echo "❌ Nginx配置测试失败"
        exit 1
    fi
}

# 健康检查
health_check() {
    echo "🏥 执行健康检查..."
    
    # 检查静态文件
    if [ ! -f "$REMOTE_DIR/dist/index.html" ]; then
        echo "❌ 静态文件不存在"
        return 1
    fi
    
    # 检查数据文件
    if [ ! -f "$REMOTE_DIR/dist/data/homepage.json" ]; then
        echo "❌ 数据文件不存在"
        return 1
    fi
    
    echo "✅ 健康检查通过"
    return 0
}

# 发送通知
send_notification() {
    local status=$1
    local message=$2
    
    echo "📧 部署状态: $status"
    echo "📝 消息: $message"
    
    # 这里可以集成钉钉、微信等通知
    # curl -X POST "your-webhook-url" -d "{\"text\":\"$message\"}"
}

# 主函数
main() {
    local start_time=$(date +%s)
    
    echo "=================================="
    echo "🚀 自动化部署开始"
    echo "⏰ 时间: $(date)"
    echo "=================================="
    
    # 检查环境
    check_requirements
    
    # 更新代码
    update_code
    
    # 安装依赖
    install_dependencies
    
    # 同步数据
    sync_data
    
    # 构建站点
    build_site
    
    # 设置链接
    setup_links
    
    # 设置权限
    set_permissions
    
    # 更新nginx
    update_nginx
    
    # 健康检查
    if health_check; then
        local end_time=$(date +%s)
        local duration=$((end_time - start_time))
        
        echo "=================================="
        echo "✅ 自动化部署成功"
        echo "⏱️  耗时: ${duration}秒"
        echo "🌐 网站: https://airankbox.com"
        echo "🔧 管理: https://airankbox.com/admin"
        echo "=================================="
        
        send_notification "SUCCESS" "部署成功，耗时${duration}秒"
    else
        echo "❌ 部署失败 - 健康检查未通过"
        send_notification "FAILED" "部署失败 - 健康检查未通过"
        exit 1
    fi
}

# 错误处理
handle_error() {
    local exit_code=$?
    echo "❌ 部署过程中发生错误 (退出码: $exit_code)"
    send_notification "ERROR" "部署过程中发生错误 (退出码: $exit_code)"
    exit $exit_code
}

# 设置错误处理
trap 'handle_error' ERR

# 如果直接运行此脚本
if [ "${BASH_SOURCE[0]}" = "${0}" ]; then
    main "$@"
fi