# AI工具箱 Nuxt SSG 项目开发计划

## 📋 项目概述

基于现有的Vue 3项目，创建一个全新的符合SSG（静态站点生成）的Nuxt 3项目，完全复刻以下核心页面：
- 首页
- 资讯首页  
- 排行榜
- 工具详情页
- 资讯详情页

## ✅ 已完成任务

### 1. 项目分析阶段 ✅
- [x] 分析现有项目结构和技术栈
- [x] 研究现有API接口和数据库结构
- [x] 分析现有页面：首页、资讯首页、排行榜、工具详情页、资讯详情页

### 2. 项目搭建阶段 ✅
- [x] 创建新的SSG Nuxt项目
- [x] 配置基础依赖和模块
- [x] 项目目录结构规划

### 3. 基础架构阶段 ✅
- [x] 复刻样式和组件系统
- [x] 创建TypeScript类型定义
- [x] 实现API集成和数据获取
- [x] 创建核心布局和组件

## 🔄 当前进行中

### 4. 页面构建阶段
- [x] 构建首页 - **进行中**
- [ ] 构建资讯首页
- [ ] 构建排行榜页面
- [ ] 构建工具详情页
- [ ] 构建资讯详情页

## 📁 项目结构

```
airankbox-ssg/
├── assets/
│   └── css/
│       └── main.css           # 主样式文件（已完成）
├── components/
│   ├── TopNavigation.vue      # 顶部导航（已完成）
│   ├── Footer.vue             # 页脚组件（已完成）
│   ├── ToolCard.vue           # 工具卡片组件（待创建）
│   ├── NewsCard.vue           # 资讯卡片组件（待创建）
│   ├── SearchBar.vue          # 搜索栏组件（待创建）
│   └── LoadingSpinner.vue     # 加载动画组件（待创建）
├── layouts/
│   └── default.vue            # 默认布局（已完成）
├── pages/
│   ├── index.vue              # 首页（待创建）
│   ├── news/
│   │   ├── index.vue          # 资讯首页（待创建）
│   │   └── [id].vue           # 资讯详情页（待创建）
│   ├── ranking.vue            # 排行榜页面（待创建）
│   ├── tools/
│   │   └── [id].vue           # 工具详情页（待创建）
│   └── search.vue             # 搜索结果页（待创建）
├── types/
│   ├── index.ts               # 通用类型（已完成）
│   ├── tools.ts               # 工具类型（已完成）
│   └── news.ts                # 资讯类型（已完成）
├── utils/
│   ├── api.ts                 # API客户端（已完成）
│   └── services/
│       ├── index.ts           # 服务入口（已完成）
│       ├── toolsService.ts    # 工具服务（已完成）
│       └── newsService.ts     # 资讯服务（已完成）
├── nuxt.config.ts             # Nuxt配置（已完成）
└── package.json               # 依赖配置（已完成）
```

## 🎯 核心功能规划

### 首页功能
- [ ] 搜索栏组件
- [ ] 热门工具展示
- [ ] 最新工具展示
- [ ] 分类工具展示
- [ ] 广告横幅展示
- [ ] 懒加载优化

### 资讯首页功能
- [ ] 推荐资讯九宫格
- [ ] 最新资讯列表
- [ ] 无限滚动加载
- [ ] 分类筛选
- [ ] 搜索功能

### 排行榜功能
- [ ] 角色分类标签
- [ ] 排名列表展示
- [ ] 分页功能
- [ ] 排名徽章系统
- [ ] 筛选和排序

### 工具详情页功能
- [ ] 工具基本信息展示
- [ ] 截图轮播
- [ ] 相似工具推荐
- [ ] SEO优化
- [ ] 分享功能

### 资讯详情页功能
- [ ] Markdown内容渲染
- [ ] 面包屑导航
- [ ] 相关资讯推荐
- [ ] 标签展示
- [ ] 阅读统计

## 🔧 技术栈

### 核心框架
- **Nuxt 3** - Vue.js框架，支持SSG
- **Vue 3** - 渐进式JavaScript框架
- **TypeScript** - 类型安全的JavaScript

### 样式和UI
- **Tailwind CSS** - 原子化CSS框架
- **Heroicons** - SVG图标库
- **响应式设计** - 移动端优先

### 数据管理
- **Axios** - HTTP客户端
- **自定义API服务** - 统一的数据获取层
- **类型安全** - 完整的TypeScript类型定义

### 构建和部署
- **SSG** - 静态站点生成
- **SEO优化** - 结构化数据和meta标签
- **性能优化** - 代码分割和懒加载

## 📊 数据库结构（已分析）

### 核心表结构
- **ai_tools** - AI工具表（916条记录）
- **ai_news** - AI资讯表（564条记录）
- **categories** - 分类表（47条记录）
- **ai_rank_result** - 排行结果表（3,114条记录）
- **advertisements** - 广告表（12条记录）

