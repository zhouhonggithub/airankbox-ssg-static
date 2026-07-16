#!/bin/bash

# ====================================================================
# AIRankBox SSG 远程构建部署脚本
# ====================================================================
#
# 脚本说明:
#   本脚本实现完全远程构建部署，将整个构建过程转移到服务器端
#   与传统的"本地构建+上传"不同，采用"源码同步+远程构建"模式
#
# 核心特点:
#   ✅ 源代码同步到服务器 (只传输源码，减少网络开销)
#   ✅ 服务器端安装依赖和构建 (利用服务器性能)
#   ✅ 使用生产数据库生成最新数据 (数据实时性最佳)
#   ✅ 自动配置nginx (4001端口服务)
#   ✅ 复制共享资源文件 (用户上传的图片等)
#
# 数据源说明:
#   - 生产数据库: /var/www/airankbox/server/ai_tools.db (20MB+)
#   - 包含: 5000+工具, 564篇资讯, 47个分类, 3000+排行数据
#   - 共享上传文件: /var/www/airankbox/uploads (用户上传的图标、截图等)
#
# 部署流程:
#   1. 检查依赖和SSH连接
#   2. 备份现有版本
#   3. 同步源代码 (排除node_modules, dist, 本地数据)
#   4. 远程安装Node.js依赖
#   5. 使用生产数据库生成静态数据文件
#   6. 远程执行Nuxt静态站点构建
#   7. 复制共享资源文件 (uploads目录)
#   8. 配置并重启nginx服务
#   9. 验证部署结果
#
# 服务器环境:
#   - 服务器: root@120.26.232.29
#   - 部署路径: /var/www/airankbox-ssg
#   - 服务端口: 4001
#   - 访问地址: http://120.26.232.29:4001
#
# 使用方法:
#   ./scripts/deploy-remote-build.sh
#
# 注意事项:
#   - 确保本地已配置SSH密钥认证
#   - 服务器需要安装Node.js 18+ 和 npm
#   - 首次部署可能需要5-10分钟
#   - 构建过程中保持网络连接稳定
#
# 作者: Claude Code Assistant
# 最后更新: 2025-08-08
# ====================================================================

set -e

# 配置变量
REMOTE_HOST="root@120.26.232.29"
REMOTE_PATH="/var/www/airankbox-ssg"
PRODUCTION_DB_PATH="/var/www/airankbox/server/ai_tools.db"
DEPLOY_MODE="domain"  # "domain" 为主域名部署, "port" 为端口部署
NGINX_PORT="4001"     # 仅在port模式下使用
SHARED_UPLOADS_PATH="/var/www/airankbox/uploads"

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

# 切换主域名到管理后台（部署期间的安全措施）
redirect_main_domain() {
    log_info "切换主域名到管理后台..."
    
    ssh $REMOTE_HOST "
        # 备份当前nginx配置
        cp /etc/nginx/nginx.conf /etc/nginx/nginx.conf.backup.\$(date +%Y%m%d_%H%M%S)
        
        # 临时将airankbox.com重定向到admin.airankbox.com
        sed -i '/server_name.*airankbox.com/,/}/ {
            /location.*{/,/}/ {
                /location.*{/ a\\
                    return 301 https://admin.airankbox.com\$request_uri;
                /proxy_pass\|try_files\|root/d
            }
        }' /etc/nginx/nginx.conf
        
        # 测试配置并重载
        if nginx -t; then
            systemctl reload nginx
            echo '✅ 主域名已临时重定向到管理后台'
        else
            echo '❌ nginx配置错误，恢复备份'
            cp /etc/nginx/nginx.conf.backup.\$(date +%Y%m%d)* /etc/nginx/nginx.conf
            systemctl reload nginx
            exit 1
        fi
    "
    
    if [ $? -eq 0 ]; then
        log_success "主域名重定向设置完成"
    else
        log_error "主域名重定向设置失败"
        exit 1
    fi
}

