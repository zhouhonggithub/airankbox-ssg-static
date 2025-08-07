#!/bin/bash

# 服务器部署脚本

set -e  # 遇到错误立即退出

SERVER_HOST="root@120.26.232.29"
PROJECT_NAME="airankbox-ssg"
REMOTE_DIR="/var/www/${PROJECT_NAME}"
SHARED_DIR="/var/www/shared"

echo "🚀 开始部署 ${PROJECT_NAME} 到服务器..."

# 1. 本地构建
echo "📦 本地构建项目..."
npm run build

# 2. 打包构建文件和项目代码（排除本地静态资源）
echo "📁 打包项目文件（排除本地静态资源）..."
tar -czf project.tar.gz \
  --exclude='node_modules' \
  --exclude='public/data' \
  --exclude='public/uploads' \
  --exclude='.nuxt' \
  --exclude='dist' \
  --exclude='server/ai_tools_local.db' \
  --exclude='.git' \
  .

# 3. 上传到服务器
echo "⬆️ 上传文件到服务器..."
scp project.tar.gz ${SERVER_HOST}:/tmp/
scp dist.tar.gz ${SERVER_HOST}:/tmp/
scp scripts/server-setup.sh ${SERVER_HOST}:/tmp/

# 4. 在服务器上执行部署
echo "🔧 在服务器上执行部署..."
ssh ${SERVER_HOST} << 'EOF'
  # 设置环境变量
  export SERVER_ENV=production
  export PROJECT_NAME=airankbox-ssg
  export REMOTE_DIR=/var/www/${PROJECT_NAME}
  export SHARED_DIR=/var/www/shared
  
  # 执行服务器端安装脚本
  chmod +x /tmp/server-setup.sh
  /tmp/server-setup.sh
  
  # 清理临时文件
  rm -f /tmp/dist.tar.gz /tmp/server-setup.sh
EOF

# 5. 本地清理
rm -f project.tar.gz dist.tar.gz

echo "✅ 部署完成！"
echo "🌐 访问: https://airankbox.com"