#!/usr/bin/env node

/**
 * 自动更新静态数据脚本
 * 用于数据库更新后重新生成和部署静态站点
 */

import { execSync, spawn } from 'child_process'
import fs from 'fs/promises'
import path from 'path'

// 配置信息
const CONFIG = {
  // 数据库连接
  dbPath: './data/airankbox.db',
  
  // 构建相关
  buildCommand: 'npm run generate',
  outputDir: 'dist/public',
  
  // 部署相关
  deployDir: 'current-deploy',
  backupDir: 'deploy-backups',
  
  // 通知配置
  webhook: process.env.DEPLOY_WEBHOOK,
  emailNotify: process.env.EMAIL_NOTIFY === 'true',
  
  // 检查间隔（分钟）
  checkInterval: parseInt(process.env.CHECK_INTERVAL) || 30,
  
  // 自动部署开关
  autoDeploy: process.env.AUTO_DEPLOY === 'true'
}

// 颜色输出
const colors = {
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
}

const log = {
  info: (msg) => console.log(`${colors.blue}[INFO]${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}[SUCCESS]${colors.reset} ${msg}`),
  warning: (msg) => console.log(`${colors.yellow}[WARNING]${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}[ERROR]${colors.reset} ${msg}`)
}

/**
 * 检查数据库是否有更新
 */
async function checkDatabaseUpdate() {
  try {
    // 检查数据库文件的修改时间
    const dbStats = await fs.stat(CONFIG.dbPath)
    const lastModified = dbStats.mtime
    
    // 读取上次检查时间
    let lastCheckFile = '.last-db-check'
    let lastCheck = new Date(0)
    
    try {
      const lastCheckData = await fs.readFile(lastCheckFile, 'utf8')
      lastCheck = new Date(lastCheckData.trim())
    } catch (error) {
      // 文件不存在，创建初始时间
      log.info('首次运行，创建检查记录文件')
    }
    
    log.info(`数据库最后修改: ${lastModified.toISOString()}`)
    log.info(`上次检查时间: ${lastCheck.toISOString()}`)
    
    if (lastModified > lastCheck) {
      log.success('检测到数据库更新！')
      
      // 更新检查时间
      await fs.writeFile(lastCheckFile, lastModified.toISOString())
      
      return {
        updated: true,
        lastModified,
        lastCheck
      }
    } else {
      log.info('数据库无更新')
      return {
        updated: false,
        lastModified,
        lastCheck
      }
    }
  } catch (error) {
    log.error(`检查数据库更新失败: ${error.message}`)
    return { updated: false, error: error.message }
  }
}

/**
 * 备份当前部署
 */
async function backupCurrentDeploy() {
  try {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const backupPath = path.join(CONFIG.backupDir, `backup-${timestamp}`)
    
    // 确保备份目录存在
    await fs.mkdir(CONFIG.backupDir, { recursive: true })
    
    if (await fs.access(CONFIG.deployDir).then(() => true).catch(() => false)) {
      await fs.cp(CONFIG.deployDir, backupPath, { recursive: true })
      log.success(`当前部署已备份到: ${backupPath}`)
      
      // 清理旧备份（保留最近5个）
      await cleanupOldBackups()
      
      return backupPath
    } else {
      log.info('当前无部署需要备份')
      return null
    }
  } catch (error) {
    log.error(`备份失败: ${error.message}`)
    throw error
  }
}

/**
 * 清理旧备份
 */
async function cleanupOldBackups() {
  try {
    const backups = await fs.readdir(CONFIG.backupDir)
    const backupPaths = backups
      .filter(name => name.startsWith('backup-'))
      .map(name => ({
        name,
        path: path.join(CONFIG.backupDir, name),
        time: name.replace('backup-', '')
      }))
      .sort((a, b) => b.time.localeCompare(a.time))
    
    // 删除超过5个的旧备份
    if (backupPaths.length > 5) {
      const toDelete = backupPaths.slice(5)
      for (const backup of toDelete) {
        await fs.rm(backup.path, { recursive: true, force: true })
        log.info(`已删除旧备份: ${backup.name}`)
      }
    }
  } catch (error) {
    log.warning(`清理旧备份失败: ${error.message}`)
  }
}

