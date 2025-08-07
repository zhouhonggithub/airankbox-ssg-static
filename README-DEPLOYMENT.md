# Git部署方案使用指南

## 📋 概述

基于Git的服务器端构建部署方案，源代码通过Git仓库管理，在生产服务器上进行完整的构建和部署。

## 🏗️ 架构设计

### 双系统架构
- **原AIRankBox系统**: 继续作为后台管理系统 (`/admin`路由)
- **新SSG系统**: 为用户提供高性能的静态页面服务
- **共享资源**: 数据库、上传文件、图片等资源共享
- **Nginx路由**: 智能路由分发请求到不同系统

### 部署流程
```
本地开发 → Git仓库 → 服务器拉取 → 服务器构建 → 自动部署
```

## 🚀 快速开始

### 1. 环境准备

首先在服务器上设置Git部署环境：

```bash
# 替换为你的实际Git仓库地址
./scripts/setup-git-deployment.sh https://github.com/your-username/airankbox-ssg.git
```

### 2. 首次部署

```bash
# 本地执行 - 推送代码并触发部署
./scripts/deploy-git.sh
```

### 3. 日常更新

```bash
# 1. 修改代码
# 2. 提交并推送
git add .
git commit -m "更新功能"
git push origin main

# 3. 部署到服务器
./scripts/deploy-git.sh
```

## 📁 脚本说明

### 核心部署脚本

| 脚本 | 用途 | 运行环境 |
|------|------|----------|
| `deploy-git.sh` | 本地Git部署脚本 | 本地 |
| `setup-git-deployment.sh` | 服务器环境设置 | 本地→服务器 |
| `server-auto-deploy.sh` | 服务器自动部署 | 服务器 |
| `webhook-deploy.js` | Webhook服务 | 服务器 |
| `webhook-service.sh` | Webhook服务管理 | 服务器 |

### 部署脚本功能对比

#### `deploy-git.sh` - 本地Git部署
```bash
./scripts/deploy-git.sh
```
- ✅ 提交最新代码到Git
- ✅ SSH到服务器执行部署
- ✅ 完整的构建流程
- ✅ 立即反馈部署结果

#### `server-auto-deploy.sh` - 服务器自动部署
```bash
# 在服务器上直接执行
/usr/local/bin/airankbox-deploy

# 或通过systemd服务
systemctl start airankbox-deploy
```
- ✅ 完整的环境检查
- ✅ Git代码更新
- ✅ 依赖安装
- ✅ 数据同步
- ✅ 静态构建
- ✅ Nginx配置
- ✅ 健康检查
- ✅ 详细日志记录

#### Webhook自动部署
```bash
# 安装webhook服务
./scripts/webhook-service.sh install

# 启动服务
./scripts/webhook-service.sh start
```
- ✅ 监听Git仓库推送事件
- ✅ 自动触发部署
- ✅ 支持GitHub/GitLab
- ✅ 签名验证安全
- ✅ 完整的日志记录

## 🔧 高级配置

### 1. Webhook自动部署

设置Webhook可以实现代码推送后自动部署：

```bash
# 1. 在服务器安装webhook服务
ssh root@your-server "cd /var/www/airankbox-ssg && ./scripts/webhook-service.sh install"

# 2. 启动webhook服务
ssh root@your-server "./scripts/webhook-service.sh start"

# 3. 在Git仓库设置Webhook
# GitHub: Settings → Webhooks → Add webhook
# URL: http://your-server:9527/webhook/github
# Secret: airankbox-ssg-webhook-secret
```

### 2. 定时自动部署

设置定时任务，定期自动部署最新代码：

```bash
# 每天凌晨2点自动部署
crontab -e
# 添加：0 2 * * * /usr/local/bin/airankbox-deploy >> /var/log/airankbox-ssg-deploy.log 2>&1
```

### 3. 环境变量配置

在服务器上设置环境变量：

```bash
# /etc/environment 或 ~/.bashrc
export DATABASE_PATH="/var/www/airankbox/server/ai_tools.db"
export WEBHOOK_SECRET="your-webhook-secret"
export NODE_ENV="production"
```