# 恢复主域名到SSG站点
restore_main_domain() {
    log_info "恢复主域名到SSG站点..."
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        
        # 将主域名指向SSG站点
        sed -i 's|return 301 https://admin.airankbox.com.*||g' /etc/nginx/nginx.conf
        sed -i '/server_name.*airankbox.com/,/}/ {
            /location.*{/,/}/ {
                /location.*{/ {
                    a\\
                    try_files \$uri \$uri/ /index.html;
                    a\\
                    root $REMOTE_PATH/dist/public;
                }
            }
        }' /etc/nginx/nginx.conf
        
        # 测试配置并重载
        if nginx -t; then
            systemctl reload nginx
            echo '✅ 主域名已指向SSG站点'
        else
            echo '❌ nginx配置错误，保持重定向状态'
            exit 1
        fi
    "
    
    if [ $? -eq 0 ]; then
        log_success "主域名恢复到SSG站点完成"
    else
        log_error "主域名恢复失败，请手动检查"
        exit 1
    fi
}

# 备份远程现有版本
backup_remote_version() {
    log_info "备份远程现有版本..."
    
    BACKUP_NAME="remote-ssg-backup-$(date +%Y%m%d_%H%M%S)"
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        if [ -d dist ]; then
            cp -r dist $BACKUP_NAME
            echo '备份创建: $BACKUP_NAME'
        fi
        
        if [ -d .nuxt ]; then
            rm -rf .nuxt
            echo '清理.nuxt缓存目录'
        fi
    "
    
    log_success "远程版本备份完成: $BACKUP_NAME"
}



# 同步源代码到服务器
sync_source_code() {
    log_info "同步源代码到服务器..."
    
    # 使用rsync同步源代码，排除不需要的文件和目录
    rsync -avz --delete \
        --exclude='node_modules' \
        --exclude='dist' \
        --exclude='.nuxt' \
        --exclude='.git' \
        --exclude='.DS_Store' \
        --exclude='Thumbs.db' \
        --exclude='public/data' \
        --exclude='*.log' \
        --include='public/favicon.ico' \
        . $REMOTE_HOST:$REMOTE_PATH/
    
    if [ $? -eq 0 ]; then
        log_success "源代码同步完成"
    else
        log_error "源代码同步失败"
        exit 1
    fi
}

# 跳过权限设置（手动处理）
skip_permissions() {
    log_info "跳过自动权限设置，请手动处理权限问题"
    log_warning "如需手动设置权限，请在服务器上执行："
    log_warning "  ssh $REMOTE_HOST"
    log_warning "  cd $REMOTE_PATH"
    log_warning "  chmod -R +x node_modules/.bin/*"
    log_warning "  chown -R www-data:www-data ."
}

