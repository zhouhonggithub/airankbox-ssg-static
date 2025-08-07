#!/bin/bash

# 静态部署脚本 - 简化版

set -e

SERVER_HOST="root@120.26.232.29"
PROJECT_NAME="airankbox-ssg"
REMOTE_DIR="/var/www/${PROJECT_NAME}"
AIRANKBOX_DIR="/var/www/airankbox"

echo "🚀 开始静态部署到服务器..."

# 1. 本地构建
echo "📦 本地构建静态文件..."
npm run build

# 2. 打包构建文件（只打包必要文件）
echo "📁 打包构建文件..."
tar -czf static-build.tar.gz \
  dist/ \
  scripts/sync-data.js \
  scripts/server-sync.sh \
  package.json \
  --exclude='node_modules'

# 3. 上传到服务器
echo "⬆️ 上传静态文件到服务器..."
scp static-build.tar.gz ${SERVER_HOST}:/tmp/

# 4. 在服务器上执行部署
echo "🔧 在服务器上执行静态部署..."
ssh ${SERVER_HOST} << 'EOF'
  # 设置变量
  PROJECT_NAME="airankbox-ssg"
  REMOTE_DIR="/var/www/${PROJECT_NAME}"
  AIRANKBOX_DIR="/var/www/airankbox"
  
  echo "📁 创建项目目录..."
  mkdir -p ${REMOTE_DIR}
  
  echo "📦 解压静态文件..."
  cd ${REMOTE_DIR}
  tar -xzf /tmp/static-build.tar.gz
  
  echo "🔗 创建软链接到原系统资源..."
  # 链接到原系统的public目录
  ln -sf ${AIRANKBOX_DIR}/public ${REMOTE_DIR}/public
  # 确保dist目录可以访问uploads和images
  ln -sf ${AIRANKBOX_DIR}/public/uploads ${REMOTE_DIR}/dist/uploads
  ln -sf ${AIRANKBOX_DIR}/public/images ${REMOTE_DIR}/dist/images
  
  echo "🔐 设置权限..."
  chown -R www-data:www-data ${REMOTE_DIR}
  chmod -R 755 ${REMOTE_DIR}
  chmod +x ${REMOTE_DIR}/scripts/*.sh
  
  echo "🔄 执行数据同步..."
  cd ${REMOTE_DIR}
  DATABASE_PATH=${AIRANKBOX_DIR}/server/ai_tools.db node scripts/sync-data.js
  
  echo "🌐 更新nginx配置..."
  cat > /etc/nginx/sites-available/airankbox-static << 'NGINXEOF'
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
    
    # 静态数据文件 - 直接服务JSON文件
    location /api/data/ {
        alias /var/www/airankbox-ssg/dist/data/;
        expires 1h;
        add_header Cache-Control "public, must-revalidate";
        add_header Access-Control-Allow-Origin "*";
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
  
  # 启用nginx配置
  if [ ! -L /etc/nginx/sites-enabled/airankbox-static ]; then
    rm -f /etc/nginx/sites-enabled/default
    ln -s /etc/nginx/sites-available/airankbox-static /etc/nginx/sites-enabled/
  fi
  
  # 测试并重载nginx
  nginx -t && nginx -s reload
  
  # 清理临时文件
  rm -f /tmp/static-build.tar.gz
  
  echo "✅ 静态部署完成！"
  echo "🌐 网站: https://airankbox.com (静态站点)"
  echo "🔧 管理: https://airankbox.com/admin (原系统)"
EOF

# 5. 本地清理
rm -f static-build.tar.gz

echo "✅ 静态部署完成！"
echo "📝 提示: 可以通过运行服务器上的同步脚本更新数据："
echo "   ssh ${SERVER_HOST} 'cd ${REMOTE_DIR} && ./scripts/server-sync.sh'"