#!/bin/bash

# 静态数据更新部署脚本
# 用于数据库更新后的自动化部署流程

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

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

# 配置
DB_PATH="./data/airankbox.db"
DEPLOY_DIR="current-deploy"
BACKUP_DIR="deploy-backups"
LOG_FILE="update-deploy.log"

# 帮助信息
show_help() {
    echo "静态数据更新部署脚本"
    echo ""
    echo "用法:"
    echo "  $0 check          # 检查数据库更新并部署"
    echo "  $0 force          # 强制重新生成并部署"
    echo "  $0 monitor        # 启动监控模式"
    echo "  $0 status         # 查看当前状态"
    echo "  $0 rollback       # 回滚到上一个版本"
    echo "  $0 setup          # 初始化环境"
    echo ""
    echo "环境变量:"
    echo "  CHECK_INTERVAL    # 监控间隔（分钟，默认30）"
    echo "  AUTO_DEPLOY       # 自动部署开关（true/false）"
    echo "  DEPLOY_WEBHOOK    # 通知Webhook地址"
    echo "  EMAIL_NOTIFY      # 邮件通知开关"
}

# 检查依赖
check_dependencies() {
    log_info "检查依赖..."
    
    # 检查Node.js
    if ! command -v node &> /dev/null; then
        log_error "Node.js 未安装"
        exit 1
    fi
    
    # 检查npm
    if ! command -v npm &> /dev/null; then
        log_error "npm 未安装"
        exit 1
    fi
    
    # 检查项目依赖
    if [ ! -d "node_modules" ]; then
        log_info "安装项目依赖..."
        npm install
    fi
    
    log_success "依赖检查完成"
}

# 初始化环境
setup_environment() {
    log_info "初始化环境..."
    
    # 创建必要的目录
    mkdir -p "$BACKUP_DIR"
    mkdir -p logs
    
    # 创建日志文件
    touch "$LOG_FILE"
    
    # 设置脚本权限
    chmod +x scripts/auto-update-static.mjs
    chmod +x scripts/webhook-deploy.mjs
    
    # 创建systemd服务文件（如果是Linux）
    if command -v systemctl &> /dev/null; then
        create_systemd_service
    fi
    
    # 创建cron任务示例
    create_cron_example
    
    log_success "环境初始化完成"
}

# 创建systemd服务
create_systemd_service() {
    log_info "创建systemd服务文件..."
    
    cat > airankbox-monitor.service << EOF
[Unit]
Description=AI RankBox Static Site Monitor
After=network.target

[Service]
Type=simple
User=$USER
WorkingDirectory=$(pwd)
ExecStart=/usr/bin/node scripts/auto-update-static.mjs monitor
Restart=always
RestartSec=10
Environment=NODE_ENV=production
Environment=CHECK_INTERVAL=30
Environment=AUTO_DEPLOY=true

[Install]
WantedBy=multi-user.target
EOF

    log_info "systemd服务文件已创建: airankbox-monitor.service"
    log_info "安装服务: sudo cp airankbox-monitor.service /etc/systemd/system/"
    log_info "启动服务: sudo systemctl enable --now airankbox-monitor"
}

# 创建cron任务示例
create_cron_example() {
    log_info "创建cron任务示例..."
    
    cat > cron-example.txt << EOF
# AI RankBox 静态站点自动更新
# 每30分钟检查一次数据库更新
*/30 * * * * cd $(pwd) && ./update-deploy.sh check >> logs/cron.log 2>&1

# 每天凌晨2点强制重新生成（可选）
0 2 * * * cd $(pwd) && ./update-deploy.sh force >> logs/cron.log 2>&1

# 安装cron任务:
# crontab -e
# 将上述内容添加到crontab中
EOF

    log_info "cron任务示例已创建: cron-example.txt"
}

# 检查数据库更新
check_database_update() {
    log_info "检查数据库更新..."
    
    if [ ! -f "$DB_PATH" ]; then
        log_error "数据库文件不存在: $DB_PATH"
        return 1
    fi
    
    # 获取数据库修改时间
    DB_MTIME=$(stat -c %Y "$DB_PATH" 2>/dev/null || stat -f %m "$DB_PATH" 2>/dev/null)
    
    # 获取上次检查时间
    LAST_CHECK_FILE=".last-db-check"
    if [ -f "$LAST_CHECK_FILE" ]; then
        LAST_CHECK=$(cat "$LAST_CHECK_FILE")
    else
        LAST_CHECK=0
    fi
    
    log_info "数据库修改时间: $(date -d @$DB_MTIME 2>/dev/null || date -r $DB_MTIME)"
    log_info "上次检查时间: $(date -d @$LAST_CHECK 2>/dev/null || date -r $LAST_CHECK)"
    
    if [ "$DB_MTIME" -gt "$LAST_CHECK" ]; then
        log_success "检测到数据库更新！"
        echo "$DB_MTIME" > "$LAST_CHECK_FILE"
        return 0
    else
        log_info "数据库无更新"
        return 1
    fi
}

