#!/usr/bin/env node

/**
 * Webhook部署服务
 * 监听Git仓库的webhook推送，自动触发部署
 */

const express = require('express');
const { execSync } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.WEBHOOK_PORT || 9527;
const SECRET = process.env.WEBHOOK_SECRET || 'airankbox-ssg-webhook-secret';
const DEPLOY_SCRIPT = '/usr/local/bin/airankbox-deploy';

// 中间件
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 日志函数
function log(message) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}`;
    console.log(logMessage);
    
    // 写入日志文件
    const logFile = '/var/log/airankbox-webhook.log';
    fs.appendFileSync(logFile, logMessage + '\n');
}

// 验证GitHub/GitLab签名
function verifySignature(payload, signature, secret) {
    if (!signature) return false;
    
    const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(payload)
        .digest('hex');
    
    const receivedSignature = signature.replace('sha256=', '');
    
    return crypto.timingSafeEqual(
        Buffer.from(expectedSignature, 'hex'),
        Buffer.from(receivedSignature, 'hex')
    );
}

// 执行部署
async function executeDeploy() {
    return new Promise((resolve, reject) => {
        log('🚀 开始执行部署...');
        
        try {
            const output = execSync(DEPLOY_SCRIPT, {
                encoding: 'utf-8',
                timeout: 600000, // 10分钟超时
                stdio: 'pipe'
            });
            
            log('✅ 部署执行成功');
            log(`部署输出: ${output}`);
            resolve(output);
        } catch (error) {
            log(`❌ 部署执行失败: ${error.message}`);
            reject(error);
        }
    });
}

// GitHub Webhook处理
app.post('/webhook/github', async (req, res) => {
    try {
        const signature = req.headers['x-hub-signature-256'];
        const event = req.headers['x-github-event'];
        const payload = JSON.stringify(req.body);
        
        log(`📨 收到GitHub事件: ${event}`);
        
        // 验证签名
        if (!verifySignature(payload, signature, SECRET)) {
            log('❌ 签名验证失败');
            return res.status(401).json({ error: 'Invalid signature' });
        }
        
        // 只处理push事件到main/master分支
        if (event === 'push') {
            const branch = req.body.ref?.replace('refs/heads/', '');
            if (branch === 'main' || branch === 'master') {
                log(`🌿 检测到 ${branch} 分支推送，开始部署...`);
                
                // 异步执行部署
                executeDeploy()
                    .then(() => {
                        log('✅ Webhook部署完成');
                    })
                    .catch((error) => {
                        log(`❌ Webhook部署失败: ${error.message}`);
                    });
                
                res.json({ 
                    status: 'success', 
                    message: '部署已触发',
                    branch: branch
                });
            } else {
                log(`ℹ️  忽略分支: ${branch}`);
                res.json({ 
                    status: 'ignored', 
                    message: `忽略分支 ${branch}`,
                    branch: branch
                });
            }
        } else {
            log(`ℹ️  忽略事件: ${event}`);
            res.json({ 
                status: 'ignored', 
                message: `忽略事件 ${event}`,
                event: event
            });
        }
        
    } catch (error) {
        log(`❌ 处理GitHub webhook失败: ${error.message}`);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GitLab Webhook处理
app.post('/webhook/gitlab', async (req, res) => {
    try {
        const token = req.headers['x-gitlab-token'];
        const event = req.headers['x-gitlab-event'];
        
        log(`📨 收到GitLab事件: ${event}`);
        
        // 验证token
        if (token !== SECRET) {
            log('❌ Token验证失败');
            return res.status(401).json({ error: 'Invalid token' });
        }
        
        // 只处理push事件到main/master分支
        if (event === 'Push Hook') {
            const branch = req.body.ref?.replace('refs/heads/', '');
            if (branch === 'main' || branch === 'master') {
                log(`🌿 检测到 ${branch} 分支推送，开始部署...`);
                
                // 异步执行部署
                executeDeploy()
                    .then(() => {
                        log('✅ Webhook部署完成');
                    })
                    .catch((error) => {
                        log(`❌ Webhook部署失败: ${error.message}`);
                    });
                
                res.json({ 
                    status: 'success', 
                    message: '部署已触发',
                    branch: branch
                });
            } else {
                log(`ℹ️  忽略分支: ${branch}`);
                res.json({ 
                    status: 'ignored', 
                    message: `忽略分支 ${branch}`,
                    branch: branch
                });
            }
        } else {
            log(`ℹ️  忽略事件: ${event}`);
            res.json({ 
                status: 'ignored', 
                message: `忽略事件 ${event}`,
                event: event
            });
        }
        
    } catch (error) {
        log(`❌ 处理GitLab webhook失败: ${error.message}`);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// 手动部署接口
app.post('/deploy', async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (authHeader !== `Bearer ${SECRET}`) {
            log('❌ 手动部署认证失败');
            return res.status(401).json({ error: 'Unauthorized' });
        }
        
        log('🚀 收到手动部署请求');
        
        const output = await executeDeploy();
        
        res.json({
            status: 'success',
            message: '部署完成',
            output: output
        });
        
    } catch (error) {
        log(`❌ 手动部署失败: ${error.message}`);
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

// 健康检查接口
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// 状态接口
app.get('/status', (req, res) => {
    try {
        const logFile = '/var/log/airankbox-ssg-deploy.log';
        const deployLogExists = fs.existsSync(logFile);
        const lastDeploy = deployLogExists ? 
            fs.statSync(logFile).mtime : 
            null;
        
        res.json({
            status: 'running',
            port: PORT,
            lastDeploy: lastDeploy,
            deployScript: DEPLOY_SCRIPT,
            deployScriptExists: fs.existsSync(DEPLOY_SCRIPT)
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

// 错误处理中间件
app.use((error, req, res, next) => {
    log(`❌ 服务器错误: ${error.message}`);
    res.status(500).json({ error: 'Internal server error' });
});

// 启动服务器
app.listen(PORT, () => {
    log(`🌐 Webhook服务启动成功，端口: ${PORT}`);
    log(`📋 可用端点:`);
    log(`  - POST /webhook/github - GitHub Webhook`);
    log(`  - POST /webhook/gitlab - GitLab Webhook`);
    log(`  - POST /deploy - 手动部署 (需要Bearer Token)`);
    log(`  - GET /health - 健康检查`);
    log(`  - GET /status - 状态检查`);
    log(`🔑 Webhook密钥: ${SECRET.substring(0, 8)}...`);
    log(`🚀 部署脚本: ${DEPLOY_SCRIPT}`);
});

// 优雅退出
process.on('SIGTERM', () => {
    log('📴 收到SIGTERM信号，正在关闭服务器...');
    process.exit(0);
});

process.on('SIGINT', () => {
    log('📴 收到SIGINT信号，正在关闭服务器...');
    process.exit(0);
});

// 未捕获异常处理
process.on('uncaughtException', (error) => {
    log(`❌ 未捕获异常: ${error.message}`);
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    log(`❌ 未处理的Promise拒绝: ${reason}`);
    process.exit(1);
});