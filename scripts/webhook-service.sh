#!/bin/bash

# Webhook服务管理脚本

set -e

WEBHOOK_DIR="/var/www/airankbox-ssg"
WEBHOOK_SCRIPT="$WEBHOOK_DIR/scripts/webhook-deploy.js"
SERVICE_NAME="airankbox-webhook"

# 显示使用说明
show_usage() {
    echo "Webhook服务管理脚本"
    echo ""
    echo "用法: $0 {install|start|stop|restart|status|logs|uninstall}"
    echo ""
    echo "命令说明:"
    echo "  install   - 安装webhook服务"
    echo "  start     - 启动服务"
    echo "  stop      - 停止服务"
    echo "  restart   - 重启服务"
    echo "  status    - 查看服务状态"
    echo "  logs      - 查看服务日志"
    echo "  uninstall - 卸载服务"
}

# 安装webhook服务
install_service() {
    echo "🔧 安装Webhook服务..."
    
    # 检查必要文件
    if [ ! -f "$WEBHOOK_SCRIPT" ]; then
        echo "❌ Webhook脚本不存在: $WEBHOOK_SCRIPT"
        exit 1
    fi
    
    # 创建systemd服务文件
    cat > /etc/systemd/system/${SERVICE_NAME}.service << EOF
[Unit]
Description=AIRankBox SSG Webhook Deploy Service
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=$WEBHOOK_DIR
ExecStart=/usr/bin/node $WEBHOOK_SCRIPT
Restart=always
RestartSec=10
Environment=NODE_ENV=production
Environment=WEBHOOK_PORT=9527
Environment=WEBHOOK_SECRET=airankbox-ssg-webhook-secret

# 日志配置
StandardOutput=append:/var/log/airankbox-webhook.log
StandardError=append:/var/log/airankbox-webhook.log

# 安全配置
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ReadWritePaths=$WEBHOOK_DIR /var/log /var/www/airankbox

[Install]
WantedBy=multi-user.target
EOF
    
    # 创建日志文件
    touch /var/log/airankbox-webhook.log
    chmod 644 /var/log/airankbox-webhook.log
    
    # 创建logrotate配置
    cat > /etc/logrotate.d/airankbox-webhook << 'LOGROTATEEOF'
/var/log/airankbox-webhook.log {
    weekly
    rotate 4
    compress
    delaycompress
    missingok
    notifempty
    create 0644 root root
}
LOGROTATEEOF
    
    # 重载systemd配置
    systemctl daemon-reload
    
    # 启用服务
    systemctl enable $SERVICE_NAME
    
    echo "✅ Webhook服务安装完成"
    echo "📋 服务名称: $SERVICE_NAME"
    echo "🌐 端口: 9527"
    echo "📝 日志: /var/log/airankbox-webhook.log"
}

# 启动服务
start_service() {
    echo "🚀 启动Webhook服务..."
    systemctl start $SERVICE_NAME
    echo "✅ 服务启动完成"
}

# 停止服务
stop_service() {
    echo "⏹️  停止Webhook服务..."
    systemctl stop $SERVICE_NAME
    echo "✅ 服务停止完成"
}

# 重启服务
restart_service() {
    echo "🔄 重启Webhook服务..."
    systemctl restart $SERVICE_NAME
    echo "✅ 服务重启完成"
}

# 查看服务状态
show_status() {
    echo "📊 Webhook服务状态:"
    systemctl status $SERVICE_NAME --no-pager -l
    
    echo ""
    echo "🌐 端点测试:"
    echo "curl http://localhost:9527/health"
    echo "curl http://localhost:9527/status"
}

# 查看服务日志
show_logs() {
    echo "📝 Webhook服务日志:"
    if [ -f "/var/log/airankbox-webhook.log" ]; then
        tail -f /var/log/airankbox-webhook.log
    else
        journalctl -u $SERVICE_NAME -f
    fi
}

# 卸载服务
uninstall_service() {
    echo "🗑️  卸载Webhook服务..."
    
    # 停止并禁用服务
    systemctl stop $SERVICE_NAME 2>/dev/null || true
    systemctl disable $SERVICE_NAME 2>/dev/null || true
    
    # 删除服务文件
    rm -f /etc/systemd/system/${SERVICE_NAME}.service
    
    # 删除logrotate配置
    rm -f /etc/logrotate.d/airankbox-webhook
    
    # 重载systemd配置
    systemctl daemon-reload
    
    echo "✅ Webhook服务卸载完成"
    echo "📝 日志文件保留: /var/log/airankbox-webhook.log"
}

# 主函数
case "$1" in
    install)
        install_service
        ;;
    start)
        start_service
        ;;
    stop)
        stop_service
        ;;
    restart)
        restart_service
        ;;
    status)
        show_status
        ;;
    logs)
        show_logs
        ;;
    uninstall)
        uninstall_service
        ;;
    *)
        show_usage
        exit 1
        ;;
esac

exit 0