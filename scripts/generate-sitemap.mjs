#!/usr/bin/env node

import fs from 'fs/promises'
import path from 'path'

const SITE_URL = 'https://airankbox.com'

/**
 * 生成站点地图
 */
async function generateSitemap() {
  console.log('🗺️ 开始生成sitemap.xml...')
  
  const urls = []
  
  // 静态页面
  const staticPages = [
    { url: '', changefreq: 'daily', priority: '1.0' }, // 首页
    { url: '/ranking', changefreq: 'daily', priority: '0.9' },
    { url: '/news', changefreq: 'daily', priority: '0.9' },
    { url: '/search/tools', changefreq: 'weekly', priority: '0.7' },
    { url: '/search/news', changefreq: 'weekly', priority: '0.7' },
    { url: '/about', changefreq: 'monthly', priority: '0.5' },
    { url: '/privacy', changefreq: 'monthly', priority: '0.3' },
    { url: '/ads', changefreq: 'monthly', priority: '0.5' },
    { url: '/submit-tool', changefreq: 'monthly', priority: '0.6' }
  ]
  
  staticPages.forEach(page => {
    urls.push({
      loc: `${SITE_URL}${page.url}`,
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: page.changefreq,
      priority: page.priority
    })
  })
  
  // 排行榜角色页面
  const roles = [
    'developer', 'content_creator', 'student', 'educator', 'decision_maker',
    'designer', 'marketer', 'researcher', 'literature_heavy', 'data_analyst', 'customer_service'
  ]
  
  roles.forEach(role => {
    urls.push({
      loc: `${SITE_URL}/ranking/${role}`,
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'daily',
      priority: '0.8'
    })
  })
  
  // 分类排行榜页面
  const categories = [
    'overall', 'ai_writing', 'ai_image', 'ai_chat', 'ai_coding', 'ai_video', 'ai_design'
  ]
  
  categories.forEach(category => {
    urls.push({
      loc: `${SITE_URL}/ranking/${category}`,
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'daily',
      priority: '0.8'
    })
  })
  
  try {
    // 读取工具数据
    const toolsData = await fs.readFile('public/data/homepage.json', 'utf-8')
    const toolsJson = JSON.parse(toolsData)
    
    if (toolsJson.tools && Array.isArray(toolsJson.tools)) {
      // 前1000个工具页面（优先热门工具）
      const topTools = toolsJson.tools
        .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
        .slice(0, 1000)
      
      topTools.forEach(tool => {
        if (tool.id) {
          urls.push({
            loc: `${SITE_URL}/tools/${tool.id}`,
            lastmod: new Date(tool.updated_at || tool.created_at || Date.now()).toISOString().split('T')[0],
            changefreq: 'weekly',
            priority: '0.7'
          })
        }
      })
      
      console.log(`📊 添加了 ${topTools.length} 个工具页面到sitemap`)
    }
    
    // 读取资讯数据
    const newsData = await fs.readFile('public/data/news-list.json', 'utf-8')
    const newsJson = JSON.parse(newsData)
    
    if (newsJson.data && Array.isArray(newsJson.data)) {
      // 所有资讯页面
      newsJson.data.forEach(news => {
        if (news.id) {
          urls.push({
            loc: `${SITE_URL}/news/${news.id}`,
            lastmod: new Date(news.updated_at || news.published_at || news.created_at || Date.now()).toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.6'
          })
        }
      })
      
      console.log(`📰 添加了 ${newsJson.data.length} 个资讯页面到sitemap`)
    }
  } catch (error) {
    console.warn('⚠️ 读取数据文件失败，只生成静态页面sitemap:', error.message)
  }
  
  // 生成XML内容
  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`
  
  // 写入文件
  await fs.writeFile('public/sitemap.xml', xmlContent, 'utf-8')
  
  console.log(`✅ sitemap.xml 生成成功，共 ${urls.length} 个URL`)
  
  // 生成sitemap索引文件（如果URL过多）
  if (urls.length > 10000) {
    console.log('📝 URL数量较多，生成sitemap索引文件...')
    await generateSitemapIndex(urls)
  }
}

/**
 * 生成sitemap索引文件
 */
async function generateSitemapIndex(urls) {
  const chunkSize = 10000
  const chunks = []
  
  for (let i = 0; i < urls.length; i += chunkSize) {
    chunks.push(urls.slice(i, i + chunkSize))
  }
  
  // 生成分块的sitemap文件
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i]
    const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${chunk.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`
    
    await fs.writeFile(`public/sitemap-${i + 1}.xml`, xmlContent, 'utf-8')
  }
  
  // 生成索引文件
  const indexContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${chunks.map((_, i) => `  <sitemap>
    <loc>${SITE_URL}/sitemap-${i + 1}.xml</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
  </sitemap>`).join('\n')}
</sitemapindex>`
  
  await fs.writeFile('public/sitemap.xml', indexContent, 'utf-8')
  
  console.log(`✅ 生成了 ${chunks.length} 个sitemap文件和1个索引文件`)
}

// 执行生成
generateSitemap().catch(console.error)