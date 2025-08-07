#!/bin/bash

# 服务器端设置脚本

set -e

PROJECT_NAME="airankbox-ssg"
REMOTE_DIR="/var/www/${PROJECT_NAME}"
SHARED_DIR="/var/www/shared"
AIRANKBOX_DIR="/var/www/airankbox"

echo "🔧 服务器端配置开始..."

# 1. 创建项目目录
echo "📁 创建项目目录..."
mkdir -p ${REMOTE_DIR}
mkdir -p ${SHARED_DIR}/{data,scripts,logs}

# 2. 解压项目文件和构建文件
echo "📦 解压项目文件..."
cd ${REMOTE_DIR}
tar -xzf /tmp/project.tar.gz
tar -xzf /tmp/dist.tar.gz

# 3. 创建软链接到共享资源
echo "🔗 创建软链接..."
ln -sf ${AIRANKBOX_DIR}/server/ai_tools.db ${REMOTE_DIR}/server/ai_tools.db 2>/dev/null || true
ln -sf ${AIRANKBOX_DIR}/public/uploads ${REMOTE_DIR}/dist/uploads 2>/dev/null || true
ln -sf ${AIRANKBOX_DIR}/public/images ${REMOTE_DIR}/dist/images 2>/dev/null || true

# 4. 创建环境配置文件
echo "⚙️ 创建环境配置文件..."
cat > ${REMOTE_DIR}/.env << 'ENVEOF'
NODE_ENV=production
SERVER_ENV=production
DATABASE_PATH=/var/www/airankbox/server/ai_tools.db
NUXT_PUBLIC_API_BASE=https://airankbox.com/api
NUXT_PUBLIC_SITE_URL=https://airankbox.com
UPLOADS_BASE_URL=https://airankbox.com/uploads
ENVEOF

# 5. 设置权限
echo "🔐 设置权限..."
chown -R www-data:www-data ${REMOTE_DIR}
chmod -R 755 ${REMOTE_DIR}

# 6. 创建数据同步脚本
echo "🔄 创建数据同步脚本..."
cat > ${SHARED_DIR}/scripts/sync-data.js << 'SYNCEOF'
const sqlite3 = require('sqlite3');
const fs = require('fs').promises;
const path = require('path');
const { spawn } = require('child_process');

class ServerDataSync {
  constructor() {
    this.dbPath = '/var/www/airankbox/server/ai_tools.db';
    this.ssgDir = '/var/www/airankbox-ssg';
    this.sharedDataDir = '/var/www/shared/data';
  }

  async syncData() {
    console.log('🔄 开始服务器数据同步...');
    
    try {
      // 1. 使用环境变量构建数据
      process.env.DATABASE_PATH = this.dbPath;
      
      const buildProcess = spawn('npm', ['run', 'generate'], {
        cwd: this.ssgDir,
        stdio: 'inherit',
        env: {
          ...process.env,
          NODE_ENV: 'production',
          SERVER_ENV: 'production'
        }
      });
      
      buildProcess.on('close', (code) => {
        if (code === 0) {
          console.log('✅ SSG重新构建完成');
          // 重载nginx
          require('child_process').exec('nginx -s reload');
        } else {
          console.error('❌ SSG构建失败');
        }
      });
      
    } catch (error) {
      console.error('❌ 数据同步失败:', error);
    }
  }
}

if (require.main === module) {
  const sync = new ServerDataSync();
  sync.syncData();
}

module.exports = ServerDataSync;
SYNCEOF

# 7. 创建数据库监听脚本
echo "👁️ 创建数据库监听脚本..."
cat > ${SHARED_DIR}/scripts/watch-db.js << 'WATCHEOF'
const chokidar = require('chokidar');
const ServerDataSync = require('./sync-data.js');

const sync = new ServerDataSync();

console.log('👁️ 启动数据库监听服务...');

chokidar.watch('/var/www/airankbox/server/ai_tools.db', {
  persistent: true,
  usePolling: true,
  interval: 10000  // 10秒检查一次
}).on('change', () => {
  console.log('📊 检测到数据库变化，开始同步...');
  sync.syncData();
});
WATCHEOF

# 8. 安装依赖（如果需要）
if [ -f ${REMOTE_DIR}/package.json ]; then
  echo "📦 安装Node.js依赖..."
  cd ${REMOTE_DIR}
  npm install --production --no-optional
fi

# 9. 创建nginx配置
echo "🌐 更新nginx配置..."
cat > /etc/nginx/sites-available/airankbox-dual << 'NGINXEOF'
server {
    listen 80;
    server_name airankbox.com www.airankbox.com;
    
    # 管理后台 - 转发到Node.js
    location /admin {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # API接口 - 转发到Node.js
    location /api {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # 上传文件 - 直接访问原系统
    location /uploads/ {
        alias /var/www/airankbox/public/uploads/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
    
    # 图片资源 - 直接访问原系统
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

# 10. 启用新的nginx配置
if [ ! -L /etc/nginx/sites-enabled/airankbox-dual ]; then
  ln -s /etc/nginx/sites-available/airankbox-dual /etc/nginx/sites-enabled/
fi

# 11. 从共享数据库生成最新静态数据
echo "🔄 生成最新静态数据..."
cd ${REMOTE_DIR}
DATABASE_PATH=${AIRANKBOX_DIR}/server/ai_tools.db node scripts/build-data-from-db.mjs

# 12. 测试并重载nginx
nginx -t && nginx -s reload

# 13. 清理临时文件
echo "🧹 清理临时文件..."
rm -f /tmp/project.tar.gz /tmp/dist.tar.gz

echo "✅ 服务器端配置完成！"
echo "🌐 网站: https://airankbox.com (SSG)"
echo "🔧 管理: https://airankbox.com/admin (原系统)"