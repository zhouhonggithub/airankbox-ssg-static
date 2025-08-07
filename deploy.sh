#!/bin/bash

# 简化版 SSG 部署脚本
# 快速生成可部署的静态站点

set -e

echo "🚀 开始构建 AI工具箱 SSG 静态站点..."

# 清理旧文件
echo "📁 清理旧构建文件..."
rm -rf .output .nuxt dist deploy_* *.tar.gz

# 安装依赖（如果需要）
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
fi

# 生成静态站点
echo "⚡ 生成静态站点..."
export NODE_ENV=production
npm run generate

# 检查生成结果 (检查多个可能的输出目录)
OUTPUT_DIR=""
if [ -d "dist/public" ]; then
    OUTPUT_DIR="dist/public"
elif [ -d ".output/public" ]; then
    OUTPUT_DIR=".output/public"
else
    echo "❌ 构建失败！找不到输出目录"
    exit 1
fi

echo "✅ 找到输出目录: $OUTPUT_DIR"

# 创建部署包
BUILD_TIME=$(date +"%Y%m%d_%H%M%S")
DEPLOY_DIR="airankbox-static-${BUILD_TIME}"
echo "📦 打包到: $DEPLOY_DIR"

# 复制文件
cp -r "$OUTPUT_DIR" "$DEPLOY_DIR"

# 创建压缩包
tar -czf "${DEPLOY_DIR}.tar.gz" "$DEPLOY_DIR"

# 统计信息
HTML_COUNT=$(find "$DEPLOY_DIR" -name "*.html" | wc -l)
FILE_COUNT=$(find "$DEPLOY_DIR" -type f | wc -l)
SIZE=$(du -sh "$DEPLOY_DIR" | cut -f1)

echo ""
echo "✅ 构建完成！"
echo "📊 统计信息:"
echo "   - HTML 页面: $HTML_COUNT 个"
echo "   - 总文件: $FILE_COUNT 个"
echo "   - 总大小: $SIZE"
echo ""
echo "📁 部署文件夹: $DEPLOY_DIR"
echo "📦 压缩包: ${DEPLOY_DIR}.tar.gz"
echo ""
echo "🌐 部署方式:"
echo "   1. 上传 $DEPLOY_DIR 目录到服务器"
echo "   2. 或解压 ${DEPLOY_DIR}.tar.gz 到服务器"
echo "   3. 配置 Web 服务器指向该目录"
echo ""

# 询问是否预览
read -p "是否启动本地预览？(y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    cd "$DEPLOY_DIR"
    echo "🌐 启动预览服务器: http://localhost:8000"
    python3 -m http.server 8000 2>/dev/null || python -m SimpleHTTPServer 8000
fi