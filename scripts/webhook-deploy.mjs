#!/usr/bin/env node

/**
 * Webhook触发的部署脚本
 * 可以通过HTTP请求触发静态站点更新
 */

import express from 'express'
import crypto from 'crypto'
import { execSync } from 'child_process'
import fs from 'fs/promises'

const app = express()
const PORT = process.env.WEBHOOK_PORT || 3001
const SECRET = process.env.WEBHOOK_SECRET || 'your-webhook-secret'

// 中间件
app.use(express.json())
app.use(express.raw({ type: 'application/json' }))

// 日志函数
const log = {
  info: (msg) => console.log(`[${new Date().toISOString()}] [INFO] ${msg}`),
  success: (msg) => console.log(`[${new Date().toISOString()}] [SUCCESS] ${msg}`),
  error: (msg) => console.log(`[${new Date().toISOString()}] [ERROR] ${msg}`)
}

/**
 * 验证GitHub Webhook签名
 */
function verifyGitHubSignature(body, signature) {
  if (!signature) return false
  
  const sig = signature.replace('sha256=', '')
  const expectedSig = crypto
    .createHmac('sha256', SECRET)
    .update(body, 'utf8')
    .digest('hex')
  
  return crypto.timingSafeEqual(
    Buffer.from(sig, 'hex'),
    Buffer.from(expectedSig, 'hex')
  )
}

/**
 * 执行部署
 */
async function executeDeploy(source = 'manual') {
  try {
    log.info(`开始执行部署 (触发源: ${source})`)
    
    // 记录部署开始时间
    const startTime = Date.now()
    
    // 执行自动更新脚本
    execSync('node scripts/auto-update-static.mjs force', {
      stdio: 'inherit',
      cwd: process.cwd()
    })
    
    const duration = ((Date.now() - startTime) / 1000).toFixed(2)
    log.success(`部署完成，耗时: ${duration}秒`)
    
    return {
      success: true,
      duration,
      timestamp: new Date().toISOString(),
      source
    }
  } catch (error) {
    log.error(`部署失败: ${error.message}`)
    return {
      success: false,
      error: error.message,
      timestamp: new Date().toISOString(),
      source
    }
  }
}

/**
 * GitHub Webhook端点
 */
app.post('/webhook/github', async (req, res) => {
  try {
    const signature = req.headers['x-hub-signature-256']
    const event = req.headers['x-github-event']
    
    // 验证签名
    if (!verifyGitHubSignature(req.body, signature)) {
      log.error('GitHub Webhook签名验证失败')
      return res.status(401).json({ error: 'Invalid signature' })
    }
    
    log.info(`收到GitHub Webhook事件: ${event}`)
    
    // 只处理push事件
    if (event !== 'push') {
      return res.json({ message: 'Event ignored', event })
    }
    
    const payload = JSON.parse(req.body.toString())
    const branch = payload.ref?.replace('refs/heads/', '')
    
    // 只处理主分支的推送
    if (branch !== 'main' && branch !== 'master') {
      return res.json({ message: 'Branch ignored', branch })
    }
    
    log.info(`处理分支推送: ${branch}`)
    
    // 异步执行部署
    executeDeploy('github').then(result => {
      log.info(`GitHub触发部署结果: ${result.success ? '成功' : '失败'}`)
    })
    
    res.json({ message: 'Deployment triggered', branch })
    
  } catch (error) {
    log.error(`GitHub Webhook处理失败: ${error.message}`)
    res.status(500).json({ error: error.message })
  }
})

/**
 * 通用部署端点
 */
app.post('/webhook/deploy', async (req, res) => {
  try {
    const { secret, source = 'webhook' } = req.body
    
    // 验证密钥
    if (secret !== SECRET) {
      log.error('部署Webhook密钥验证失败')
      return res.status(401).json({ error: 'Invalid secret' })
    }
    
    log.info(`收到部署请求 (来源: ${source})`)
    
    // 异步执行部署
    executeDeploy(source).then(result => {
      log.info(`Webhook触发部署结果: ${result.success ? '成功' : '失败'}`)
    })
    
    res.json({ message: 'Deployment triggered', source })
    
  } catch (error) {
    log.error(`部署Webhook处理失败: ${error.message}`)
    res.status(500).json({ error: error.message })
  }
})

/**
 * 状态查询端点
 */
app.get('/status', async (req, res) => {
  try {
    // 读取部署信息
    let deployInfo = null
    try {
      const deployInfoData = await fs.readFile('current-deploy/deploy-info.json', 'utf8')
      deployInfo = JSON.parse(deployInfoData)
    } catch (error) {
      // 文件不存在或无法读取
    }
    
    res.json({
      status: 'running',
      timestamp: new Date().toISOString(),
      lastDeploy: deployInfo,
      config: {
        port: PORT,
        hasSecret: !!SECRET
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

/**
 * 健康检查端点
 */
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() })
})

/**
 * 启动服务器
 */
app.listen(PORT, () => {
  log.success(`Webhook服务器启动成功`)
  log.info(`监听端口: ${PORT}`)
  log.info(`GitHub Webhook: POST /webhook/github`)
  log.info(`通用部署: POST /webhook/deploy`)
  log.info(`状态查询: GET /status`)
  log.info(`健康检查: GET /health`)
})

// 错误处理
process.on('uncaughtException', (error) => {
  log.error(`未捕获的异常: ${error.message}`)
})

process.on('unhandledRejection', (reason) => {
  log.error(`未处理的Promise拒绝: ${reason}`)
})