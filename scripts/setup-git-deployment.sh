#!/bin/bash

# Git部署环境设置脚本
# 在服务器上运行一次以设置Git部署环境

set -e

SERVER_HOST="root@120.26.232.29"
PROJECT_NAME="airankbox-ssg"
REMOTE_DIR="/var/www/${PROJECT_NAME}"
GIT_REPO="https://github.com/zhouhonggithub/airankbox-ssg-static.git"

echo "🛠️ 设置Git部署环境..."

# 如果提供了Git仓库地址参数
if [ ! -z "$1" ]; then
    GIT_REPO="$1"
    echo "📋 使用提供的Git仓库: $GIT_REPO"
fi

# 在服务器上设置环境
ssh ${SERVER_HOST} << EOF
    set -e
    
    PROJECT_NAME="${PROJECT_NAME}"
    REMOTE_DIR="${REMOTE_DIR}"
    GIT_REPO="${GIT_REPO}"
    
    echo "🔧 设置服务器环境..."
    
    # 1. 创建项目目录
    echo "📁 创建项目目录..."
    mkdir -p \${REMOTE_DIR}
    cd \${REMOTE_DIR}
    
    # 2. 检查并安装Node.js (如果需要)
    echo "🔍 检查Node.js..."
    if ! command -v node &> /dev/null; then
        echo "📦 安装Node.js..."
        curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
        apt-get install -y nodejs
    else
        echo "✅ Node.js已安装: \$(node --version)"
    fi
    
    # 3. 检查并安装Git (如果需要)
    echo "🔍 检查Git..."
    if ! command -v git &> /dev/null; then
        echo "📦 安装Git..."
        apt-get update
        apt-get install -y git
    else
        echo "✅ Git已安装: \$(git --version)"
    fi
    
    # 4. 设置SSH密钥 (如果使用SSH Git仓库)
    if [[ "\${GIT_REPO}" == git@* ]]; then
        echo "🔑 设置SSH密钥..."
        if [ ! -f ~/.ssh/id_rsa ]; then
            echo "  生成SSH密钥..."
            ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -N ""
            echo "  ⚠️  请将以下公钥添加到Git仓库的部署密钥中:"
            cat ~/.ssh/id_rsa.pub
            echo ""
            read -p "  按回车键继续..."
        fi
    fi
    
    # 5. 克隆仓库进行初始设置
    echo "📥 克隆Git仓库..."
    if [ -d ".git" ]; then
        echo "  仓库已存在，更新中..."
        git fetch origin
        git reset --hard origin/main || git reset --hard origin/master
    else
        echo "  克隆新仓库..."
        rm -rf * .* 2>/dev/null || true
        git clone \${GIT_REPO} .
    fi
    
    # 6. 复制自动部署脚本到系统路径
    echo "📋 设置自动部署脚本..."
    cp scripts/server-auto-deploy.sh /usr/local/bin/airankbox-deploy
    chmod +x /usr/local/bin/airankbox-deploy
    
    # 7. 创建systemd服务 (可选)
    echo "⚙️ 创建systemd服务..."
    cat > /etc/systemd/system/airankbox-deploy.service << 'SERVICEEOF'
[Unit]
Description=AIRankBox SSG Auto Deploy
After=network.target

[Service]
Type=oneshot
ExecStart=/usr/local/bin/airankbox-deploy
User=root
WorkingDirectory=/var/www/airankbox-ssg

[Install]
WantedBy=multi-user.target
SERVICEEOF
    
    systemctl daemon-reload
    
    # 8. 创建logrotate配置
    echo "📝 配置日志轮转..."
    cat > /etc/logrotate.d/airankbox-deploy << 'LOGROTATEEOF'
/var/log/airankbox-ssg-deploy.log {
    weekly
    rotate 4
    compress
    delaycompress
    missingok
    notifempty
    create 0644 root root
}
LOGROTATEEOF
    
    # 9. 设置cron定时任务 (可选)
    echo "⏰ 设置定时任务..."
    (crontab -l 2>/dev/null; echo "# 每天凌晨2点自动部署") | crontab -
    (crontab -l 2>/dev/null; echo "0 2 * * * /usr/local/bin/airankbox-deploy >> /var/log/airankbox-ssg-deploy.log 2>&1") | crontab -
    
    echo "✅ Git部署环境设置完成!"
    echo ""
    echo "📋 可用命令:"
    echo "  手动部署: /usr/local/bin/airankbox-deploy"
    echo "  服务部署: systemctl start airankbox-deploy"
    echo "  查看日志: tail -f /var/log/airankbox-ssg-deploy.log"
    echo ""
    echo "🔧 下一步:"
    echo "  1. 修改Git仓库地址 (如果需要)"
    echo "  2. 运行首次部署: /usr/local/bin/airankbox-deploy"
EOF

echo "✅ Git部署环境设置完成!"
echo ""
echo "📝 使用说明:"
echo "  1. 本地修改代码后提交到Git"
echo "  2. 在服务器运行: /usr/local/bin/airankbox-deploy"
echo "  3. 或设置webhook自动触发部署"
echo ""
echo "🔧 服务器命令:"
echo "  ssh ${SERVER_HOST} '/usr/local/bin/airankbox-deploy'"