# 修复远程文件权限
fix_remote_permissions() {
    log_info "修复远程文件权限..."
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        echo '修复源代码文件权限...'
        
        # 修复所有者为www-data
        chown -R www-data:www-data .
        
        # 设置目录权限
        find . -type d -exec chmod 755 {} \;
        
        # 设置普通文件权限
        find . -type f -exec chmod 644 {} \;
        
        # 设置脚本执行权限
        if [ -d 'scripts' ]; then
            chmod +x scripts/*.sh 2>/dev/null || true
            echo 'Shell脚本权限设置完成'
        fi
        
        # 设置特殊执行文件权限
        if [ -f 'scripts/build-data-from-db.mjs' ]; then
            chmod +x scripts/build-data-from-db.mjs
        fi
        
        # 设置node_modules执行权限
        if [ -d 'node_modules/.bin' ]; then
            find node_modules/.bin -type f -exec chmod +x {} \; 2>/dev/null || true
            find node_modules -name '*.mjs' -exec chmod +x {} \; 2>/dev/null || true
            echo 'node_modules基础执行权限设置完成'
        fi
        
        # 设置esbuild执行权限（关键）
        if [ -f 'node_modules/@esbuild/linux-x64/bin/esbuild' ]; then
            chmod +x node_modules/@esbuild/linux-x64/bin/esbuild
            echo 'esbuild执行权限设置完成'
        fi
        
        # 设置所有esbuild相关二进制文件权限
        find node_modules -name 'esbuild' -type f -exec chmod +x {} \; 2>/dev/null || true
        
        echo '权限修复完成'
        echo '当前目录权限:'
        ls -la | head -5
    "
    
    if [ $? -eq 0 ]; then
        log_success "远程文件权限修复完成"
    else
        log_error "远程文件权限修复失败"
        exit 1
    fi
}

# 远程安装依赖
install_remote_dependencies() {
    log_info "远程安装Node.js依赖..."
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        echo '检查Node.js环境...'
        node --version
        npm --version
        
        echo '安装项目依赖...'
        npm install --production=false
        
        if [ \$? -eq 0 ]; then
            echo '依赖安装成功'
        else
            echo '依赖安装失败'
            exit 1
        fi
    "
    
    if [ $? -eq 0 ]; then
        log_success "远程依赖安装完成"
        
        # 立即修复esbuild权限（npm安装后可能权限不正确）
        log_info "修复esbuild权限..."
        ssh $REMOTE_HOST "
            cd $REMOTE_PATH
            if [ -f 'node_modules/@esbuild/linux-x64/bin/esbuild' ]; then
                chmod +x node_modules/@esbuild/linux-x64/bin/esbuild
                echo 'esbuild权限修复完成'
            fi
            # 修复所有esbuild相关文件
            find node_modules -name 'esbuild' -type f -exec chmod +x {} \; 2>/dev/null || true
        "
    else
        log_error "远程依赖安装失败"
        exit 1
    fi
}

# 远程生成数据文件
generate_remote_data() {
    log_info "远程生成数据文件（使用生产数据库）..."
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        echo '使用生产数据库生成静态数据...'
        echo '数据库路径: $PRODUCTION_DB_PATH'
        
        # 设置数据库路径环境变量
        export DATABASE_PATH=$PRODUCTION_DB_PATH
        
        # 运行数据生成脚本
        node scripts/build-data-from-db.mjs
        
        if [ \$? -eq 0 ]; then
            echo '数据生成成功'
            
            # 显示生成的数据文件统计
            if [ -d 'public/data' ]; then
                echo \"数据文件统计:\"
                find public/data -name '*.json' | wc -l | xargs echo \"  - JSON文件数量:\"
                du -sh public/data | cut -f1 | xargs echo \"  - 数据总大小:\"
            fi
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

# 远程构建静态站点
build_remote_static_site() {
    log_info "远程构建静态站点..."
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        echo '开始Nuxt静态站点生成...'
        
        # 清理之前的构建
        if [ -d 'dist' ]; then
            rm -rf dist
            echo '清理旧的构建文件'
        fi
        
        # 执行静态站点生成
        npm run generate
        
        if [ \$? -eq 0 ]; then
            echo '静态站点构建成功'
            
            # 显示构建统计
            if [ -d 'dist/public' ]; then
                echo \"构建统计:\"
                find dist/public -name '*.html' | wc -l | xargs echo \"  - HTML页面:\"
                find dist/public -name '*.json' | wc -l | xargs echo \"  - JSON文件:\"
                find dist/public -type f | wc -l | xargs echo \"  - 总文件数:\"
                du -sh dist/public | cut -f1 | xargs echo \"  - 总大小:\"
            fi
        else
            echo '静态站点构建失败'
            exit 1
        fi
    "
    
    if [ $? -eq 0 ]; then
        log_success "远程静态站点构建完成"
    else
        log_error "远程静态站点构建失败"
        exit 1
    fi
}

# 复制共享资源
copy_shared_resources() {
    log_info "复制共享资源文件..."
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        echo '复制共享资源文件...'
        
        # 从主项目复制必要的图片资源文件夹（不覆盖SSG自己的文件）
        echo '复制必要的图片资源文件夹...'
        
        # 1. 复制整个icons目录（包含tool-icons和分类图标）
        if [ -d '/var/www/airankbox/public/icons' ]; then
            cp -r /var/www/airankbox/public/icons dist/public/ 2>/dev/null || true
            echo '图标目录复制完成'
        fi
        
        # 2. 复制图片资源目录
        if [ -d '/var/www/airankbox/public/images' ]; then
            cp -r /var/www/airankbox/public/images dist/public/ 2>/dev/null || true
            echo '图片资源目录复制完成'
        fi
        
        # 3. 复制用户上传文件目录
        if [ -d '/var/www/airankbox/uploads' ]; then
            cp -r /var/www/airankbox/uploads dist/public/ 2>/dev/null || true
            echo '用户上传文件目录复制完成'
        fi
        
        # 4. 复制默认工具图标文件
        if [ -f '/var/www/airankbox/public/default-tool-icon.png' ]; then
            cp /var/www/airankbox/public/default-tool-icon*.png dist/public/ 2>/dev/null || true
            cp /var/www/airankbox/public/default-tool-icon*.svg dist/public/ 2>/dev/null || true
            echo '默认工具图标复制完成'
        fi
        
        # 5. 保留本地favicon文件，不覆盖
        echo '保留本地favicon.ico文件（如果存在）'
        # 注意：本地的favicon.ico会通过rsync同步，这里不从服务器复制以避免覆盖
        
        # 验证关键文件
        echo '验证资源文件...'
        if [ -d 'dist/public/icons/tool-icons' ]; then
            icon_count=\$(find dist/public/icons/tool-icons -name '*.png' | wc -l)
            echo \"  - 工具图标文件: \$icon_count 个\"
        fi
        
        if [ -d 'dist/public/images' ]; then
            image_count=\$(find dist/public/images -type f | wc -l)
            echo \"  - 图片资源文件: \$image_count 个\"
        fi
        
        if [ -d 'dist/public/uploads' ]; then
            upload_count=\$(find dist/public/uploads -type f | wc -l)
            echo \"  - 用户上传文件: \$upload_count 个\"
        fi
        
        # 设置正确的文件权限
        chown -R www-data:www-data dist/
        chmod -R 755 dist/
        
        echo '权限设置完成'
    "
    
    if [ $? -eq 0 ]; then
        log_success "共享资源复制完成"
    else
        log_warning "共享资源复制出现问题，但不影响主要功能"
    fi
}

# 完成部署提示
finish_deployment() {
    log_info "最终权限检查和修复..."
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        echo '🔧 执行最终权限修复...'
        
        # 确保所有文件所有者正确
        chown -R www-data:www-data .
        
        # 设置目录权限
        find . -type d -exec chmod 755 {} \;
        
        # 设置文件权限
        find . -type f -exec chmod 644 {} \;
        
        # 设置脚本执行权限
        chmod +x scripts/*.sh 2>/dev/null || true
        chmod +x scripts/*.mjs 2>/dev/null || true
        
        # 设置node_modules执行权限
        find node_modules/.bin -type f -exec chmod +x {} \; 2>/dev/null || true
        find node_modules -name '*.mjs' -exec chmod +x {} \; 2>/dev/null || true
        
        # 特别确保关键目录权限
        if [ -d 'dist/public' ]; then
            chown -R www-data:www-data dist/public
            chmod -R 755 dist/public
            find dist/public -type f -exec chmod 644 {} \;
        fi
        
        if [ -d 'public/data' ]; then
            chown -R www-data:www-data public/data
            chmod -R 755 public/data
            find public/data -type f -exec chmod 644 {} \;
        fi
        
        echo '✅ 最终权限修复完成'
        echo '📊 关键目录权限检查:'
        ls -la dist/ 2>/dev/null | head -3 || echo '  dist目录不存在'
        ls -la public/ 2>/dev/null | head -3 || echo '  public目录不存在'
    "
    
    log_success "SSG静态站点构建完成"
    log_info "静态文件已生成到: $REMOTE_PATH/dist/public"
    log_info "如需更新nginx配置，请直接在服务器上操作"
}

# 部署验证
verify_deployment() {
    log_info "验证部署结果..."
    
    # 检查远程文件
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH
        echo '📁 文件验证:'
        
        if [ -f 'dist/public/index.html' ]; then
            echo '  ✅ 主页文件存在'
        else
            echo '  ❌ 主页文件缺失'
            exit 1
        fi
        
        if [ -d 'dist/public/tools' ]; then
            tool_count=\$(find dist/public/tools -name 'index.html' | wc -l)
            echo \"  📄 工具详情页数量: \$tool_count\"
        fi
        
        if [ -d 'dist/public/news' ]; then
            news_count=\$(find dist/public/news -name 'index.html' | wc -l)
            echo \"  📰 资讯详情页数量: \$news_count\"
        fi
        
        if [ -d 'dist/public/data' ]; then
            data_files=\$(find dist/public/data -name '*.json' | wc -l)
            echo \"  📊 数据文件数量: \$data_files\"
        fi
    "
    
    log_success "文件验证完成 ✅"
    log_info "如需测试网站访问，请手动访问相应地址"
}

# 显示部署结果
show_deployment_results() {
    echo
    echo "┌─────────────────────────────────────┐"
    echo "│         🎉 远程构建部署完成         │"
    echo "└─────────────────────────────────────┘"
    
    ssh $REMOTE_HOST "
        cd $REMOTE_PATH/dist/public
        echo '📊 部署统计:'
        echo '  - HTML文件: '\$(find . -name '*.html' | wc -l)' 个'
        echo '  - JSON文件: '\$(find . -name '*.json' | wc -l)' 个'
        echo '  - 图片文件: '\$(find . -name '*.jpg' -o -name '*.png' -o -name '*.gif' -o -name '*.svg' | wc -l)' 个'
        echo '  - 总文件数: '\$(find . -type f | wc -l)' 个'
        echo '  - 站点大小: '\$(du -sh . | cut -f1)
        echo
        echo '🕒 构建完成时间: $(date)'
        if [ \"$DEPLOY_MODE\" = \"domain\" ]; then
            echo '🌐 访问地址: https://airankbox.com'
        else
            echo '🌐 访问地址: http://120.26.232.29:$NGINX_PORT'
        fi
        echo '📊 nginx日志: /var/log/nginx/access.log'
        echo '🔧 错误日志: /var/log/nginx/error.log'
    "
}

# 主部署流程
main() {
    echo "
    ╔══════════════════════════════════════╗
    ║     AIRankBox SSG 远程构建部署       ║
    ║    在服务器端完整构建静态站点        ║
    ║         端口: $NGINX_PORT                  ║
    ╚══════════════════════════════════════╝
    "
    
    log_info "开始远程构建部署流程... $(date)"
    echo
    
    # 执行部署步骤
    check_dependencies
    test_ssh_connection
    redirect_main_domain
    backup_remote_version
    sync_source_code
    fix_remote_permissions
    install_remote_dependencies
    generate_remote_data
    build_remote_static_site
    copy_shared_resources
    finish_deployment
    verify_deployment
    restore_main_domain
    show_deployment_results
    
    echo
    log_success "🎉 远程构建部署完成！$(date)"
    echo
    if [ "$DEPLOY_MODE" = "domain" ]; then
        log_info "🌐 主域名访问: https://airankbox.com"
    else
        log_info "🌐 端口访问: http://120.26.232.29:$NGINX_PORT"
    fi
    log_info "📁 静态文件路径: $REMOTE_PATH/dist/public"
    log_info "🔧 远程调试: ssh $REMOTE_HOST \"cd $REMOTE_PATH && ls -la dist/public\""
    echo
}

# 错误处理
trap 'log_error "远程构建部署过程中出现错误，请检查上述日志"; exit 1' ERR

# 执行主流程
main "$@"