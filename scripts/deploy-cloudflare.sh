#!/bin/bash

# ====================================================================
# AIRankBox SSG - Cloudflare Pages 部署脚本
# ====================================================================
# 使用方法: ./scripts/deploy-cloudflare.sh
# 前置条件: 
#   - Node 20 (已通过 brew 安装)
#   - wrangler CLI (npm install -g wrangler)
#   - 已登录 Cloudflare (wrangler login)
# ====================================================================

set -e

PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
PROJECT_NAME="airankbox"
DB_PATH="/Users/zhouhong/A.工作空间/9.项目站点/server-backup/airankbox-backend/server/ai_tools.db"

# 颜色
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[OK]${NC} $1"; }
log_warn() { echo -e "${YELLOW}[WARN]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

cd "$PROJECT_DIR"

echo "
╔══════════════════════════════════════╗
║   AIRankBox → Cloudflare Pages      ║
╚══════════════════════════════════════╝
"

# 1. 检查环境
log_info "检查环境..."
if ! command -v wrangler &> /dev/null; then
    log_error "wrangler 未安装，请先执行: npm install -g wrangler && wrangler login"
    exit 1
fi
log_success "wrangler 已安装"

# 2. 检查数据库
if [ ! -f "$DB_PATH" ]; then
    log_error "数据库不存在: $DB_PATH"
    log_warn "请确保已从服务器备份数据库"
    exit 1
fi
log_success "数据库就绪: $DB_PATH"

# 3. 安装依赖（如果需要）
if [ ! -d "node_modules" ] || [ ! -f "node_modules/.bin/nuxt" ]; then
    log_info "安装依赖..."
    npm install
fi
log_success "依赖就绪"

# 4. 生成静态数据
log_info "从数据库生成静态数据..."
DATABASE_PATH="$DB_PATH" node scripts/build-data-from-db.mjs
log_success "静态数据生成完成"

# 5. 构建静态站点
log_info "构建静态站点 (nuxt generate)..."
npm run generate
log_success "静态站点构建完成"

# 6. 去掉广告相关资源
log_info "清理广告资源..."
rm -rf dist/public/images/ads 2>/dev/null || true
rm -f dist/public/data/advertisements.json 2>/dev/null || true
rm -f dist/public/api/data/advertisements.json 2>/dev/null || true
log_success "广告资源已清理"

# 7. 统计构建结果
FILE_COUNT=$(find dist/public -type f | wc -l | tr -d ' ')
TOTAL_SIZE=$(du -sh dist/public | cut -f1)
log_info "构建统计: ${FILE_COUNT} 个文件, 总大小 ${TOTAL_SIZE}"

if [ "$FILE_COUNT" -gt 20000 ]; then
    log_error "文件数 ${FILE_COUNT} 超过 Cloudflare Pages 限制 (20000)"
    log_warn "请考虑精简图片资源"
    exit 1
fi

# 8. 部署到 Cloudflare Pages
log_info "部署到 Cloudflare Pages..."
wrangler pages deploy dist/public --project-name="$PROJECT_NAME"

echo ""
log_success "🎉 部署完成！"
log_info "访问地址: https://${PROJECT_NAME}.pages.dev"
echo ""
