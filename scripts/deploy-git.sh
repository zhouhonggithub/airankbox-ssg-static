#!/bin/bash

# Git部署脚本 - 服务器端构建方案

set -e

SERVER_HOST="root@120.26.232.29"
PROJECT_NAME="airankbox-ssg"
REMOTE_DIR="/var/www/${PROJECT_NAME}"
AIRANKBOX_DIR="/var/www/airankbox"
GIT_REPO="https://github.com/zhouhonggithub/airankbox-ssg-static.git"

echo "🚀 开始Git部署到服务器..."

# 1. 本地准备Git仓库
echo "📁 准备本地Git仓库..."

# 检查是否已经是git仓库
if [ ! -d ".git" ]; then
    echo "  初始化Git仓库..."
    git init
    git add .
    git commit -m "初始提交: 静态站点生成项目"
    echo "  ⚠️  请将此仓库推送到GitHub/GitLab等Git托管服务"
    echo "  ⚠️  然后修改此脚本中的GIT_REPO变量为实际地址"
    exit 1
else
    echo "  提交最新更改..."
    git add .
    
    # 检查是否有更改
    if git diff --staged --quiet; then
        echo "  没有新的更改需要提交"
    else
        git commit -m "部署更新: $(date '+%Y-%m-%d %H:%M:%S')"
    fi
    
    echo "  推送到远程仓库..."
    git push origin main || git push origin master
fi

# 2. 在服务器上执行部署
echo "🔧 在服务器上执行Git部署..."
ssh ${SERVER_HOST} << EOF
  set -e
  
  PROJECT_NAME="${PROJECT_NAME}"
  REMOTE_DIR="${REMOTE_DIR}"
  AIRANKBOX_DIR="${AIRANKBOX_DIR}"
  GIT_REPO="${GIT_REPO}"
  
  echo "📁 准备项目目录..."
  mkdir -p \${REMOTE_DIR}
  cd \${REMOTE_DIR}
  
  # 检查是否已经克隆
  if [ ! -d ".git" ]; then
      echo "📥 克隆Git仓库..."
      rm -rf * .*  2>/dev/null || true
      git clone \${GIT_REPO} .
  else
      echo "🔄 更新Git仓库..."
      git fetch origin
      git reset --hard origin/main || git reset --hard origin/master
  fi
  
  echo "📦 安装依赖..."
  # 检查Node.js版本
  if ! command -v node &> /dev/null; then
      echo "❌ Node.js 未安装，请先安装Node.js 18+"
      exit 1
  fi
  
  # 安装依赖
  npm install
  
  echo "🔄 同步生产数据..."
  # 设置数据库路径环境变量
  export DATABASE_PATH="\${AIRANKBOX_DIR}/server/ai_tools.db"
  
  # 检查数据库是否存在
  if [ ! -f "\${AIRANKBOX_DIR}/server/ai_tools.db" ]; then
      echo "❌ 找不到数据库文件: \${AIRANKBOX_DIR}/server/ai_tools.db"
      exit 1
  fi
  
  # 执行数据同步
  node scripts/sync-data.js
  
  echo "🏗️ 构建静态站点..."
  # 使用nuxt generate进行完全静态化构建
  npm run generate
  
  echo "🔗 创建软链接到原系统资源..."
  # 链接到原系统的public目录
  ln -sf \${AIRANKBOX_DIR}/public \${REMOTE_DIR}/public
  # 确保dist目录可以访问uploads和images
  ln -sf \${AIRANKBOX_DIR}/public/uploads \${REMOTE_DIR}/dist/uploads
  ln -sf \${AIRANKBOX_DIR}/public/images \${REMOTE_DIR}/dist/images
  
  echo "🔐 设置权限..."
  chown -R www-data:www-data \${REMOTE_DIR}
  chmod -R 755 \${REMOTE_DIR}
  
  echo "🌐 更新nginx配置..."
  cat > /etc/nginx/sites-available/airankbox-git << 'NGINXEOF'
server {
    listen 80;
    server_name airankbox.com www.airankbox.com;
    
    # 管理后台 - 转发到Node.js原系统
    location /admin {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
    
    # API接口 - 转发到Node.js原系统
    location /api {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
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
        try_files \$uri \$uri/ \$uri.html /index.html;
        
        # 静态资源缓存
        location ~* \\.(js|css|png|jpg|jpeg|gif|svg|ico|webp)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
        
        # HTML文件缓存
        location ~* \\.html$ {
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
  
  # 启用nginx配置
  if [ ! -L /etc/nginx/sites-enabled/airankbox-git ]; then
    rm -f /etc/nginx/sites-enabled/default
    rm -f /etc/nginx/sites-enabled/airankbox-static
    ln -s /etc/nginx/sites-available/airankbox-git /etc/nginx/sites-enabled/
  fi
  
  # 测试并重载nginx
  nginx -t && nginx -s reload
  
  echo "✅ Git部署完成！"
  echo "🌐 网站: https://airankbox.com (静态站点)"
  echo "🔧 管理: https://airankbox.com/admin (原系统)"
EOF

echo "✅ Git部署完成！"
echo "📝 后续更新只需要："
echo "   1. 修改代码并提交到Git"
echo "   2. 运行: ./scripts/deploy-git.sh"