### API接口（生产环境）

#### 🔗 真实数据接口列表
**基础URL**: `https://airankbox.com/api`

| 功能 | 方法 | 接口地址 | 说明 |
|------|------|----------|------|
| 所有工具 | GET | `/all-tools` | 获取所有工具（无详情） |
| 所有分类 | GET | `/categories` | 获取所有分类信息 |
| 工具详情 | POST | `/tools/{id}/view` | 获取工具详情（如：offerinai） |
| 最新资讯 | GET | `/news/latest?limit=10` | 获取最新资讯（可设置数量） |
| 推荐资讯 | GET | `/news?featured=true&pageSize=6` | 获取推荐资讯（首页展示） |
| 热门工具 | GET | `/tools-filtered?limit=6&trending=1` | 获取热门工具 |
| 资讯分页 | GET | `/news?page=1&pageSize=12` | 分页获取所有资讯 |
| 资讯详情 | GET | `/news/{id}` | 获取资讯详情（如：702） |
| 排行榜 | GET | `/ranking-tools?role={role}&page=1&limit=20&exclude_models=true` | 按角色获取排行榜 |
| 所有角色 | GET | `/ai-tool-roles` | 获取所有角色分类 |

#### 📊 接口示例
```bash
# 获取所有工具
curl https://airankbox.com/api/all-tools

# 获取分类
curl https://airankbox.com/api/categories

# 获取热门工具
curl "https://airankbox.com/api/tools-filtered?limit=6&trending=1"

# 获取最新资讯
curl "https://airankbox.com/api/news/latest?limit=10"

# 获取推荐资讯
curl "https://airankbox.com/api/news?featured=true&pageSize=6"

# 获取资讯分页列表
curl "https://airankbox.com/api/news?page=1&pageSize=12"

# 获取排行榜
curl "https://airankbox.com/api/ranking-tools?role=developer&page=1&limit=20&exclude_models=true"
```

#### 🔧 SSG构建时数据获取
- **构建时调用**：所有GET接口在构建时获取并生成静态文件
- **运行时调用**：POST接口（如浏览统计）在客户端调用
- **CORS支持**：生产接口支持跨域请求

## 🚀 下一步开发计划

### 阶段一：基础组件完善
1. 创建ToolCard工具卡片组件
2. 创建NewsCard资讯卡片组件
3. 创建SearchBar搜索组件
4. 创建LoadingSpinner加载组件

### 阶段二：首页完整实现
1. 搜索栏集成
2. 热门工具展示
3. 最新工具展示
4. 分类工具展示
5. 广告横幅集成
6. 懒加载优化

### 阶段三：资讯页面实现
1. 资讯首页布局
2. 推荐资讯九宫格
3. 资讯列表展示
4. 无限滚动实现
5. 资讯详情页

### 阶段四：排行榜实现
1. 排行榜页面布局
2. 角色分类功能
3. 排名列表展示
4. 分页和筛选

### 阶段五：工具详情页
1. 工具详情布局
2. 截图轮播功能
3. 相似工具推荐
4. SEO优化完善

### 阶段六：优化和完善
1. 性能优化
2. SEO完善
3. 错误处理
4. 测试和调试
5. 部署配置

## 📝 开发注意事项

### SSG优化要点
- 所有页面支持静态生成
- 动态路由预渲染
- API数据预获取
- 图片优化和懒加载

### SEO优化要点
- 动态meta标签
- 结构化数据
- 语义化HTML
- 面包屑导航
- 内链优化

### 性能优化要点
- 组件懒加载
- 图片懒加载
- 代码分割
- 缓存策略
- 预加载优化

### 响应式设计要点
- 移动端优先
- 触摸友好
- 性能考虑
- 可访问性

## 🔍 质量保证

### 代码质量
- TypeScript类型检查
- 组件复用性
- 代码注释完整
- 一致的代码风格

### 用户体验
- 加载速度优化
- 交互反馈及时
- 错误处理友好
- 无障碍访问支持

### SEO效果
- 搜索引擎友好
- 结构化数据完整
- 页面加载速度快
- 移动端优化完善

## 🏗️ SSG架构重构计划

### 📊 站点特点分析
- **数据量**：5000+工具，564篇资讯，47个分类
- **更新频率**：中等 - 工具和资讯定期更新
- **SEO需求**：高 - 排行榜站点需要优秀搜索引擎表现
- **用户交互**：搜索、筛选、浏览统计、无限滚动

### 🎯 选择方案：混合模式 (Static + Hydration)

#### 核心思路
- **构建时预获取** - 核心数据静态化，保证SEO和首屏速度
- **客户端增强** - 动态功能通过客户端实现
- **最佳平衡** - 兼顾性能、SEO、功能完整性

#### 🏗️ 架构设计

