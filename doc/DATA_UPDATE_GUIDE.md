# 数据库更新后静态站点同步方案

当数据库中的工具或资讯数据更新后，静态站点需要重新生成以保持数据同步。本文档提供了完整的自动化更新解决方案。

## 🎯 解决方案概述

### 核心思路
1. **监控数据库变化** - 定期检查数据库文件修改时间
2. **自动重新生成** - 检测到更新后自动重新生成静态站点
3. **智能部署** - 备份旧版本，部署新版本，支持回滚
4. **多种触发方式** - 支持定时检查、手动触发、Webhook触发

## 📁 新增文件说明

### 1. 核心脚本
- **`scripts/auto-update-static.mjs`** - 主要的自动更新脚本
- **`scripts/webhook-deploy.mjs`** - Webhook服务器，支持远程触发
- **`update-deploy.sh`** - 统一的更新部署命令行工具

### 2. 配置文件
- **`.last-db-check`** - 记录上次数据库检查时间（自动生成）
- **`current-deploy/`** - 当前部署的静态站点目录
- **`deploy-backups/`** - 历史版本备份目录

## 🚀 使用方法

### 基础命令

```bash
# 1. 初始化环境（首次使用）
npm run update:setup

# 2. 检查数据库更新并部署
npm run update:check

# 3. 强制重新生成（不检查数据库修改时间）
npm run update:force

# 4. 启动监控模式（持续运行，定期检查）
npm run update:monitor

# 5. 查看当前状态
npm run update:status

# 6. 回滚到上一个版本
npm run update:rollback
```

### 方案一：定时任务（推荐）

使用cron定时任务，每30分钟自动检查一次：

```bash
# 编辑crontab
crontab -e

# 添加定时任务（每30分钟检查一次）
*/30 * * * * cd /path/to/airankbox-ssg && npm run update:check >> logs/update.log 2>&1

# 可选：每天凌晨2点强制重新生成
0 2 * * * cd /path/to/airankbox-ssg && npm run update:force >> logs/update.log 2>&1
```

### 方案二：持续监控模式

启动一个持续运行的监控进程：

```bash
# 启动监控（在后台持续运行）
npm run update:monitor

# 查看监控日志
tail -f update-deploy.log

# 停止监控
pkill -f "auto-update-static.mjs monitor"
```

### 方案三：Webhook触发

启动Webhook服务器，支持远程触发更新：

```bash
# 启动Webhook服务器
WEBHOOK_SECRET=your-secret-key npm run webhook:start

# 服务器将监听3001端口
# 可以通过POST请求触发更新
curl -X POST http://localhost:3001/webhook/deploy \
  -H "Content-Type: application/json" \
  -d '{"secret": "your-secret-key", "source": "manual"}'
```

### 方案四：systemd服务（Linux推荐）

创建系统服务，开机自启动：

```bash
# 1. 初始化环境（会创建服务文件）
npm run update:setup

# 2. 安装服务
sudo cp airankbox-monitor.service /etc/systemd/system/
sudo systemctl enable airankbox-monitor
sudo systemctl start airankbox-monitor

# 3. 查看服务状态
sudo systemctl status airankbox-monitor

# 4. 查看服务日志
sudo journalctl -u airankbox-monitor -f
```

## ⚙️ 配置选项

### 环境变量配置

```bash
# 检查间隔（分钟，默认30）
export CHECK_INTERVAL=30

# 自动部署开关
export AUTO_DEPLOY=true

# 通知Webhook地址
export DEPLOY_WEBHOOK=https://hooks.slack.com/services/xxx

# 邮件通知开关
export EMAIL_NOTIFY=true

# Webhook服务器端口
export WEBHOOK_PORT=3001

# Webhook密钥
export WEBHOOK_SECRET=your-secret-key
```

### 配置文件示例

创建 `.env` 文件：

```bash
# AI工具箱更新配置
CHECK_INTERVAL=30
AUTO_DEPLOY=true
DEPLOY_WEBHOOK=https://your-webhook-url
EMAIL_NOTIFY=false
WEBHOOK_PORT=3001
WEBHOOK_SECRET=your-very-secure-secret-key
```

## 📊 更新流程详解

### 自动更新流程

1. **检查数据库** - 比较数据库文件修改时间与上次检查时间
2. **备份当前版本** - 将当前部署备份到 `deploy-backups/` 目录
3. **重新生成数据** - 执行 `npm run generate` 重新生成静态站点
4. **部署新版本** - 将新生成的文件复制到 `current-deploy/` 目录
5. **发送通知** - 通过Webhook或邮件发送更新通知
6. **记录信息** - 创建部署信息文件，记录版本和统计数据

### 目录结构

```
airankbox-ssg/
├── current-deploy/              # 当前部署目录
│   ├── index.html
│   ├── _nuxt/
│   ├── data/
│   └── deploy-info.json        # 部署信息
├── deploy-backups/              # 备份目录
│   ├── backup-20250804_143022/
│   ├── backup-20250804_150011/
│   └── ...
├── scripts/
│   ├── auto-update-static.mjs   # 自动更新脚本
│   └── webhook-deploy.mjs       # Webhook服务器
├── logs/
│   ├── update-deploy.log        # 更新日志
│   └── cron.log                 # Cron任务日志
├── .last-db-check               # 上次检查时间
└── update-deploy.sh             # 命令行工具
```

