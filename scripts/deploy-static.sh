#!/bin/bash

# AIRankBox SSG 静态站点部署脚本
# 用途: 构建本地站点并部署到远程服务器
# 作者: Claude Code Assistant
# 最后更新: 2025-08-08

set -e

# 配置变量
REMOTE_HOST="root@120.26.232.29"
REMOTE_PATH="/var/www/airankbox-ssg"
PRODUCTION_DB_PATH="/var/www/airankbox/server/ai_tools.db"
SHARED_PUBLIC_PATH="/var/www/shared/public"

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

# 检查依赖
check_dependencies() {
    log_info "检查部署依赖..."
    
    if ! command -v rsync &> /dev/null; then
        log_error "rsync 未安装，请先安装 rsync"
        exit 1
    fi
    
    if ! command -v ssh &> /dev/null; then
        log_error "ssh 未安装或不可用"
        exit 1
    fi
    
    log_success "依赖检查通过"
}

# 测试SSH连接
test_ssh_connection() {
    log_info "测试SSH连接..."
    
    if ssh -o ConnectTimeout=10 $REMOTE_HOST "echo 'SSH连接正常'" > /dev/null 2>&1; then
        log_success "SSH连接测试通过"
    else
        log_error "SSH连接失败，请检查网络和SSH密钥配置"
        exit 1
    fi
}

# 构建本地静态站点
build_static_site() {
    log_info "开始构建本地静态站点..."
    
    # 清理之前的构建
    if [ -d "dist" ]; then
        rm -rf dist
        log_info "清理旧的构建文件"
    fi
    
    # 构建静态站点
    npm run generate
    
    if [ $? -eq 0 ]; then
        log_success "本地静态站点构建完成"
    else
        log_error "静态站点构建失败"
        exit 1
    fi
}

# 准备部署文件
prepare_deployment() {
    log_info "准备部署文件..."
    
    # 检查dist目录
    if [ ! -d "dist/public" ]; then
        log_error "构建输出目录不存在: dist/public"
        exit 1
    fi
    
    # 清理不需要的文件
    find dist -name ".DS_Store" -delete 2>/dev/null || true
    find dist -name "Thumbs.db" -delete 2>/dev/null || true
    
    log_success "部署文件准备完成"
}

# 备份远程现有版本
backup_remote_version() {
    log_info "备份远程现有版本..."
    
    BACKUP_NAME="ssg-backup-$(date +%Y%m%d_%H%M%S)"
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        if [ -d dist ]; then
            cp -r dist $BACKUP_NAME
            echo '备份创建: $BACKUP_NAME'
        fi
    "
    
    log_success "远程版本备份完成: $BACKUP_NAME"
}

# 上传静态文件到服务器
upload_static_files() {
    log_info "上传静态文件到服务器..."
    
    # 使用rsync上传，排除不必要的文件
    rsync -avz --delete \
        --exclude='node_modules' \
        --exclude='.git' \
        --exclude='.DS_Store' \
        --exclude='Thumbs.db' \
        --exclude='public/data' \
        dist/ $REMOTE_HOST:$REMOTE_PATH/dist/
    
    if [ $? -eq 0 ]; then
        log_success "静态文件上传完成"
    else
        log_error "静态文件上传失败"
        exit 1
    fi
}

# 远程生成最新数据
generate_remote_data() {
    log_info "远程生成最新数据..."
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        echo '使用生产数据库生成静态数据...'
        echo '数据库路径: $PRODUCTION_DB_PATH'
        DATABASE_PATH=$PRODUCTION_DB_PATH node scripts/build-data-from-db.mjs
        
        if [ \$? -eq 0 ]; then
            echo '数据生成成功'
        else
            echo '数据生成失败'
            exit 1
        fi
    "
    
    if [ $? -eq 0 ]; then
        log_success "远程数据生成完成"
    else
        log_error "远程数据生成失败"
        exit 1
    fi
}

