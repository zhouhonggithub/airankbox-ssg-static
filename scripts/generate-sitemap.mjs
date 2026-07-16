#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')

/**
 * 生成 XML sitemap
 * 包含首页、工具详情页、资讯详情页、排行榜页面等
 */
async function generateSitemap() {
  console.log('🗺️ 开始生成 sitemap.xml...')
  
  const siteUrl = 'https://airankbox.com'
  const currentDate = new Date().toISOString()
  
  let urls = []
  
  // 1. 添加主要页面
  const mainPages = [
    { loc: '', changefreq: 'daily', priority: '1.0' }, // 首页
    { loc: '/ranking', changefreq: 'daily', priority: '0.9' }, // 排行榜首页
    { loc: '/news', changefreq: 'daily', priority: '0.8' }, // 资讯首页
  ]
  
  mainPages.forEach(page => {
    urls.push({
      loc: `${siteUrl}${page.loc}`,
      lastmod: currentDate,
      changefreq: page.changefreq,
      priority: page.priority
    })
  })
  
  // 2. 添加工具详情页
  const toolsDataPath = path.join(projectRoot, 'public/data/tools')
  if (fs.existsSync(toolsDataPath)) {
    const toolFiles = fs.readdirSync(toolsDataPath).filter(file => file.endsWith('.json'))
    console.log(`📄 发现 ${toolFiles.length} 个工具详情页`)
    
    toolFiles.forEach(file => {
      const toolId = file.replace('.json', '')
      if (toolId && toolId !== '') {
        urls.push({
          loc: `${siteUrl}/tools/${toolId}`,
          lastmod: currentDate,
          changefreq: 'weekly',
          priority: '0.7'
        })
      }
    })
  }
  
  // 3. 添加资讯详情页
  const newsDataPath = path.join(projectRoot, 'public/data/news')
  if (fs.existsSync(newsDataPath)) {
    const newsFiles = fs.readdirSync(newsDataPath).filter(file => file.endsWith('.json'))
    console.log(`📰 发现 ${newsFiles.length} 个资讯详情页`)
    
    newsFiles.forEach(file => {
      const newsId = file.replace('.json', '')
      if (newsId && newsId !== '') {
        urls.push({
          loc: `${siteUrl}/news/${newsId}`,
          lastmod: currentDate,
          changefreq: 'monthly',
          priority: '0.6'
        })
      }
    })
  }
  
  // 4. 添加排行榜页面
  const rankingDataPath = path.join(projectRoot, 'public/data/ranking')
  if (fs.existsSync(rankingDataPath)) {
    const rankingFiles = fs.readdirSync(rankingDataPath).filter(file => file.endsWith('.json'))
    console.log(`🏆 发现 ${rankingFiles.length} 个排行榜页面`)
    
    rankingFiles.forEach(file => {
      const categoryId = file.replace('.json', '')
      if (categoryId && categoryId !== '') {
        urls.push({
          loc: `${siteUrl}/ranking/${categoryId}`,
          lastmod: currentDate,
          changefreq: 'daily',
          priority: '0.8'
        })
      }
    })
  }
  
  // 5. 生成 XML 内容
  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`

  // 6. 写入文件
  const sitemapPath = path.join(projectRoot, 'public/sitemap.xml')
  fs.writeFileSync(sitemapPath, xmlContent, 'utf8')
  
  console.log(`✅ sitemap.xml 生成完成！`)
  console.log(`📊 总共包含 ${urls.length} 个页面:`)
  console.log(`   - 主要页面: ${mainPages.length} 个`)
  console.log(`   - 工具详情页: ${urls.filter(u => u.loc.includes('/tools/')).length} 个`)
  console.log(`   - 资讯详情页: ${urls.filter(u => u.loc.includes('/news/')).length} 个`)
  console.log(`   - 排行榜页面: ${urls.filter(u => u.loc.includes('/ranking/')).length} 个`)
  console.log(`📍 文件保存至: ${sitemapPath}`)
}

// 错误处理
process.on('uncaughtException', (error) => {
  console.error('❌ sitemap生成过程中发生错误:', error)
  process.exit(1)
})

// 执行生成
generateSitemap().catch(error => {
  console.error('❌ sitemap生成失败:', error)
  process.exit(1)
})