# 执行部署
execute_deploy() {
    local force_mode=${1:-false}
    
    log_info "开始执行部署..."
    
    # 记录开始时间
    start_time=$(date +%s)
    
    # 备份当前部署
    if [ -d "$DEPLOY_DIR" ]; then
        backup_name="backup-$(date +%Y%m%d_%H%M%S)"
        backup_path="$BACKUP_DIR/$backup_name"
        
        log_info "备份当前部署到: $backup_path"
        cp -r "$DEPLOY_DIR" "$backup_path"
        
        # 清理旧备份（保留最近5个）
        ls -t "$BACKUP_DIR" | tail -n +6 | xargs -I {} rm -rf "$BACKUP_DIR/{}" 2>/dev/null || true
    fi
    
    # 执行构建
    log_info "重新生成静态站点..."
    if ! npm run generate; then
        log_error "静态站点生成失败"
        return 1
    fi
    
    # 部署新站点
    log_info "部署新站点..."
    rm -rf "$DEPLOY_DIR"
    cp -r "dist/public" "$DEPLOY_DIR"
    
    # 创建部署信息
    cat > "$DEPLOY_DIR/deploy-info.json" << EOF
{
  "timestamp": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "version": "$(git rev-parse HEAD 2>/dev/null || echo 'unknown')",
  "mode": "$( [ "$force_mode" = "true" ] && echo 'force' || echo 'auto' )",
  "files": $(find "$DEPLOY_DIR" -type f | wc -l),
  "size": $(du -sb "$DEPLOY_DIR" | cut -f1)
}
EOF
    
    # 计算耗时
    end_time=$(date +%s)
    duration=$((end_time - start_time))
    
    log_success "部署完成，耗时: ${duration}秒"
    
    # 显示统计信息
    files_count=$(find "$DEPLOY_DIR" -type f | wc -l)
    total_size=$(du -sh "$DEPLOY_DIR" | cut -f1)
    log_info "文件数量: $files_count"
    log_info "总大小: $total_size"
    
    return 0
}

# 查看状态
show_status() {
    log_info "当前状态:"
    
    # 数据库状态
    if [ -f "$DB_PATH" ]; then
        db_size=$(du -sh "$DB_PATH" | cut -f1)
        db_mtime=$(stat -c %Y "$DB_PATH" 2>/dev/null || stat -f %m "$DB_PATH" 2>/dev/null)
        log_info "数据库: $DB_PATH ($db_size, 修改时间: $(date -d @$db_mtime 2>/dev/null || date -r $db_mtime))"
    else
        log_warning "数据库文件不存在"
    fi
    
    # 部署状态
    if [ -d "$DEPLOY_DIR" ]; then
        deploy_size=$(du -sh "$DEPLOY_DIR" | cut -f1)
        deploy_files=$(find "$DEPLOY_DIR" -type f | wc -l)
        log_info "当前部署: $DEPLOY_DIR ($deploy_size, $deploy_files 个文件)"
        
        if [ -f "$DEPLOY_DIR/deploy-info.json" ]; then
            log_info "部署信息:"
            cat "$DEPLOY_DIR/deploy-info.json" | jq . 2>/dev/null || cat "$DEPLOY_DIR/deploy-info.json"
        fi
    else
        log_warning "当前无部署"
    fi
    
    # 备份状态
    if [ -d "$BACKUP_DIR" ]; then
        backup_count=$(ls -1 "$BACKUP_DIR" | wc -l)
        log_info "备份数量: $backup_count"
        if [ "$backup_count" -gt 0 ]; then
            log_info "最新备份: $(ls -t "$BACKUP_DIR" | head -1)"
        fi
    fi
    
    # 进程状态
    if pgrep -f "auto-update-static.mjs monitor" > /dev/null; then
        log_success "监控进程正在运行"
    else
        log_info "监控进程未运行"
    fi
}

# 回滚部署
rollback_deploy() {
    log_info "回滚到上一个版本..."
    
    if [ ! -d "$BACKUP_DIR" ]; then
        log_error "备份目录不存在"
        return 1
    fi
    
    # 找到最新的备份
    latest_backup=$(ls -t "$BACKUP_DIR" | head -1)
    if [ -z "$latest_backup" ]; then
        log_error "没有找到备份文件"
        return 1
    fi
    
    backup_path="$BACKUP_DIR/$latest_backup"
    log_info "回滚到备份: $backup_path"
    
    # 备份当前版本
    if [ -d "$DEPLOY_DIR" ]; then
        current_backup="current-before-rollback-$(date +%Y%m%d_%H%M%S)"
        mv "$DEPLOY_DIR" "$BACKUP_DIR/$current_backup"
        log_info "当前版本已备份为: $current_backup"
    fi
    
    # 恢复备份
    cp -r "$backup_path" "$DEPLOY_DIR"
    
    log_success "回滚完成"
}

# 启动监控模式
start_monitoring() {
    log_info "启动监控模式..."
    
    # 检查是否已经在运行
    if pgrep -f "auto-update-static.mjs monitor" > /dev/null; then
        log_warning "监控进程已在运行"
        return 1
    fi
    
    # 启动监控
    nohup node scripts/auto-update-static.mjs monitor >> "$LOG_FILE" 2>&1 &
    monitor_pid=$!
    
    log_success "监控进程已启动 (PID: $monitor_pid)"
    log_info "日志文件: $LOG_FILE"
    log_info "停止监控: pkill -f 'auto-update-static.mjs monitor'"
}

# 主函数
main() {
    case "${1:-}" in
        check)
            check_dependencies
            if check_database_update; then
                execute_deploy
            else
                log_info "无需更新"
            fi
            ;;
        force)
            check_dependencies
            log_info "强制重新生成..."
            echo "0" > .last-db-check  # 重置检查时间
            execute_deploy true
            ;;
        monitor)
            check_dependencies
            start_monitoring
            ;;
        status)
            show_status
            ;;
        rollback)
            rollback_deploy
            ;;
        setup)
            setup_environment
            ;;
        help|--help|-h)
            show_help
            ;;
        *)
            log_error "未知命令: ${1:-}"
            show_help
            exit 1
            ;;
    esac
}

# 错误处理
trap 'log_error "脚本执行出错，行号: $LINENO"' ERR

# 运行主函数
main "$@"