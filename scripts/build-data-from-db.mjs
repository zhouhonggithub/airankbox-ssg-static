#!/usr/bin/env node

import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import Database from 'better-sqlite3'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.join(__dirname, '..')
const dataDir = path.join(projectRoot, 'public', 'data')

// 数据库路径 - 支持环境变量
const DB_PATH = process.env.DATABASE_PATH || 
                '/Users/zhouhong/A.工作空间/9.项目站点/airankbox-ssg/server/ai_tools_local.db'

async function ensureDir(dirPath) {
  try {
    await fs.access(dirPath)
  } catch {
    await fs.mkdir(dirPath, { recursive: true })
  }
}

async function writeJsonFile(filePath, data) {
  await ensureDir(path.dirname(filePath))
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8')
  
  console.log(`✅ 生成数据文件: ${path.relative(projectRoot, filePath)}`)
}

function parseRoleList(rolelistStr) {
  if (!rolelistStr) return []
  try {
    return JSON.parse(rolelistStr)
  } catch {
    // 如果不是JSON格式，尝试其他解析方式
    if (rolelistStr.includes(',')) {
      return rolelistStr.split(',').map(r => r.trim().replace(/['"]/g, ''))
    }
    return [rolelistStr.trim().replace(/['"]/g, '')]
  }
}

function processToolData(tool) {
  return {
    ...tool,
    rolelist: parseRoleList(tool.rolelist),
    screenshots: tool.screenshots ? JSON.parse(tool.screenshots) : [],
    is_trending: Boolean(tool.is_trending),
    is_pending: Boolean(tool.is_pending),
    in_app_purchases: Boolean(tool.in_app_purchases),
    ad_supported: Boolean(tool.ad_supported)
  }
}

async function generateStaticDataFromDB() {
  console.log('🚀 开始从SQLite数据库生成静态文件...\n')

  let db
  try {
    // 连接数据库
    db = new Database(DB_PATH, { readonly: true })
    console.log('📊 数据库连接成功')

    // 1. 获取所有工具数据
    console.log('📊 获取工具数据...')
    const allTools = db.prepare('SELECT * FROM ai_tools ORDER BY view_count DESC, ranknum ASC').all()
    console.log(`  - 工具总数: ${allTools.length} 个`)

    // 2. 获取分类数据
    console.log('📊 获取分类数据...')
    const categories = db.prepare('SELECT * FROM categories ORDER BY sort_order ASC, id ASC').all()
    console.log(`  - 分类总数: ${categories.length} 个`)

    // 3. 获取角色数据
    console.log('📊 获取角色数据...')
    const roles = db.prepare('SELECT * FROM ai_tool_roles ORDER BY sort ASC, id ASC').all()
    console.log(`  - 角色总数: ${roles.length} 个`)

    // 4. 获取资讯数据
    console.log('📊 获取资讯数据...')
    const allNews = db.prepare(`
      SELECT * FROM ai_news 
      WHERE status = 'published' 
      ORDER BY pub_date DESC, created_at DESC
      LIMIT 500
    `).all()
    console.log(`  - 资讯总数: ${allNews.length} 篇`)

    // 4.5 获取广告数据
    console.log('📊 获取广告数据...')
    const allAds = db.prepare(`
      SELECT * FROM advertisements 
      ORDER BY position, priority DESC, created_at DESC
    `).all()
    console.log(`  - 广告总数: ${allAds.length} 个`)

    // 5. 获取热门工具（基于view_count和ranknum）- 包含subcategory_names和rolenames
    const hotTools = db.prepare(`
      WITH RECURSIVE
      -- CTE 1: 拆分 subcategory 字段
      split_subcategories(ai_tool_id, subcategory_code, rest_of_string) AS (
          SELECT
              id,
              SUBSTR(subcategory, 1, INSTR(subcategory || ',', ',') - 1),
              SUBSTR(subcategory || ',', INSTR(subcategory || ',', ',') + 1)
          FROM ai_tools
          WHERE subcategory IS NOT NULL AND subcategory != ''

          UNION ALL

          SELECT
              ai_tool_id,
              SUBSTR(rest_of_string, 1, INSTR(rest_of_string, ',') - 1),
              SUBSTR(rest_of_string, INSTR(rest_of_string, ',') + 1)
          FROM split_subcategories
          WHERE rest_of_string != ''
      )

      -- 主查询
      SELECT
          t.*,
          GROUP_CONCAT(DISTINCT c.name) AS subcategory_names,
          GROUP_CONCAT(DISTINCT r.name) AS rolenames
      FROM ai_tools AS t
      -- 连接 subcategories
      LEFT JOIN split_subcategories AS s
          ON t.id = s.ai_tool_id
      LEFT JOIN categories AS c
          ON s.subcategory_code = c.code
      -- 连接 roles，使用 json_each() 拆分 JSON 数组
      LEFT JOIN json_each(t.rolelist) AS j
          ON 1=1  -- 这个 ON 1=1 的连接条件允许 json_each() 为每一行都生成记录
      LEFT JOIN ai_tool_roles AS r
          ON j.value = r.code
      WHERE t.ranknum IS NOT NULL AND t.ranknum > 0
      GROUP BY t.id
      ORDER BY t.ranknum ASC, t.view_count DESC 
      LIMIT 100
    `).all()

    // 6. 获取最新工具 - 包含subcategory_names和rolenames
    const latestTools = db.prepare(`
      WITH RECURSIVE
      -- CTE 1: 拆分 subcategory 字段
      split_subcategories(ai_tool_id, subcategory_code, rest_of_string) AS (
          SELECT
              id,
              SUBSTR(subcategory, 1, INSTR(subcategory || ',', ',') - 1),
              SUBSTR(subcategory || ',', INSTR(subcategory || ',', ',') + 1)
          FROM ai_tools
          WHERE subcategory IS NOT NULL AND subcategory != ''

          UNION ALL

          SELECT
              ai_tool_id,
              SUBSTR(rest_of_string, 1, INSTR(rest_of_string, ',') - 1),
              SUBSTR(rest_of_string, INSTR(rest_of_string, ',') + 1)
          FROM split_subcategories
          WHERE rest_of_string != ''
      )

      -- 主查询
      SELECT
          t.*,
          GROUP_CONCAT(DISTINCT c.name) AS subcategory_names,
          GROUP_CONCAT(DISTINCT r.name) AS rolenames
      FROM ai_tools AS t
      -- 连接 subcategories
      LEFT JOIN split_subcategories AS s
          ON t.id = s.ai_tool_id
      LEFT JOIN categories AS c
          ON s.subcategory_code = c.code
      -- 连接 roles，使用 json_each() 拆分 JSON 数组
      LEFT JOIN json_each(t.rolelist) AS j
          ON 1=1  -- 这个 ON 1=1 的连接条件允许 json_each() 为每一行都生成记录
      LEFT JOIN ai_tool_roles AS r
          ON j.value = r.code
      GROUP BY t.id
      ORDER BY 
        CASE 
          WHEN t.release_date IS NOT NULL THEN datetime(t.release_date) 
          ELSE datetime('1970-01-01') 
        END DESC,
        t.view_count DESC
      LIMIT 50
    `).all()

    // 7. 获取推荐资讯
    const featuredNews = db.prepare(`
      SELECT * FROM ai_news 
      WHERE status = 'published' AND is_featured = 1
      ORDER BY pub_date DESC, created_at DESC
      LIMIT 10
    `).all()

    // 8. 获取最新资讯
    const latestNews = db.prepare(`
      SELECT * FROM ai_news 
      WHERE status = 'published'
      ORDER BY pub_date DESC, created_at DESC
      LIMIT 50
    `).all()

    console.log('📊 数据统计:')
    console.log(`  - 所有工具: ${allTools.length} 个`)
    console.log(`  - 分类: ${categories.length} 个`)
    console.log(`  - 角色: ${roles.length} 个`)
    console.log(`  - 热门工具: ${hotTools.length} 个`)
    console.log(`  - 最新工具: ${latestTools.length} 个`)
    console.log(`  - 所有资讯: ${allNews.length} 篇`)
    console.log(`  - 推荐资讯: ${featuredNews.length} 篇`)
    console.log(`  - 最新资讯: ${latestNews.length} 篇`)
    console.log(`  - 广告: ${allAds.length} 个`)

    // 生成基础数据文件
    await writeJsonFile(
      path.join(dataDir, 'categories.json'),
      {
        success: true,
        data: categories,
        total: categories.length,
        generated_at: new Date().toISOString()
      }
    )

    await writeJsonFile(
      path.join(dataDir, 'roles.json'),
      {
        success: true,
        data: roles,
        total: roles.length,
        generated_at: new Date().toISOString()
      }
    )

    await writeJsonFile(
      path.join(dataDir, 'hot-tools.json'),
      {
        success: true,
        data: hotTools.map(processToolData),
        total: hotTools.length,
        generated_at: new Date().toISOString()
      }
    )

    await writeJsonFile(
      path.join(dataDir, 'latest-tools.json'),
      {
        success: true,
        data: latestTools.map(processToolData),
        total: latestTools.length,
        generated_at: new Date().toISOString()
      }
    )

    await writeJsonFile(
      path.join(dataDir, 'featured-news.json'),
      {
        success: true,
        data: featuredNews,
        total: featuredNews.length,
        generated_at: new Date().toISOString()
      }
    )

    await writeJsonFile(
      path.join(dataDir, 'latest-news.json'),
      {
        success: true,
        data: latestNews,
        total: latestNews.length,
        generated_at: new Date().toISOString()
      }
    )

    await writeJsonFile(
      path.join(dataDir, 'news-list.json'),
      {
        success: true,
        data: allNews,
        total: allNews.length,
        generated_at: new Date().toISOString()
      }
    )

    // 生成广告数据文件
    await writeJsonFile(
      path.join(dataDir, 'advertisements.json'),
      {
        success: true,
        data: allAds,
        total: allAds.length,
        generated_at: new Date().toISOString()
      }
    )

    // 生成综合首页数据 - 使用所有工具数据
    const allToolsForHomepage = db.prepare(`
      
WITH RECURSIVE
-- CTE 1: 拆分 subcategory 字段
split_subcategories(ai_tool_id, subcategory_code, rest_of_string) AS (
    SELECT
        id,
        SUBSTR(subcategory, 1, INSTR(subcategory || ',', ',') - 1),
        SUBSTR(subcategory || ',', INSTR(subcategory || ',', ',') + 1)
    FROM ai_tools
    WHERE subcategory IS NOT NULL AND subcategory != ''

    UNION ALL

    SELECT
        ai_tool_id,
        SUBSTR(rest_of_string, 1, INSTR(rest_of_string, ',') - 1),
        SUBSTR(rest_of_string, INSTR(rest_of_string, ',') + 1)
    FROM split_subcategories
    WHERE rest_of_string != ''
)

-- 主查询
SELECT
    t.*,
    GROUP_CONCAT(DISTINCT c.name) AS subcategory_names,
    GROUP_CONCAT(DISTINCT r.name) AS rolenames
FROM ai_tools AS t
-- 连接 subcategories
LEFT JOIN split_subcategories AS s
    ON t.id = s.ai_tool_id
LEFT JOIN categories AS c
    ON s.subcategory_code = c.code
-- 连接 roles，使用 json_each() 拆分 JSON 数组
LEFT JOIN json_each(t.rolelist) AS j
    ON 1=1  -- 这个 ON 1=1 的连接条件允许 json_each() 为每一行都生成记录
LEFT JOIN ai_tool_roles AS r
    ON j.value = r.code
GROUP BY t.id;
    `).all()
    
    await writeJsonFile(
      path.join(dataDir, 'homepage.json'),
      {
        success: true,
        data: {
          tools: allToolsForHomepage.map(processToolData),
          categories: categories,
          news: featuredNews
        },
        generated_at: new Date().toISOString()
      }
    )

    // 9. 生成排行榜数据 - 基于原项目复杂评分算法
    console.log('📊 生成排行榜数据...')
    const rankingDir = path.join(dataDir, 'ranking')
    await ensureDir(rankingDir)

    // 获取排行榜结果数据
    const rankResults = db.prepare(`
      SELECT toolid, ranknum, comprehensive_score, rating_date, rank_category
      FROM ai_rank_result 
      WHERE rating_date = (SELECT MAX(rating_date) FROM ai_rank_result)
      ORDER BY rank_category, ranknum ASC
    `).all()

    // 按分类整理排行榜数据
    const rankingByCategory = {}
    rankResults.forEach(result => {
      if (!rankingByCategory[result.rank_category]) {
        rankingByCategory[result.rank_category] = []
      }
      rankingByCategory[result.rank_category].push(result)
    })

    // 生成通用机器人排行榜（基于 general_chatbot 子分类）
    const overallRankingTools = db.prepare(`
      SELECT t.*, 
             COALESCE(arr.comprehensive_score, t.score, 0) as final_score,
             COALESCE(arr.ranknum, 999) as final_rank
      FROM ai_tools t
      LEFT JOIN ai_rank_result arr ON t.id = arr.toolid 
        AND arr.rating_date = (SELECT MAX(rating_date) FROM ai_rank_result)
        AND arr.rank_category = 'general'
      WHERE t.subcategory IS NOT NULL
        AND (t.subcategory LIKE '%general_chatbot%' 
         OR t.subcategory LIKE '%通用聊天机器人%'
         OR t.category = 'ai_chat')
        AND t.subcategory NOT LIKE '%international_models%'
        AND t.subcategory NOT LIKE '%domestic_models%'
      ORDER BY 
        CASE WHEN arr.comprehensive_score IS NOT NULL THEN 0 ELSE 1 END,
        arr.comprehensive_score DESC NULLS LAST,
        t.score DESC,
        t.view_count DESC,
        t.id ASC
      LIMIT 100
    `).all()

    await writeJsonFile(
      path.join(rankingDir, 'overall.json'),
      {
        success: true,
        data: overallRankingTools.map(tool => ({
          ...processToolData(tool),
          comprehensive_score: tool.final_score,
          ranknum: tool.final_rank,
          rank_position: overallRankingTools.indexOf(tool) + 1
        })),
        total: overallRankingTools.length,
        category: 'overall',
        category_name: '通用机器人',
        description: '基于综合评分的通用聊天机器人排行榜',
        generated_at: new Date().toISOString()
      }
    )

    // 为每个角色生成专业排行榜
    for (const role of roles) {
      try {
        // 基于原项目复杂的角色匹配和评分逻辑
        const roleTools = db.prepare(`
          SELECT t.*, 
                 COALESCE(arr.comprehensive_score, t.score, 0) as final_score,
                 COALESCE(arr.ranknum, 999) as final_rank,
                 CASE
                   WHEN t.rolelist LIKE ? THEN 1  -- 精确匹配角色优先
                   ELSE 2
                 END as role_priority
          FROM ai_tools t
          LEFT JOIN ai_rank_result arr ON t.id = arr.toolid 
            AND arr.rating_date = (SELECT MAX(rating_date) FROM ai_rank_result)
            AND arr.rank_category = ?
          WHERE t.rolelist IS NOT NULL
            AND t.rolelist != ''
            AND t.rolelist LIKE ?
            AND t.subcategory NOT LIKE '%international_models%'
            AND t.subcategory NOT LIKE '%domestic_models%'
          ORDER BY
            role_priority ASC,                -- 精确匹配优先
            CASE
              WHEN arr.comprehensive_score IS NULL THEN 1
              ELSE 0
            END ASC,                         -- 有评分的优先
            arr.comprehensive_score DESC NULLS LAST,  -- 按综合评分降序
            t.score DESC,                    -- 备用评分
            t.view_count DESC,               -- 浏览量
            t.id ASC                         -- 相同评分按ID排序
          LIMIT 100
        `).all(`%"${role.code}"%`, role.code, `%"${role.code}"%`)
        
        // 处理角色工具数据，添加排名信息
        const processedRoleTools = roleTools.map((tool, index) => ({
          ...processToolData(tool),
          comprehensive_score: tool.final_score,
          ranknum: tool.final_rank,
          rank_position: index + 1,
          role_priority: tool.role_priority
        }))
        
        await writeJsonFile(
          path.join(rankingDir, `${role.code}.json`),
          {
            success: true,
            data: processedRoleTools,
            total: processedRoleTools.length,
            category: role.code,
            category_name: role.name,
            description: role.sceneText || `${role.name}专业AI工具排行榜`,
            generated_at: new Date().toISOString()
          }
        )
        
        console.log(`✅ 生成排行榜数据文件: ${role.code}.json (${processedRoleTools.length} 个工具)`)
      } catch (error) {
        console.warn(`⚠️  跳过角色排行榜 ${role.code}:`, error.message)
      }
    }

    // 为主要分类生成排行榜 (AI写作、AI图像、AI聊天等)
    const mainCategories = [
      { code: 'ai_writing', name: 'AI写作工具', description: '专业AI写作和内容创作工具排行榜' },
      { code: 'ai_image', name: 'AI图像工具', description: 'AI图像生成、编辑和处理工具排行榜' },
      { code: 'ai_chat', name: 'AI聊天对话', description: 'AI聊天机器人和对话助手排行榜' },
      { code: 'ai_coding', name: 'AI开发编程', description: 'AI编程辅助和开发工具排行榜' },
      { code: 'ai_video', name: 'AI视频工具', description: 'AI视频生成、编辑和处理工具排行榜' }
    ]

    for (const category of mainCategories) {
      try {
        const categoryTools = db.prepare(`
          SELECT t.*, 
                 COALESCE(arr.comprehensive_score, t.score, 0) as final_score,
                 COALESCE(arr.ranknum, 999) as final_rank
          FROM ai_tools t
          LEFT JOIN ai_rank_result arr ON t.id = arr.toolid 
            AND arr.rating_date = (SELECT MAX(rating_date) FROM ai_rank_result)
          WHERE t.category = ?
            AND t.subcategory NOT LIKE '%international_models%'
            AND t.subcategory NOT LIKE '%domestic_models%'
          ORDER BY 
            CASE WHEN arr.comprehensive_score IS NOT NULL THEN 0 ELSE 1 END,
            arr.comprehensive_score DESC NULLS LAST,
            t.score DESC,
            t.view_count DESC,
            t.id ASC
          LIMIT 50
        `).all(category.code)
        
        if (categoryTools.length > 0) {
          const processedCategoryTools = categoryTools.map((tool, index) => ({
            ...processToolData(tool),
            comprehensive_score: tool.final_score,
            ranknum: tool.final_rank,
            rank_position: index + 1
          }))
          
          await writeJsonFile(
            path.join(rankingDir, `${category.code}.json`),
            {
              success: true,
              data: processedCategoryTools,
              total: processedCategoryTools.length,
              category: category.code,
              category_name: category.name,
              description: category.description,
              generated_at: new Date().toISOString()
            }
          )
          
          console.log(`✅ 生成分类排行榜: ${category.code}.json (${processedCategoryTools.length} 个工具)`)
        }
      } catch (error) {
        console.warn(`⚠️  跳过分类排行榜 ${category.code}:`, error.message)
      }
    }

    console.log('✅ 排行榜数据生成完成!')

    // 10. 生成工具详情页数据 - 使用带有subcategory_names和rolenames的工具数据
    console.log('📊 生成工具详情数据...')
    const toolsDir = path.join(dataDir, 'tools')
    await ensureDir(toolsDir)

    const BATCH_SIZE = 100
    const totalTools = allToolsForHomepage.length // 使用包含subcategory_names和rolenames的数据
    let processedTools = 0
    
    console.log(`📄 准备分批生成 ${totalTools} 个工具详情页...`)
    
    for (let i = 0; i < totalTools; i += BATCH_SIZE) {
      const batch = allToolsForHomepage.slice(i, i + BATCH_SIZE) // 使用homepage数据
      console.log(`📄 处理批次 ${Math.floor(i/BATCH_SIZE) + 1}/${Math.ceil(totalTools/BATCH_SIZE)}: ${batch.length} 个工具`)
      
      const batchPromises = batch.map(async (tool) => {
        try {
          // 获取相似工具（基于subcategory和rolelist的相似度）- 从homepage数据源中筛选
          let similarTools = []
          
          // 从allToolsForHomepage中筛选相似工具，排除当前工具
          const candidateTools = allToolsForHomepage.filter(t => t.id !== tool.id)
          
          // 如果当前工具有subcategory，查找有相同subcategory的工具
          if (tool.subcategory) {
            const subcategories = tool.subcategory.split(',').map(s => s.trim())
            
            const subcategoryBasedTools = candidateTools.filter(t => {
              if (!t.subcategory) return false
              const tSubcategories = t.subcategory.split(',').map(s => s.trim())
              return subcategories.some(sub => tSubcategories.includes(sub))
            }).slice(0, 10) // 取前10个
            
            similarTools = subcategoryBasedTools
          }
          
          // 如果基于subcategory找到的工具不足，补充基于rolelist的相似工具
          if (similarTools.length < 6 && tool.rolelist) {
            const existingIds = similarTools.map(t => t.id)
            let roleBasedTools = []
            
            try {
              // 先清理rolelist数据
              let cleanRolelist = tool.rolelist
              if (typeof cleanRolelist === 'string') {
                // 修复常见的JSON格式错误
                cleanRolelist = cleanRolelist
                  .replace(/\['/g, '["')  // ['xxx' -> ["xxx"
                  .replace(/',/g, '",')  // 'xxx', -> "xxx",
                  .replace(/','(?!$)/g, '","')  // ','xxx -> ","xxx
                  .replace(/']/g, '"]')  // 'xxx'] -> "xxx"]
                  .replace(/,'/g, ',"')  // ,'xxx -> ,"xxx
                  .replace(/'/g, '"')    // 单引号转双引号
                  .replace(/,\s*,/g, ',') // 移除重复逗号
                  .replace(/,\s*]/g, ']') // 移除尾部逗号
              }
              
              const roles = typeof cleanRolelist === 'string' ? JSON.parse(cleanRolelist) : cleanRolelist
              if (Array.isArray(roles) && roles.length > 0) {
                roleBasedTools = candidateTools.filter(t => {
                  if (existingIds.includes(t.id)) return false
                  if (!t.rolelist) return false
                  
                  try {
                    // 对候选工具也进行同样的清理
                    let cleanTRolelist = t.rolelist
                    if (typeof cleanTRolelist === 'string') {
                      cleanTRolelist = cleanTRolelist
                        .replace(/\['/g, '["')
                        .replace(/',/g, '",')
                        .replace(/','(?!$)/g, '","')
                        .replace(/']/g, '"]')
                        .replace(/,'/g, ',"')
                        .replace(/'/g, '"')
                        .replace(/,\s*,/g, ',')
                        .replace(/,\s*]/g, ']')
                    }
                    const tRoles = typeof cleanTRolelist === 'string' ? JSON.parse(cleanTRolelist) : cleanTRolelist
                    if (!Array.isArray(tRoles)) return false
                    return roles.some(role => tRoles.includes(role))
                  } catch (e) {
                    return false
                  }
                }).slice(0, 6 - similarTools.length)
              }
            } catch (e) {
              console.warn(`解析rolelist失败 (${tool.id}):`, e.message)
            }
            
            similarTools = [...similarTools, ...roleBasedTools]
          }
          
          // 如果还是不足6个，用同category补充
          if (similarTools.length < 6) {
            const existingIds = similarTools.map(t => t.id)
            
            const categoryBasedTools = candidateTools.filter(t => {
              return !existingIds.includes(t.id) && t.category === tool.category
            }).slice(0, 6 - similarTools.length)
            
            similarTools = [...similarTools, ...categoryBasedTools]
          }
          
          // 最终限制为6个
          similarTools = similarTools.slice(0, 6)

          const processedTool = processToolData(tool)
          
          const toolDetail = {
            ...processedTool,
            screenshots: processedTool.screenshots.length > 0 ? processedTool.screenshots : [
              tool.screenshot_url || `/images/tools/screenshot-${tool.id}-1.png`,
              `/images/tools/screenshot-${tool.id}-2.png`,
              `/images/tools/screenshot-${tool.id}-3.png`
            ].filter(Boolean),
            features: [
              '智能算法优化',
              '用户友好界面',
              '高效处理能力',
              '多平台支持',
              '实时协作功能'
            ],
            pricing: {
              free: tool.price === 0,
              plans: [
                { name: '免费版', price: 0, features: ['基础功能', '有限使用'] },
                { name: '专业版', price: tool.price || 29, features: ['高级功能', '无限使用', '优先支持'] }
              ]
            },
            similar_tools: similarTools.map(processToolData)
          }

          await writeJsonFile(
            path.join(toolsDir, `${tool.id}.json`),
            {
              success: true,
              data: toolDetail,
              generated_at: new Date().toISOString()
            }
          )
          
          return tool.id
        } catch (error) {
          console.warn(`⚠️  跳过工具详情 ${tool.id}:`, error.message)
          return null
        }
      })
      
      const results = await Promise.all(batchPromises)
      const successCount = results.filter(id => id !== null).length
      processedTools += successCount
      
      console.log(`✅ 批次完成: ${successCount}/${batch.length} 个工具详情页生成成功`)
    }

    // 11. 生成资讯详情页数据
    console.log('📊 生成资讯详情数据...')
    const newsDir = path.join(dataDir, 'news')
    await ensureDir(newsDir)

    const totalNews = allNews.length
    let processedNews = 0
    
    console.log(`📄 准备生成 ${totalNews} 个资讯详情页...`)
    
    for (let i = 0; i < totalNews; i += BATCH_SIZE) {
      const batch = allNews.slice(i, i + BATCH_SIZE)
      console.log(`📄 处理资讯批次 ${Math.floor(i/BATCH_SIZE) + 1}/${Math.ceil(totalNews/BATCH_SIZE)}: ${batch.length} 篇资讯`)
      
      const batchPromises = batch.map(async (news) => {
        try {
          // 获取相关资讯（同标签或相似标题的其他资讯）
          const relatedNews = db.prepare(`
            SELECT * FROM ai_news 
            WHERE status = 'published' AND id != ? 
            ORDER BY pub_date DESC, created_at DESC 
            LIMIT 6
          `).all(news.id)

          const newsDetail = {
            ...news,
            related_news: relatedNews
          }

          await writeJsonFile(
            path.join(newsDir, `${news.id}.json`),
            {
              success: true,
              data: newsDetail,
              generated_at: new Date().toISOString()
            }
          )
          
          return news.id
        } catch (error) {
          console.warn(`⚠️  跳过资讯详情 ${news.id}:`, error.message)
          return null
        }
      })
      
      const results = await Promise.all(batchPromises)
      const successCount = results.filter(id => id !== null).length
      processedNews += successCount
      
      console.log(`✅ 资讯批次完成: ${successCount}/${batch.length} 个资讯详情页生成成功`)
    }

    console.log('\n🎉 SQLite数据库静态文件生成完成!')
    console.log('📊 生成统计:')
    console.log(`  - 分类数据: ${categories.length} 个`)
    console.log(`  - 角色数据: ${roles.length} 个`)
    console.log(`  - 所有工具: ${allTools.length} 个`)
    console.log(`  - 热门工具: ${hotTools.length} 个`)
    console.log(`  - 最新工具: ${latestTools.length} 个`)
    console.log(`  - 推荐资讯: ${featuredNews.length} 篇`)
    console.log(`  - 最新资讯: ${latestNews.length} 篇`)
    console.log(`  - 资讯列表: ${allNews.length} 篇`)
    console.log(`  - 排行榜: ${roles.length + 1} 个`)
    console.log(`  - 工具详情: ${processedTools} 个 (共处理 ${totalTools} 个工具)`)
    console.log(`  - 资讯详情: ${processedNews} 个 (共处理 ${totalNews} 篇资讯)`)

  } catch (error) {
    console.error('❌ 生成静态数据失败:', error)
    console.error('错误详情:', error.stack)
    process.exit(1)
  } finally {
    if (db) {
      db.close()
      console.log('📊 数据库连接已关闭')
    }
  }
}

// 执行数据生成
generateStaticDataFromDB()