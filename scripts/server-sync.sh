#!/bin/bash

# 服务器端数据同步脚本

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
AIRANKBOX_DIR="/var/www/airankbox"

echo "🔄 开始服务器端数据同步..."
echo "📁 项目目录: $PROJECT_DIR"
echo "📊 数据库路径: $AIRANKBOX_DIR/server/ai_tools.db"

# 检查数据库是否存在
if [ ! -f "$AIRANKBOX_DIR/server/ai_tools.db" ]; then
    echo "❌ 找不到数据库文件: $AIRANKBOX_DIR/server/ai_tools.db"
    exit 1
fi

# 进入项目目录
cd "$PROJECT_DIR"

# 设置环境变量
export DATABASE_PATH="$AIRANKBOX_DIR/server/ai_tools.db"

# 检查Node.js是否可用
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装或不在PATH中"
    exit 1
fi

# 检查better-sqlite3是否安装
if [ ! -d "node_modules/better-sqlite3" ]; then
    echo "📦 安装数据库依赖..."
    npm install better-sqlite3 --no-save
fi

# 执行数据同步
echo "🔄 执行数据同步脚本..."
node scripts/sync-data.js

# 检查生成的文件
DATA_DIR="$PROJECT_DIR/dist/data"
if [ -f "$DATA_DIR/categories.json" ] && [ -f "$DATA_DIR/hot-tools.json" ]; then
    echo "✅ 数据同步完成！"
    echo "📊 生成的数据文件:"
    echo "  - 分类数据: $(ls -lh "$DATA_DIR/categories.json" | awk '{print $5}')"
    echo "  - 热门工具: $(ls -lh "$DATA_DIR/hot-tools.json" | awk '{print $5}')"
    echo "  - 更多文件在: $DATA_DIR/"
else
    echo "❌ 数据同步可能失败，请检查日志"
    exit 1
fi

# 重载nginx (可选)
if command -v nginx &> /dev/null; then
    echo "🌐 重载nginx配置..."
    nginx -s reload
fi

echo "🎉 服务器端数据同步完成！"
echo "💡 提示: 可以设置定时任务自动执行此脚本"
echo "   例如: 0 */2 * * * cd $PROJECT_DIR && ./scripts/server-sync.sh"