/**
 * 重新生成静态数据和站点
 */
async function regenerateStaticSite() {
  try {
    log.info('开始重新生成静态站点...')
    
    // 清理旧的构建文件
    const dirsToClean = ['.output', '.nuxt', 'dist']
    for (const dir of dirsToClean) {
      try {
        await fs.rm(dir, { recursive: true, force: true })
        log.info(`已清理: ${dir}`)
      } catch (error) {
        // 目录可能不存在，忽略错误
      }
    }
    
    // 执行构建命令
    log.info('执行构建命令...')
    const startTime = Date.now()
    
    execSync(CONFIG.buildCommand, {
      stdio: 'inherit',
      env: { ...process.env, NODE_ENV: 'production' }
    })
    
    const buildTime = ((Date.now() - startTime) / 1000).toFixed(2)
    log.success(`静态站点生成完成，耗时: ${buildTime}秒`)
    
    return true
  } catch (error) {
    log.error(`生成静态站点失败: ${error.message}`)
    throw error
  }
}

/**
 * 部署新的静态站点
 */
async function deployStaticSite() {
  try {
    log.info('开始部署新的静态站点...')
    
    // 检查输出目录是否存在
    if (!await fs.access(CONFIG.outputDir).then(() => true).catch(() => false)) {
      throw new Error(`输出目录不存在: ${CONFIG.outputDir}`)
    }
    
    // 删除旧的部署目录
    try {
      await fs.rm(CONFIG.deployDir, { recursive: true, force: true })
    } catch (error) {
      // 目录可能不存在，忽略错误
    }
    
    // 复制新的静态文件
    await fs.cp(CONFIG.outputDir, CONFIG.deployDir, { recursive: true })
    
    // 创建部署信息文件
    const deployInfo = {
      timestamp: new Date().toISOString(),
      buildTime: new Date().toISOString(),
      version: await getGitCommitHash(),
      files: await countFiles(CONFIG.deployDir),
      size: await getFolderSize(CONFIG.deployDir)
    }
    
    await fs.writeFile(
      path.join(CONFIG.deployDir, 'deploy-info.json'),
      JSON.stringify(deployInfo, null, 2)
    )
    
    log.success('静态站点部署完成')
    log.info(`文件数量: ${deployInfo.files}`)
    log.info(`总大小: ${formatBytes(deployInfo.size)}`)
    
    return deployInfo
  } catch (error) {
    log.error(`部署失败: ${error.message}`)
    throw error
  }
}

/**
 * 获取Git提交哈希
 */
async function getGitCommitHash() {
  try {
    return execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim()
  } catch (error) {
    return 'unknown'
  }
}

/**
 * 统计文件数量
 */
async function countFiles(dir) {
  try {
    const result = execSync(`find "${dir}" -type f | wc -l`, { encoding: 'utf8' })
    return parseInt(result.trim())
  } catch (error) {
    return 0
  }
}

/**
 * 获取文件夹大小
 */
async function getFolderSize(dir) {
  try {
    const result = execSync(`du -sb "${dir}"`, { encoding: 'utf8' })
    return parseInt(result.split('\t')[0])
  } catch (error) {
    return 0
  }
}

/**
 * 格式化字节大小
 */
function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * 发送通知
 */
async function sendNotification(message, isError = false) {
  try {
    // Webhook通知
    if (CONFIG.webhook) {
      const response = await fetch(CONFIG.webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: message,
          timestamp: new Date().toISOString(),
          status: isError ? 'error' : 'success'
        })
      })
      
      if (response.ok) {
        log.success('Webhook通知发送成功')
      } else {
        log.warning('Webhook通知发送失败')
      }
    }
    
    // 邮件通知（需要额外配置）
    if (CONFIG.emailNotify) {
      // 这里可以集成邮件发送逻辑
      log.info('邮件通知功能需要额外配置')
    }
  } catch (error) {
    log.warning(`发送通知失败: ${error.message}`)
  }
}

