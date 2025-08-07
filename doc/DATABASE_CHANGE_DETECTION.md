# 本项目数据库变化检测技术详解

## 🎯 检测方案概述

本项目采用 **文件系统级别的修改时间检测** 方案来监控SQLite数据库的变化，这是一种简单、高效、可靠的检测方法。

## 🔍 核心检测技术

### 1. 文件修改时间（mtime）检测

**技术原理**：
- 监控SQLite数据库文件的 `mtime`（最后修改时间）
- 当数据库有任何写操作时，操作系统会自动更新文件的修改时间
- 通过比较当前修改时间与上次检查时间，判断是否有变化

**实现代码**：
```javascript
// scripts/auto-update-static.mjs 中的核心检测逻辑
async function checkDatabaseUpdate() {
  try {
    // 获取数据库文件状态
    const dbStats = await fs.stat(CONFIG.dbPath)  // './data/airankbox.db'
    const lastModified = dbStats.mtime
    
    // 读取上次检查时间
    let lastCheckFile = '.last-db-check'
    let lastCheck = new Date(0)
    
    try {
      const lastCheckData = await fs.readFile(lastCheckFile, 'utf8')
      lastCheck = new Date(lastCheckData.trim())
    } catch (error) {
      // 首次运行，创建检查记录
      log.info('首次运行，创建检查记录文件')
    }
    
    // 比较时间
    if (lastModified > lastCheck) {
      log.success('检测到数据库更新！')
      
      // 更新检查时间记录
      await fs.writeFile(lastCheckFile, lastModified.toISOString())
      
      return { updated: true, lastModified, lastCheck }
    } else {
      log.info('数据库无更新')
      return { updated: false, lastModified, lastCheck }
    }
  } catch (error) {
    log.error(`检查数据库更新失败: ${error.message}`)
    return { updated: false, error: error.message }
  }
}
```

### 2. 检查时间持久化

**存储机制**：
- 使用 `.last-db-check` 文件存储上次检查的时间戳
- 格式：ISO 8601 时间字符串（如：`2025-08-04T19:47:41.123Z`）
- 每次检测到更新后，自动更新此文件

**文件内容示例**：
```
2025-08-04T19:47:41.123Z
```

### 3. 时间比较逻辑

```bash
# update-deploy.sh 中的Bash实现
check_database_update() {
  # 获取数据库修改时间（Unix时间戳）
  DB_MTIME=$(stat -c %Y "$DB_PATH" 2>/dev/null || stat -f %m "$DB_PATH" 2>/dev/null)
  
  # 获取上次检查时间
  if [ -f "$LAST_CHECK_FILE" ]; then
    LAST_CHECK=$(cat "$LAST_CHECK_FILE")
  else
    LAST_CHECK=0
  fi
  
  # 比较时间戳
  if [ "$DB_MTIME" -gt "$LAST_CHECK" ]; then
    echo "检测到数据库更新！"
    echo "$DB_MTIME" > "$LAST_CHECK_FILE"
    return 0  # 有更新
  else
    echo "数据库无更新"
    return 1  # 无更新
  fi
}
```

## 🛠️ 技术特点

### ✅ 优点

1. **简单可靠**
   - 依赖操作系统文件系统，无需复杂的数据库触发器
   - 任何对数据库的写操作都会更新文件修改时间

2. **高性能**
   - 只需要一次文件系统调用 `stat()`
   - 不需要连接数据库或执行SQL查询
   - 检测开销极小

3. **兼容性好**
   - 适用于所有操作系统（Linux、macOS、Windows）
   - 不依赖特定的数据库版本或功能

4. **无侵入性**
   - 不需要修改数据库结构
   - 不需要添加触发器或存储过程
   - 对原有应用无影响

### ⚠️ 限制

1. **粒度限制**
   - 只能检测到文件级别的变化，无法区分具体是哪张表或哪条记录
   - 无法区分INSERT、UPDATE、DELETE操作类型

2. **时间精度**
   - 依赖文件系统的时间精度（通常是秒级）
   - 同一秒内的多次操作可能只记录一次修改时间