## 📊 监控和日志

### 查看部署日志
```bash
# 部署日志
tail -f /var/log/airankbox-ssg-deploy.log

# Webhook日志
tail -f /var/log/airankbox-webhook.log

# 系统日志
journalctl -u airankbox-deploy -f
journalctl -u airankbox-webhook -f
```

### 服务状态检查
```bash
# 检查webhook服务
systemctl status airankbox-webhook

# 检查nginx状态
systemctl status nginx

# 检查服务器资源
htop
df -h
```

### 健康检查
```bash
# 手动健康检查
curl http://localhost:9527/health
curl http://localhost:9527/status

# 检查网站可访问性
curl -I https://airankbox.com
```

## 🔒 安全配置

### 1. SSH密钥配置
```bash
# 生成SSH密钥（如果使用SSH Git仓库）
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa
```

### 2. 防火墙配置
```bash
# 只允许必要端口
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP
ufw allow 443/tcp   # HTTPS
ufw allow 9527/tcp  # Webhook (可选，可设置内网访问)
ufw enable
```

### 3. Nginx安全配置
```bash
# 在nginx配置中添加安全头
add_header X-Frame-Options DENY;
add_header X-Content-Type-Options nosniff;
add_header X-XSS-Protection "1; mode=block";
```

## 🐛 故障排除

### 常见问题

#### 1. Git仓库访问问题
```bash
# 检查Git仓库连接
git ls-remote https://github.com/your-repo.git

# SSH仓库权限问题
ssh -T git@github.com
```

#### 2. Node.js版本问题
```bash
# 检查Node.js版本
node --version
npm --version

# 更新Node.js (Ubuntu)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### 3. 权限问题
```bash
# 修复文件权限
chown -R www-data:www-data /var/www/airankbox-ssg
chmod -R 755 /var/www/airankbox-ssg
```

#### 4. 数据库访问问题
```bash
# 检查数据库文件
ls -la /var/www/airankbox/server/ai_tools.db

# 检查数据库内容
sqlite3 /var/www/airankbox/server/ai_tools.db ".tables"
```

#### 5. Nginx配置问题
```bash
# 测试nginx配置
nginx -t

# 重载配置
nginx -s reload

# 检查nginx错误日志
tail -f /var/log/nginx/error.log
```

### 回滚部署

如果部署出现问题，可以快速回滚：

```bash
# 1. 回滚到上一个Git提交
cd /var/www/airankbox-ssg
git reset --hard HEAD~1

# 2. 重新构建
npm run generate

# 3. 重载nginx
nginx -s reload
```

## 📈 性能优化

### 1. 构建优化
```bash
# 使用并行构建
NODE_OPTIONS="--max-old-space-size=4096" npm run generate

# 清理缓存
rm -rf .nuxt dist node_modules/.cache
```

### 2. 静态资源优化
- ✅ 图片压缩和懒加载
- ✅ CSS/JS压缩和合并
- ✅ CDN加速
- ✅ 浏览器缓存策略

### 3. 服务器优化
```bash
# 开启nginx gzip压缩
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

# 设置适当的worker进程数
worker_processes auto;
worker_connections 1024;
```

## 🔄 更新和维护

### 定期维护任务

1. **系统更新**
```bash
apt update && apt upgrade
```

2. **日志清理**
```bash
logrotate /etc/logrotate.conf
```

3. **磁盘清理**
```bash
# 清理旧的构建文件
find /var/www/airankbox-ssg -name "node_modules" -type d -mtime +30 -exec rm -rf {} +
```

4. **数据库维护**
```bash
# 数据库优化
sqlite3 /var/www/airankbox/server/ai_tools.db "VACUUM;"
```

### 版本管理

使用Git标签管理版本：

```bash
# 创建版本标签
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# 部署特定版本
git checkout v1.0.0
/usr/local/bin/airankbox-deploy
```

## 📞 支持

如果遇到问题，可以：

1. 查看详细日志文件
2. 检查系统资源使用情况
3. 验证Git仓库和网络连接
4. 确认所有服务正常运行

---

**最后更新**: 2024-08-07
**文档版本**: 1.0.0