/**
 * 主更新流程
 */
async function updateStaticSite() {
  try {
    log.info('开始静态站点更新流程...')
    
    // 1. 检查数据库更新
    const updateCheck = await checkDatabaseUpdate()
    if (!updateCheck.updated) {
      return { updated: false, message: '数据库无更新' }
    }
    
    // 2. 备份当前部署
    const backupPath = await backupCurrentDeploy()
    
    // 3. 重新生成静态站点
    await regenerateStaticSite()
    
    // 4. 部署新站点
    const deployInfo = await deployStaticSite()
    
    // 5. 发送成功通知
    const successMessage = `🎉 静态站点更新成功！
时间: ${deployInfo.timestamp}
文件数: ${deployInfo.files}
大小: ${formatBytes(deployInfo.size)}
备份: ${backupPath || '无需备份'}`
    
    await sendNotification(successMessage)
    log.success('静态站点更新完成！')
    
    return {
      updated: true,
      deployInfo,
      backupPath,
      message: '更新成功'
    }
    
  } catch (error) {
    log.error(`更新失败: ${error.message}`)
    
    // 发送失败通知
    const errorMessage = `❌ 静态站点更新失败！
时间: ${new Date().toISOString()}
错误: ${error.message}`
    
    await sendNotification(errorMessage, true)
    
    return {
      updated: false,
      error: error.message,
      message: '更新失败'
    }
  }
}

/**
 * 监控模式 - 定期检查更新
 */
async function startMonitoring() {
  log.info(`启动监控模式，检查间隔: ${CONFIG.checkInterval}分钟`)
  
  const check = async () => {
    log.info('执行定期检查...')
    const result = await updateStaticSite()
    
    if (result.updated) {
      log.success('检测到更新并已完成部署')
    } else if (result.error) {
      log.error(`检查失败: ${result.error}`)
    } else {
      log.info('无需更新')
    }
  }
  
  // 立即执行一次检查
  await check()
  
  // 设置定期检查
  setInterval(check, CONFIG.checkInterval * 60 * 1000)
}

/**
 * 主函数
 */
async function main() {
  const args = process.argv.slice(2)
  const command = args[0]
  
  switch (command) {
    case 'check':
      log.info('执行单次检查更新...')
      const result = await updateStaticSite()
      process.exit(result.updated ? 0 : 1)
      break
      
    case 'monitor':
      log.info('启动监控模式...')
      await startMonitoring()
      break
      
    case 'force':
      log.info('强制重新生成...')
      // 强制更新检查时间，触发重新生成
      await fs.writeFile('.last-db-check', new Date(0).toISOString())
      const forceResult = await updateStaticSite()
      process.exit(forceResult.updated ? 0 : 1)
      break
      
    default:
      console.log(`
使用方法:
  node auto-update-static.mjs check     # 单次检查更新
  node auto-update-static.mjs monitor   # 启动监控模式
  node auto-update-static.mjs force     # 强制重新生成

环境变量:
  CHECK_INTERVAL=30        # 检查间隔（分钟）
  AUTO_DEPLOY=true         # 自动部署开关
  DEPLOY_WEBHOOK=url       # 通知Webhook地址
  EMAIL_NOTIFY=true        # 邮件通知开关
      `)
      process.exit(1)
  }
}

// 错误处理
process.on('uncaughtException', (error) => {
  log.error(`未捕获的异常: ${error.message}`)
  process.exit(1)
})

process.on('unhandledRejection', (reason, promise) => {
  log.error(`未处理的Promise拒绝:`, reason)
  process.exit(1)
})

// 运行主函数
main().catch(error => {
  log.error(`执行失败: ${error.message}`)
  process.exit(1)
})