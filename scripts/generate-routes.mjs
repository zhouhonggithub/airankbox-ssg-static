#!/usr/bin/env node

import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')

/**
 * 生成静态路由用于SSG预渲染
 */
async function generateRoutes() {
  console.log('🚀 开始生成静态路由...')
  
  const routes = []
  const dataDir = path.join(projectRoot, 'public/data')
  
  try {
    // 1. 生成工具详情页路由
    console.log('📁 处理工具详情页路由...')
    const toolsDir = path.join(dataDir, 'tools')
    
    try {
      const toolFiles = await fs.readdir(toolsDir)
      const validToolFiles = toolFiles.filter(file => file.endsWith('.json'))
      
      console.log(`找到 ${validToolFiles.length} 个工具文件`)
      
      for (const file of validToolFiles) {
        const toolId = file.replace('.json', '')
        routes.push(`/tools/${toolId}`)
      }
      
      console.log(`✅ 生成了 ${validToolFiles.length} 个工具详情页路由`)
    } catch (error) {
      console.warn('⚠️ 工具目录不存在或无法访问:', error.message)
    }
    
    // 2. 生成资讯详情页路由
    console.log('📁 处理资讯详情页路由...')
    const newsDir = path.join(dataDir, 'news')
    
    try {
      const newsFiles = await fs.readdir(newsDir)
      const validNewsFiles = newsFiles.filter(file => file.endsWith('.json'))
      
      console.log(`找到 ${validNewsFiles.length} 个资讯文件`)
      
      for (const file of validNewsFiles) {
        const newsId = file.replace('.json', '')
        routes.push(`/news/${newsId}`)
      }
      
      console.log(`✅ 生成了 ${validNewsFiles.length} 个资讯详情页路由`)
    } catch (error) {
      console.warn('⚠️ 资讯目录不存在或无法访问:', error.message)
    }
    
    // 3. 添加基础页面路由
    const baseRoutes = [
      '/',
      '/ranking', 
      '/news',
      '/search/tools',
      '/search/news',
      '/sitemap.xml'
    ]
    
    routes.push(...baseRoutes)
    
    // 4. 添加排行榜分类路由 - 动态加载角色数据
    let rankingRoutes = ['/ranking/overall']
    
    try {
      // 从角色数据生成路由
      const rolesPath = path.join(dataDir, 'roles.json')
      const rolesData = JSON.parse(await fs.readFile(rolesPath, 'utf-8'))
      if (rolesData.success && Array.isArray(rolesData.data)) {
        rolesData.data.forEach(role => {
          rankingRoutes.push(`/ranking/${role.code}`)
        })
      }
      
      console.log(`动态生成了 ${rankingRoutes.length} 个排行榜路由`)
    } catch (error) {
      console.warn('动态加载排行榜路由失败，使用静态路由:', error.message)
      // 使用静态备份路由
      rankingRoutes = [
        '/ranking/overall',
        '/ranking/developer',
        '/ranking/content_creator',
        '/ranking/designer',
        '/ranking/marketer',
        '/ranking/student',
        '/ranking/educator',
        '/ranking/researcher',
        '/ranking/data_analyst',
        '/ranking/customer_service',
        '/ranking/decision_maker',
        '/ranking/literature_heavy'
      ]
    }
    
    routes.push(...rankingRoutes)
    
    // 5. 去重并排序
    const uniqueRoutes = [...new Set(routes)].sort()
    
    console.log(`📊 路由统计:`)
    console.log(`  - 工具详情页: ${routes.filter(r => r.startsWith('/tools/')).length}`)
    console.log(`  - 资讯详情页: ${routes.filter(r => r.startsWith('/news/')).length}`)
    console.log(`  - 基础页面: ${baseRoutes.length}`)
    console.log(`  - 排行榜分类: ${rankingRoutes.length}`)
    console.log(`  - 总路由数: ${uniqueRoutes.length}`)
    
    // 6. 保存路由列表到文件
    const routeFile = path.join(projectRoot, 'generated-routes.json')
    await fs.writeFile(routeFile, JSON.stringify(uniqueRoutes, null, 2))
    console.log(`💾 路由列表已保存到: ${routeFile}`)
    
    return uniqueRoutes
    
  } catch (error) {
    console.error('❌ 生成路由失败:', error)
    throw error
  }
}

// 如果直接运行脚本
if (process.argv[1] && process.argv[1].endsWith('generate-routes.mjs')) {
  console.log('🔧 开始执行路由生成脚本...')
  generateRoutes()
    .then(routes => {
      console.log('✅ 路由生成完成!')
      console.log(`生成了 ${routes.length} 个路由`)
      console.log('前10个路由示例:')
      routes.slice(0, 10).forEach(route => console.log(`  - ${route}`))
    })
    .catch(error => {
      console.error('❌ 路由生成失败:', error)
      process.exit(1)
    })
}

export { generateRoutes }