# 复制共享资源
copy_shared_resources() {
    log_info "复制共享资源..."
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        echo '复制共享公共文件...'
        
        # 复制上传的图片等资源
        if [ -d '$SHARED_PUBLIC_PATH/uploads' ]; then
            mkdir -p dist/public/uploads
            cp -r $SHARED_PUBLIC_PATH/uploads/* dist/public/uploads/
            echo '共享uploads目录复制完成'
        fi
        
        # 复制图标文件
        if [ -d '$SHARED_PUBLIC_PATH/icons' ]; then
            mkdir -p dist/public/icons
            cp -r $SHARED_PUBLIC_PATH/icons/* dist/public/icons/
            echo '共享icons目录复制完成'
        fi
        
        # 从主项目复制uploads目录
        if [ -d '/var/www/airankbox/uploads' ]; then
            mkdir -p dist/public/uploads
            cp -r /var/www/airankbox/uploads/* dist/public/uploads/ 2>/dev/null || true
            echo '主项目uploads目录复制完成'
        fi
        
        # 设置正确的文件权限
        chown -R www-data:www-data dist/
        chmod -R 755 dist/
    "
    
    if [ $? -eq 0 ]; then
        log_success "共享资源复制完成"
    else
        log_warning "共享资源复制出现问题，但不影响主要功能"
    fi
}

# 重启Nginx服务
restart_nginx() {
    log_info "重启Nginx服务..."
    
    ssh $REMOTE_HOST "
        # 测试Nginx配置
        nginx -t
        if [ \$? -eq 0 ]; then
            systemctl reload nginx
            echo 'Nginx重载成功'
        else
            echo 'Nginx配置测试失败'
            exit 1
        fi
    "
    
    if [ $? -eq 0 ]; then
        log_success "Nginx服务重启完成"
    else
        log_error "Nginx服务重启失败"
        exit 1
    fi
}

# 部署验证
verify_deployment() {
    log_info "验证部署结果..."
    
    # 检查远程文件
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        if [ -f 'dist/public/index.html' ]; then
            echo '✅ 主页文件存在'
        else
            echo '❌ 主页文件缺失'
            exit 1
        fi
        
        if [ -d 'dist/public/tools' ]; then
            tool_count=\$(find dist/public/tools -name 'index.html' | wc -l)
            echo \"📄 工具详情页数量: \$tool_count\"
        fi
        
        if [ -d 'dist/public/news' ]; then
            news_count=\$(find dist/public/news -name 'index.html' | wc -l)
            echo \"📰 资讯详情页数量: \$news_count\"
        fi
        
        # 检查数据文件
        if [ -d 'dist/public/data' ]; then
            echo '📊 数据目录存在'
            data_files=\$(find dist/public/data -name '*.json' | wc -l)
            echo \"📋 数据文件数量: \$data_files\"
        fi
    "
    
    log_info "尝试访问网站..."
    if curl -s -o /dev/null -w "%{http_code}" http://120.26.232.29:8000 | grep -q "200"; then
        log_success "网站访问正常 ✅"
    else
        log_warning "网站访问可能有问题，请手动检查"
    fi
}

# 清理本地文件
cleanup_local() {
    log_info "清理本地构建文件..."
    
    # 移除本地的public/data目录（服务器端重新生成）
    if [ -d "public/data" ]; then
        rm -rf public/data
        log_info "清理本地public/data目录"
    fi
    
    # 保留dist目录用于本地测试
    log_info "保留dist目录用于本地测试"
    
    log_success "本地清理完成"
}

# 显示部署统计信息
show_deployment_stats() {
    echo
    echo "┌─────────────────────────────────────┐"
    echo "│           📊 部署统计信息           │"
    echo "└─────────────────────────────────────┘"
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH/dist/public
        echo '📁 文件统计:'
        echo '  - HTML文件: '\$(find . -name '*.html' | wc -l)' 个'
        echo '  - JSON文件: '\$(find . -name '*.json' | wc -l)' 个'
        echo '  - 图片文件: '\$(find . -name '*.jpg' -o -name '*.png' -o -name '*.gif' -o -name '*.svg' | wc -l)' 个'
        echo '  - 总文件数: '\$(find . -type f | wc -l)' 个'
        echo
        echo '💾 磁盘使用:'
        echo '  - 构建输出大小: '\$(du -sh . | cut -f1)
        echo
        echo '🕒 部署时间: $(date)'
    "
}

# 主部署流程
main() {
    echo "
    ╔══════════════════════════════════════╗
    ║        AIRankBox SSG 部署脚本        ║
    ║      自动化静态站点部署到服务器      ║
    ╚══════════════════════════════════════╝
    "
    
    log_info "开始部署流程... $(date)"
    echo
    
    # 执行部署步骤
    check_dependencies
    test_ssh_connection
    build_static_site
    prepare_deployment
    backup_remote_version
    upload_static_files
    generate_remote_data
    copy_shared_resources
    restart_nginx
    verify_deployment
    cleanup_local
    show_deployment_stats
    
    echo
    log_success "🎉 部署完成！$(date)"
    echo
    log_info "📱 访问地址: http://120.26.232.29:8000"
    log_info "📊 如果遇到问题，请检查日志: /var/log/nginx/ssg-error.log"
    log_info "🔧 远程调试: ssh $REMOTE_HOST \"cd $REMOTE_PATH && ls -la dist/public\""
    echo
}

# 错误处理
trap 'log_error "部署过程中出现错误，请检查上述日志"; exit 1' ERR

# 执行主流程
main "$@"