3. **外部依赖**
   - 依赖文件系统正确维护修改时间
   - 如果手动修改文件时间可能导致误判

## 🔄 检测流程

### 1. 定时检查模式

```mermaid
graph TD
    A[启动监控] --> B[每30分钟执行检查]
    B --> C[读取数据库文件mtime]
    C --> D[读取上次检查时间]
    D --> E{时间比较}
    E -->|有更新| F[触发重新生成]
    E -->|无更新| G[继续等待]
    F --> H[备份当前版本]
    H --> I[重新生成静态站点]
    I --> J[部署新版本]
    J --> K[发送通知]
    K --> L[更新检查时间]
    L --> G
    G --> B
```

### 2. 实时监控模式

```javascript
// 持续监控实现
setInterval(async () => {
  const result = await checkDatabaseUpdate()
  if (result.updated) {
    await executeUpdate()
  }
}, CONFIG.checkInterval * 60 * 1000)  // 默认30分钟
```

## 🚀 实际应用场景

### 场景1：内容管理员更新工具信息
```sql
-- 数据库操作
UPDATE ai_tools SET description = '新的工具描述' WHERE id = 123;
```
↓
```bash
# 自动检测流程
1. 数据库文件 mtime 更新：2025-08-04 20:15:30
2. 检测脚本发现：mtime > lastCheck
3. 触发重新生成静态站点
4. 更新 .last-db-check：2025-08-04T20:15:30Z
```

### 场景2：批量导入新工具
```sql
-- 批量插入操作
INSERT INTO ai_tools (name, description, ...) VALUES 
  ('Tool1', 'Desc1', ...),
  ('Tool2', 'Desc2', ...),
  ...
```
↓
```bash
# 检测结果
1. 单次事务完成后，文件 mtime 更新一次
2. 检测到变化，触发完整站点重新生成
3. 新工具自动出现在网站上
```

## 🔧 配置选项

### 环境变量配置
```bash
# 数据库文件路径
DB_PATH=./data/airankbox.db

# 检查间隔（分钟）
CHECK_INTERVAL=30

# 检查时间存储文件
LAST_CHECK_FILE=.last-db-check
```

### 自定义检测函数
```javascript
// 可以扩展为更精细的检测
async function advancedDatabaseCheck() {
  // 1. 文件修改时间检测（当前方案）
  const fileChanged = await checkFileModificationTime()
  
  // 2. 可选：数据库内部检测
  const dataChanged = await checkDatabaseContent()
  
  // 3. 可选：特定表检测
  const tablesChanged = await checkSpecificTables([
    'ai_tools', 'ai_news', 'categories'
  ])
  
  return fileChanged || dataChanged || tablesChanged
}
```

## 📊 监控和日志

### 检测日志示例
```
[2025-08-04T20:47:41Z] [INFO] 执行定期检查...
[2025-08-04T20:47:41Z] [INFO] 数据库最后修改: 2025-08-04T20:15:30Z
[2025-08-04T20:47:41Z] [INFO] 上次检查时间: 2025-08-04T19:47:41Z
[2025-08-04T20:47:41Z] [SUCCESS] 检测到数据库更新！
[2025-08-04T20:47:41Z] [INFO] 开始重新生成静态站点...
[2025-08-04T20:49:15Z] [SUCCESS] 静态站点更新完成，耗时: 94秒
```

### 状态查询
```bash
# 查看当前检测状态
npm run update:status

# 输出示例：
# 数据库: ./data/airankbox.db (2.1MB, 修改时间: 2025-08-04 20:15:30)
# 上次检查: 2025-08-04 20:47:41
# 当前部署: current-deploy (97MB, 1363 个文件)
# 监控状态: 运行中
```

## 🎯 总结

本项目采用的 **文件修改时间检测** 方案具有以下特点：

- **技术简单**：基于操作系统文件系统特性
- **性能优秀**：检测开销极小，适合高频检查
- **可靠性高**：任何数据库写操作都会被检测到
- **维护简单**：无需复杂配置，开箱即用

这种方案非常适合像AI工具箱这样的内容管理场景，能够确保静态站点与数据库保持同步，同时保持系统的简洁性和可维护性。