##### 1. 构建时静态化内容
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  nitro: {
    prerender: {
      routes: [
        '/',           // 首页 - 热门工具、分类概览
        '/ranking',    // 排行榜 - Top 100工具
        '/news',       // 资讯首页 - 推荐资讯
        // 动态生成：热门工具详情页 (Top 1000)
        // 动态生成：热门资讯详情页 (Top 100)
      ]
    }
  },
  hooks: {
    'build:before': async () => {
      // 预获取并缓存：
      // - 完整分类树 (47个分类)
      // - 热门工具数据 (Top 100)
      // - 最新工具数据 (最近50个)
      // - 推荐资讯数据 (最新20篇)
      // - 排行榜数据 (各分类Top 10)
    }
  }
})
```

##### 2. 静态数据文件结构
```
static/data/
├── categories.json          # 完整分类树
├── hot-tools.json          # 热门工具 Top 100
├── latest-tools.json       # 最新工具 Top 50
├── featured-news.json      # 推荐资讯 Top 20
├── ranking/
│   ├── overall.json        # 总排行榜
│   ├── ai-writing.json     # AI写作工具排行
│   └── ...                 # 各分类排行
└── tools/
    ├── [id].json          # 热门工具详情
    └── ...
```

##### 3. 客户端增强功能
```typescript
// 动态功能 - 客户端实现
onMounted(() => {
  // 🔍 实时搜索
  // 🔄 无限滚动加载
  // 📊 浏览量统计
  // 🏷️ 动态筛选排序
  // 💬 评论功能
  // 🔗 分享功能
})
```

#### 📈 预期效果
- ✅ **首屏加载** < 2s (静态内容)
- ✅ **SEO得分** > 90 (完整预渲染)
- ✅ **Core Web Vitals** 优秀
- ✅ **用户体验** 流畅交互
- ✅ **部署成本** 大幅降低 (纯静态)

#### 🚀 实施步骤
1. **数据层重构** - 构建时API调用 + 静态文件生成
2. **页面改造** - 静态数据 + 客户端增强
3. **路由优化** - 预渲染配置 + 动态路由
4. **性能优化** - 代码分割 + 懒加载
5. **部署配置** - Netlify/Vercel 静态部署

#### 🔧 当前问题修复
- ❌ 移除对 `localhost` API 的依赖
- ✅ 配置真实的构建时数据源
- ✅ 实现 `nuxt generate` 完整静态化
- ✅ 优化 `useLazyAsyncData` 使用方式

## 🔧 静态数据服务核心方案

### 问题背景
Nuxt开发模式下静态文件访问存在问题，直接访问 `/data/homepage.json` 返回空JSON。

### 解决方案：API路由代理
采用API路由代理静态文件的方案，绕过开发模式静态文件服务问题。

#### 核心文件
- **API路由**: `/server/api/data/[...path].get.ts` - 处理所有 `/api/data/*` 请求
- **静态数据服务**: `/utils/staticDataService.ts` - 统一数据获取接口

#### 解决方案架构
```typescript
// API路由自动映射静态文件
/api/data/homepage.json → public/data/homepage.json
/api/data/categories.json → public/data/categories.json
/api/data/tools/[id].json → public/data/tools/[id].json
/api/data/news/[id].json → public/data/news/[id].json
/api/data/ranking/[category].json → public/data/ranking/[category].json
```

#### 关键特性
- ✅ **安全访问**: 限制只能访问 `public/data` 目录
- ✅ **缓存优化**: 设置1小时缓存头提升性能  
- ✅ **错误处理**: 完善的404和500错误处理
- ✅ **开发兼容**: 解决开发模式静态文件服务问题
- ✅ **构建兼容**: 生产环境自动回退到静态文件

#### 使用方式
```typescript
// 在静态数据服务中使用API路由
const data = await $fetch('/api/data/homepage.json')
const tools = await $fetch('/api/data/hot-tools.json')
const news = await $fetch('/api/data/featured-news.json')
```

#### 实现代码示例
```typescript
// server/api/data/[...path].get.ts
export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path')
  const filePath = pathModule.join(process.cwd(), 'public/data', path)
  
  // 安全检查
  const dataDir = pathModule.join(process.cwd(), 'public/data')
  if (!pathModule.resolve(filePath).startsWith(dataDir)) {
    throw createError({ statusCode: 403 })
  }
  
  // 读取并返回JSON
  const content = await fs.readFile(filePath, 'utf-8')
  return JSON.parse(content)
})
```

### 📋 应用范围
此方案已应用于：
- ✅ 首页数据加载
- ✅ 分类数据获取
- ✅ 工具数据获取
- ✅ 资讯数据获取
- ✅ 排行榜数据获取
- 🔄 **下一步**: 最新资讯组件和推荐工具组件

---

**最后更新：** 2025-08-02
**项目状态：** 🔄 开发中 → 静态数据服务优化完成
**完成度：** 75% → 数据加载问题已解决