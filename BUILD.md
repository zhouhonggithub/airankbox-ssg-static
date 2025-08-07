# SSG 构建指南

## 概述

本项目已配置为完整的 SSG（静态站点生成）架构，支持自动生成所有工具和资讯的静态页面。

## 构建统计

- **工具详情页**: 981 个静态页面
- **资讯详情页**: 250 个静态页面  
- **基础页面**: 6 个（首页、排行榜、资讯首页等）
- **排行榜分类**: 18 个分类页面
- **总页面数**: 1,255 个静态页面

## 构建命令

### 开发环境
```bash
# 启动开发服务器
npm run dev

# 生成路由（可选，开发时自动执行）
node scripts/generate-routes.mjs
```

### 生产构建
```bash
# 完整静态站点生成
npm run generate

# 分析构建包大小
ANALYZE=true npm run generate
```

### 构建过程

1. **数据准备阶段**
   - 从数据库生成静态JSON文件
   - 生成动态路由列表
   - 创建sitemap

2. **路由生成阶段**
   - 自动扫描 `public/data/tools/` 目录
   - 自动扫描 `public/data/news/` 目录
   - 生成完整路由列表到 `generated-routes.json`

3. **静态页面生成阶段**
   - 并发生成 1,255 个静态页面
   - 优化代码分割和压缩
   - 生成SEO友好的HTML

## 部署配置

### Netlify 部署
```toml
# netlify.toml
[build]
  command = "npm run generate"
  publish = "dist"

[[headers]]
  for = "/api/data/*"
  [headers.values]
    Cache-Control = "public, max-age=3600"
```

### Vercel 部署
```json
{
  "buildCommand": "npm run generate",
  "outputDirectory": "dist",
  "framework": "nuxtjs"
}
```

### 静态文件服务器
```bash
# 构建后的文件可直接部署到任何静态文件服务器
# dist/ 目录包含所有静态文件
cd dist && python -m http.server 8080
```

## 性能优化

### 构建优化
- **并发生成**: 500个页面并发处理
- **代码分割**: 自动分离vendor和UI组件
- **压缩优化**: 生产环境移除console和debugger
- **CSS优化**: 自动清理未使用的样式

### 运行时优化
- **FOUC防护**: 防止样式闪烁
- **懒加载**: 图片和组件按需加载
- **缓存策略**: 静态资源长期缓存

## 目录结构（构建后）

```
dist/
├── index.html                 # 首页
├── news/
│   ├── index.html            # 资讯首页
│   ├── 100/index.html        # 资讯详情页
│   ├── 101/index.html
│   └── ...                   # 250个资讯页面
├── tools/
│   ├── 0wai/index.html       # 工具详情页
│   ├── chatgpt.com/index.html
│   └── ...                   # 981个工具页面
├── ranking/
│   ├── index.html            # 排行榜首页
│   ├── overall/index.html    # 分类排行榜
│   └── ...                   # 18个排行榜页面
├── _nuxt/                    # JS/CSS资源
├── data/                     # 静态数据文件
└── sitemap.xml              # 站点地图
```

## 数据更新流程

### 自动更新（推荐）
```bash
# 更新数据并重新构建
npm run build:update
```

### 手动更新
```bash
# 1. 更新数据文件
node scripts/build-data-from-db.mjs

# 2. 重新生成路由
node scripts/generate-routes.mjs  

# 3. 重新构建
npm run generate
```

## 监控和分析

### 构建性能
- 平均构建时间: ~15分钟（1,255页面）
- 内存使用: ~2GB峰值
- 磁盘空间: ~500MB（包含所有资源）

### SEO优化
- 所有页面包含完整meta标签
- 结构化数据支持
- 自动生成sitemap
- 移动端友好设计

## 故障排除

### 常见问题

1. **构建内存不足**
   ```bash
   # 增加Node.js内存限制
   NODE_OPTIONS="--max-old-space-size=4096" npm run generate
   ```

2. **路由生成失败**
   ```bash
   # 检查数据文件权限
   ls -la public/data/
   
   # 手动生成路由
   node scripts/generate-routes.mjs
   ```

3. **页面404错误**
   ```bash
   # 检查生成的路由列表
   cat generated-routes.json | grep "/tools/problem-tool"
   ```

### 调试模式
```bash
# 启用详细日志
DEBUG=nuxt:* npm run generate

# 检查特定页面生成
npm run generate -- --debug
```

## 贡献指南

### 添加新页面类型
1. 在 `scripts/generate-routes.mjs` 中添加路由生成逻辑
2. 创建对应的 Vue 页面组件
3. 更新构建配置和文档

### 优化建议
- 监控构建时间和资源使用
- 定期清理无效的数据文件
- 优化图片大小和格式
- 使用 Web Vitals 监控性能

---

**最后更新**: 2025-08-05
**版本**: SSG v2.0
**支持**: 1,255 个静态页面，完整SEO优化