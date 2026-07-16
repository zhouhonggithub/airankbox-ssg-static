
# AIRankBox SSG 项目

## 📋 项目目标

基于现有Vue项目，创建Nuxt 3 SSG（静态站点生成）版本，完全复刻核心页面：
- 首页 - 工具展示和搜索
- 资讯首页 - 推荐资讯展示  
- 排行榜 - 分类工具排名
- 工具详情页 - 完整工具信息
- 资讯详情页 - Markdown内容展示

## 📁 项目结构

```
airankbox-ssg/
├── components/
│   ├── TopNavigation.vue      # 顶部导航
│   ├── Footer.vue             # 页脚组件
│   ├── ToolCard.vue           # 工具卡片
│   ├── NewsCard.vue           # 资讯卡片
│   ├── RelatedNews.vue        # 相关资讯
│   └── SimilarTools.vue       # 相似工具
├── pages/
│   ├── index.vue              # 首页
│   ├── ranking.vue            # 排行榜
│   ├── news/
│   │   ├── index.vue          # 资讯首页
│   │   └── [id].vue           # 资讯详情页
│   └── tools/
│       └── [id].vue           # 工具详情页
├── server/api/data/
│   └── [...path].get.ts       # 静态数据API代理
├── scripts/
│   ├── build-data-from-db.mjs # 数据库数据生成脚本
│   ├── deploy-static.sh       # 本地构建部署（8000端口）
│   └── deploy-remote-build.sh # 远程构建部署（4001端口）
├── utils/
│   └── staticDataService.ts   # 统一数据获取服务
├── types/
│   ├── index.ts               # 通用类型定义
│   ├── tools.ts               # 工具类型
│   └── news.ts                # 资讯类型
├── public/data/               # 静态数据文件
│   ├── homepage.json          # 首页数据
│   ├── categories.json        # 分类数据
│   ├── tools/                 # 工具详情数据
│   └── news/                  # 资讯详情数据
└── nuxt.config.ts             # Nuxt配置
```

## 🚀 远程服务器信息

### 服务器环境
- **服务器地址**: `root@120.26.232.29`

- **远程-管理员后台动态站点**: `/var/www/airankbox`
- **远程-用户访问站点**: `/var/www/airankbox-ssg`
- **生产数据库**: `/var/www/airankbox/server/ai_tools.db`

### 服务器目录结构
```
/var/www/airankbox-ssg/
├── dist/public/          # 静态站点输出 (nginx根目录)
├── scripts/              # 构建和部署脚本
├── components/           # Vue组件源码
├── pages/                # 页面源码
├── node_modules/         # 服务器端依赖
└── package.json          # 项目依赖配置
```

## 🛠️ 部署方案

### 方案A：远程构建（推荐 - 4001端口）

**🚀 一键部署命令：**
```bash
./scripts/deploy-remote-build.sh
```

**特点：**
- ✅ 源代码同步到服务器
- ✅ 服务器端安装依赖和构建
- ✅ 使用生产数据库生成最新数据
- ✅ 自动配置nginx (4001端口)
- ✅ 数据实时性最佳

### 方案B：本地构建（备用 - 8000端口）

**📦 备用部署命令：**
```bash
./scripts/deploy-static.sh
```

**特点：**
- 📱 本地构建静态文件
- 📤 上传构建结果到服务器
- 🔄 服务器端重新生成数据文件

### Nginx配置
- **远程构建**: `/etc/nginx/conf.d/ssg-4001.conf`
- **本地构建**: `/etc/nginx/conf.d/ssg-8000.conf`
- **共享资源**: 自动从 `/var/www/airankbox/uploads` 复制

## 📊 数据源配置

### API接口（生产环境）
**基础URL**: `https://airankbox.com/api`

| 功能 | 接口地址 | 说明 |
|------|----------|------|
| 所有工具 | `/all-tools` | 完整工具列表 |
| 所有分类 | `/categories` | 分类信息 |
| 工具详情 | `/tools/{id}/view` | 工具详情（POST） |
| 热门工具 | `/tools-filtered?limit=6&trending=1` | 首页热门工具 |
| 推荐资讯 | `/news?featured=true&pageSize=6` | 首页推荐资讯 |
| 最新资讯 | `/news/latest?limit=10` | 最新资讯 |
| 排行榜 | `/ranking-tools?role={role}&page=1&limit=20` | 分类排行榜 |

### 数据生成流程
1. **构建时**: 执行 `scripts/build-data-from-db.mjs`
2. **数据源**: 生产环境SQLite数据库
3. **输出**: `public/data/` 目录下的JSON文件
4. **访问**: 通过 `/api/data/` API路由代理

## 🔧 访问地址

- **错误日志**: `/var/log/nginx/ssg-*-error.log`
- **访问日志**: `/var/log/nginx/ssg-*-access.log`

---

**最后更新**: 2025-08-08  
**项目状态**: ✅ 远程构建部署方案已完成  

**🚀 推荐部署命令**: 
```bash
./scripts/deploy-remote-build.sh
```