## 🔔 通知配置

### Slack通知

```bash
# 设置Slack Webhook URL
export DEPLOY_WEBHOOK=https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX

# 通知消息格式
{
  "text": "🎉 静态站点更新成功！\n时间: 2025-08-04T19:47:41Z\n文件数: 1363\n大小: 97MB",
  "timestamp": "2025-08-04T19:47:41Z",
  "status": "success"
}
```

### 企业微信通知

修改 `auto-update-static.mjs` 中的通知函数：

```javascript
async function sendNotification(message, isError = false) {
  const webhookUrl = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=xxx'
  
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      msgtype: 'text',
      text: { content: message }
    })
  })
}
```

## 🛠️ 高级配置

### 1. 数据库监控优化

监控特定表的更新而不是整个数据库文件：

```javascript
// 在 auto-update-static.mjs 中添加
async function checkTableUpdates() {
  const db = new Database(CONFIG.dbPath)
  
  // 检查关键表的最新更新时间
  const queries = [
    "SELECT MAX(updated_at) as latest FROM ai_tools",
    "SELECT MAX(updated_at) as latest FROM ai_news", 
    "SELECT MAX(updated_at) as latest FROM categories"
  ]
  
  for (const query of queries) {
    const result = db.prepare(query).get()
    // 比较更新时间逻辑
  }
}
```

### 2. 增量更新

只更新变化的数据，而不是全量重新生成：

```javascript
async function incrementalUpdate() {
  // 检查哪些工具或资讯发生了变化
  // 只重新生成相关的JSON文件和HTML页面
  // 适用于大型站点优化构建时间
}
```

### 3. CDN缓存清理

更新后自动清理CDN缓存：

```javascript
async function clearCDNCache() {
  // 阿里云CDN
  // 腾讯云CDN  
  // CloudFlare CDN
  // 自动清理缓存确保用户看到最新内容
}
```

## 🚨 故障处理

### 常见问题

1. **构建失败**
   ```bash
   # 查看详细错误日志
   npm run update:check
   
   # 手动重试
   npm run update:force
   ```

2. **权限问题**
   ```bash
   # 确保脚本有执行权限
   chmod +x update-deploy.sh
   chmod +x scripts/*.mjs
   ```

3. **监控进程异常退出**
   ```bash
   # 检查进程状态
   npm run update:status
   
   # 重启监控
   npm run update:monitor
   ```

4. **回滚操作**
   ```bash
   # 查看可用备份
   ls -la deploy-backups/
   
   # 回滚到上一版本
   npm run update:rollback
   ```

### 监控脚本

创建健康检查脚本：

```bash
#!/bin/bash
# health-check.sh

# 检查部署目录是否存在
if [ ! -d "current-deploy" ]; then
    echo "ERROR: 部署目录不存在"
    exit 1
fi

# 检查关键文件
if [ ! -f "current-deploy/index.html" ]; then
    echo "ERROR: 主页文件缺失"
    exit 1
fi

# 检查监控进程
if ! pgrep -f "auto-update-static.mjs monitor" > /dev/null; then
    echo "WARNING: 监控进程未运行"
fi

echo "OK: 系统状态正常"
```

## 📈 性能优化

### 1. 并行构建

```javascript
// 并行处理工具和资讯数据
await Promise.all([
  generateToolsData(),
  generateNewsData(), 
  generateRankingData()
])
```

### 2. 智能缓存

```javascript
// 只重新生成发生变化的数据文件
const changedTools = await getChangedTools()
const changedNews = await getChangedNews()

// 跳过未变化的数据处理
```

### 3. 资源优化

```bash
# 压缩图片
npm install -g imagemin-cli
imagemin current-deploy/images/* --out-dir=current-deploy/images/

# 启用Gzip压缩
gzip -r current-deploy/
```

## 🔒 安全考虑

### 1. Webhook安全

- 使用强密钥验证请求
- 限制访问IP地址
- 启用HTTPS

### 2. 文件权限

```bash
# 设置适当的文件权限
chmod 755 current-deploy/
chmod 644 current-deploy/*
chmod 600 .env
```

### 3. 日志轮转

```bash
# 防止日志文件过大
logrotate /etc/logrotate.d/airankbox
```

---

通过这套完整的自动化更新方案，你可以实现：

✅ **自动检测** - 数据库更新后自动触发重新生成  
✅ **多种触发方式** - 定时任务、持续监控、Webhook等  
✅ **安全备份** - 自动备份旧版本，支持一键回滚  
✅ **智能通知** - 更新成功/失败通知到Slack等平台  
✅ **性能优化** - 只在数据变化时才重新生成  
✅ **故障恢复** - 完善的错误处理和恢复机制  

现在你的静态站点可以与数据库保持实时同步，无需手动干预！🎉