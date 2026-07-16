// SSG 静态数据服务 - 替换动态API调用
// 保持向后兼容，内部使用自适应数据服务

import { useAdaptiveData } from './adaptiveDataService'

// 🔧 智能环境检测函数
const detectEnvironment = () => {
  // 🔧 首先检查 Nuxt 环境变量
  const isDevelopment = process.dev
  const isProduction = process.env.NODE_ENV === 'production'
  
  if (typeof window === 'undefined') {
    // 服务器端环境检测
    console.log('🖥️ 服务器端环境检测:', { isDevelopment, isProduction })
    return {
      isServer: true,
      isStatic: !isDevelopment,  // 开发时用API，构建时用静态文件
      isDev: isDevelopment
    }
  }
  
  // 客户端环境检测
  const href = window.location.href
  const protocol = window.location.protocol
  
  console.log('🔍 客户端环境检测:', { 
    href, 
    protocol,
    isDevelopment, 
    isProduction,
    processEnv: process.env.NODE_ENV
  })
  
  // 1. 文件协议 = 静态文件
  if (protocol === 'file:') {
    console.log('📁 检测到文件协议，使用静态模式')
    return { isServer: false, isStatic: true, isDev: false }
  }
  
  // 2. 🔧 更严格的开发环境检测：只有 process.dev 为 true 且端口是 3000 才认为是开发环境
  if (isDevelopment && href.includes('localhost:3000')) {
    console.log('🔧 检测到开发环境 (process.dev=true + localhost:3000)')
    return { isServer: false, isStatic: false, isDev: true }
  }
  
  // 3. 🔧 所有其他情况都使用静态模式（包括 npm run preview）
  console.log('🚀 使用静态模式 (预览/生产环境)')
  return { isServer: false, isStatic: true, isDev: false }
}

// 智能数据获取函数 - 适配静态和动态环境
const smartFetch = async (path: string) => {
  const env = detectEnvironment()
  
  console.log(`🔗 staticDataService.smartFetch: 开始获取数据`, {
    path,
    env: env.context
  })
  
  // 服务器端构建时直接读取文件系统
  if (env.isServer) {
    try {
      const fs = await import('fs/promises')
      const pathModule = await import('path')
      
      // 转换API路径为文件系统路径
      const jsonPath = path.replace('/api/data/', '/data/')
      const filePath = pathModule.join(process.cwd(), 'public', jsonPath)
      
      console.log(`🗂️ staticDataService.smartFetch: 服务器端构建 - 尝试读取文件`, {
        originalPath: path,
        jsonPath,
        filePath,
        fileExists: await fs.access(filePath).then(() => true).catch(() => false)
      })
      
      const content = await fs.readFile(filePath, 'utf-8')
      const parsed = JSON.parse(content)
      
      console.log(`✅ staticDataService.smartFetch: 服务器端文件读取成功`, {
        filePath,
        contentLength: content.length,
        hasData: !!parsed,
        topLevelKeys: parsed ? Object.keys(parsed) : []
      })
      
      return parsed
    } catch (error) {
      console.error(`❌ 服务器端文件读取失败: ${path}`, error.message || error)
      throw error
    }
  }
  
  // 开发环境优先使用 API 路由，但总是有静态文件回退
  if (env.isDev && !env.isStatic) {
    try {
      console.log(`🔧 staticDataService.smartFetch: 开发环境 - 尝试使用API路由 ${path}`)
      const result = await $fetch(path)
      console.log(`✅ staticDataService.smartFetch: API路由成功`, {
        path,
        hasResult: !!result,
        resultKeys: result ? Object.keys(result) : []
      })
      return result
    } catch (error) {
      console.warn(`⚠️ API路由失败，回退到静态文件: ${path}`, error.message || error)
    }
  }

  // 🔧 统一使用静态文件路径（无论是开发环境回退还是生产环境）
  const jsonPath = path.replace('/api/data/', '/data/')
  try {
    console.log(`📁 staticDataService.smartFetch: 使用静态文件 ${jsonPath}`, {
      originalPath: path,
      isDevFallback: env.isDev,
      isStaticEnv: env.isStatic
    })
    const result = await $fetch(jsonPath)
    console.log(`✅ staticDataService.smartFetch: 静态文件成功`, {
      jsonPath,
      hasResult: !!result,
      resultKeys: result ? Object.keys(result) : []
    })
    return result
  } catch (staticError) {
    console.error(`❌ 静态文件获取失败: ${jsonPath}`, staticError.message || staticError)
    throw staticError
  }
}

// 静态数据获取函数（向后兼容）
export const staticDataService = {
  // 获取分类数据
  async getCategories() {
    try {
      const categories = await smartFetch('/api/data/categories.json') as any
      return {
        success: true,
        data: categories.data || categories,
        total: categories.total || (categories.data ? categories.data.length : categories.length)
      }
    } catch (error) {
      console.error('获取分类数据失败:', error)
      return { success: false, data: [], total: 0 }
    }
  },

  // 获取热门工具
  async getHotTools(limit = 50) {
    try {
      const tools = await smartFetch('/api/data/hot-tools.json') as any
      const data = tools.data || tools
      const limitedTools = limit ? data.slice(0, limit) : data
      return {
        success: true,
        data: limitedTools,
        total: limitedTools.length
      }
    } catch (error) {
      console.warn('获取热门工具失败:', error.message || error)
      return { success: false, data: [], total: 0 }
    }
  },

  // 获取最新工具
  async getLatestTools(limit = 30) {
    try {
      const tools = await smartFetch('/api/data/latest-tools.json') as any
      const data = tools.data || tools
      const limitedTools = limit ? data.slice(0, limit) : data
      return {
        success: true,
        data: limitedTools,
        total: limitedTools.length
      }
    } catch (error) {
      console.error('获取最新工具失败:', error)
      return { success: false, data: [], total: 0 }
    }
  },

  // 获取推荐资讯
  async getFeaturedNews(limit = 20) {
    try {
      const news = await smartFetch('/api/data/featured-news.json') as any
      const data = news.data || news || []
      const limitedNews = Array.isArray(data) ? (limit ? data.slice(0, limit) : data) : []
      return {
        success: true,
        data: limitedNews,
        total: limitedNews.length
      }
    } catch (error) {
      console.warn('获取推荐资讯失败，返回空数据:', error.message || error)
      return { success: false, data: [], total: 0 }
    }
  },

  // 获取所有资讯
  async getAllNews(limit?: number) {
    try {
      const news = await smartFetch('/api/data/news-list.json') as any
      const data = news.data || news || []
      const limitedNews = Array.isArray(data) ? (limit ? data.slice(0, limit) : data) : []
      return {
        success: true,
        data: limitedNews,
        total: limitedNews.length
      }
    } catch (error) {
      console.warn('获取资讯列表失败，返回空数据:', error.message || error)
      return { success: false, data: [], total: 0 }
    }
  },

  // 获取首页综合数据
  async getHomepageData() {
    try {
      // 在开发模式下，添加重试机制
      let lastError: any = null
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const homepageData = await smartFetch('/api/data/homepage.json') as any
          const data = homepageData.data || homepageData
          return {
            success: true,
            tools: data.tools || [],
            categories: data.categories || [],
            news: data.news || []
          }
        } catch (error) {
          lastError = error
          // 在开发模式下，如果是404错误，等待一下再重试
          if (attempt < 2 && process.dev) {
            await new Promise(resolve => setTimeout(resolve, 1000))
            continue
          }
          throw error
        }
      }
      throw lastError
    } catch (error) {
      console.warn('获取首页数据失败，使用替代方案:', error.message || error)
      
      // 如果获取失败，尝试直接获取单独的数据文件
      try {
        const [toolsData, categoriesData] = await Promise.all([
          this.getHotTools().catch(() => ({ success: false, data: [] })),
          this.getCategories().catch(() => ({ success: false, data: [] }))
        ])
        
        return {
          success: true,
          tools: toolsData.data || [],
          categories: categoriesData.data || [],
          news: []
        }
      } catch (fallbackError) {
        console.error('替代方案也失败了:', fallbackError)
        return {
          success: false,
          tools: [],
          categories: [],
          news: []
        }
      }
    }
  },

  // 获取工具详情
  async getToolDetail(toolId: string) {
    console.log(`🛠️ staticDataService.getToolDetail: 开始获取工具详情`, {
      toolId,
      targetPath: `/api/data/tools/${toolId}.json`
    })
    
    try {
      const toolData = await smartFetch(`/api/data/tools/${toolId}.json`) as any
      console.log(`🛠️ staticDataService.getToolDetail: 获取成功`, {
        toolId,
        hasToolData: !!toolData,
        hasData: !!(toolData?.data),
        toolDataKeys: toolData ? Object.keys(toolData) : [],
        dataKeys: toolData?.data ? Object.keys(toolData.data) : [],
        hasSimilarTools: !!(toolData?.data?.similar_tools),
        hasRelatedNews: !!(toolData?.data?.related_news),
        similarToolsCount: Array.isArray(toolData?.data?.similar_tools) ? toolData.data.similar_tools.length : 0,
        relatedNewsCount: Array.isArray(toolData?.data?.related_news) ? toolData.data.related_news.length : 0
      })
      
      return {
        success: true,
        data: toolData.data || toolData
      }
    } catch (error) {
      console.error('🛠️ staticDataService.getToolDetail: 获取工具详情失败:', {
        toolId,
        error: error.message,
        stack: error.stack
      })
      return { success: false, data: null }
    }
  },

  // 获取排行榜数据
  async getRankingData(category = 'overall', limit?: number) {
    console.log(`🏆 staticDataService.getRankingData: 开始获取排行榜数据`, {
      category,
      limit,
      targetPath: `/api/data/ranking/${category}.json`
    })
    
    try {
      const rankingData = await smartFetch(`/api/data/ranking/${category}.json`) as any
      console.log(`🏆 staticDataService.getRankingData: 排行榜数据获取成功`, {
        category,
        hasRankingData: !!rankingData,
        hasData: !!(rankingData?.data),
        originalDataLength: Array.isArray(rankingData?.data) ? rankingData.data.length : 0,
        rankingDataKeys: rankingData ? Object.keys(rankingData) : []
      })
      
      const tools = limit ? rankingData.data.slice(0, limit) : rankingData.data
      console.log(`🏆 staticDataService.getRankingData: 数据处理完成`, {
        category,
        limit,
        finalDataLength: Array.isArray(tools) ? tools.length : 0
      })
      
      return {
        success: true,
        data: tools,
        total: tools.length,
        category: rankingData.category,
        category_name: rankingData.category_name,
        description: rankingData.description,
        generated_at: rankingData.generated_at
      }
    } catch (error) {
      console.error(`🏆 staticDataService.getRankingData: 获取排行榜数据失败 (${category}):`, error)
      return { success: false, data: [], total: 0 }
    }
  },

  // 获取所有可用的排行榜分类
  async getAvailableRankingCategories() {
    console.log('🎭 staticDataService.getAvailableRankingCategories: 开始获取排行榜分类')
    
    try {
      const roles = await smartFetch('/api/data/roles.json') as any
      console.log('🎭 staticDataService.getAvailableRankingCategories: 角色数据获取结果:', {
        hasRoles: !!roles,
        hasData: !!(roles?.data),
        dataLength: Array.isArray(roles?.data) ? roles.data.length : 0,
        firstRole: roles?.data?.[0]
      })
      
      const roleCategories = (roles.data || []).map((role: any) => ({
        code: role.code,
        name: role.name,
        description: role.sceneText,
        type: 'role'
      }))

      const mainCategories = [
        { code: 'overall', name: '通用机器人', description: '基于综合评分的通用聊天机器人排行榜', type: 'overall' },
        { code: 'ai_writing', name: 'AI写作工具', description: '专业AI写作和内容创作工具排行榜', type: 'category' },
        { code: 'ai_image', name: 'AI图像工具', description: 'AI图像生成、编辑和处理工具排行榜', type: 'category' },
        { code: 'ai_chat', name: 'AI聊天对话', description: 'AI聊天机器人和对话助手排行榜', type: 'category' },
        { code: 'ai_coding', name: 'AI开发编程', description: 'AI编程辅助和开发工具排行榜', type: 'category' },
        { code: 'ai_video', name: 'AI视频工具', description: 'AI视频生成、编辑和处理工具排行榜', type: 'category' },
        { code: 'ai_design', name: 'AI设计工具', description: 'AI设计和创意工具排行榜', type: 'category' }
      ]

      const allCategories = [...mainCategories, ...roleCategories]
      
      console.log('🎭 staticDataService.getAvailableRankingCategories: 最终分类结果:', {
        mainCategoriesCount: mainCategories.length,
        roleCategoriesCount: roleCategories.length,
        totalCategories: allCategories.length,
        roleNames: roleCategories.map(r => r.name)
      })
      
      return {
        success: true,
        data: allCategories
      }
    } catch (error) {
      console.error('获取排行榜分类失败:', error)
      return { success: false, data: [] }
    }
  },

  // 获取所有可用分类代码（用于预渲染）
  getAllRankingCategoryCodes() {
    return [
      'overall', 'ai_writing', 'ai_image', 'ai_chat', 'ai_coding', 'ai_video', 'ai_design',
      'developer', 'content_creator', 'designer', 'marketer', 'student', 'educator', 
      'researcher', 'data_analyst', 'customer_service', 'decision_maker', 'literature_heavy'
    ]
  },

  // 搜索工具（客户端功能，基于静态数据）
  async searchTools(query: string, category?: string) {
    try {
      const [hotTools, latestTools] = await Promise.all([
        this.getHotTools(),
        this.getLatestTools()
      ])
      
      const allTools = [...hotTools.data, ...latestTools.data]
      
      let filteredTools = allTools.filter(tool => 
        tool.name.toLowerCase().includes(query.toLowerCase()) ||
        tool.description.toLowerCase().includes(query.toLowerCase()) ||
        tool.tags?.some((tag: string) => tag.toLowerCase().includes(query.toLowerCase()))
      )

      if (category && category !== 'all') {
        filteredTools = filteredTools.filter(tool => 
          tool.category === category || 
          tool.subcategory?.includes(category)
        )
      }

      return {
        success: true,
        data: filteredTools,
        total: filteredTools.length,
        query,
        category
      }
    } catch (error) {
      console.error('搜索工具失败:', error)
      return { success: false, data: [], total: 0 }
    }
  }
}

// 新闻相关静态数据服务
export const staticNewsService = {
  // 获取最新资讯
  async getLatestNews(limit = 10) {
    try {
      const news = await smartFetch('/api/data/featured-news.json') as any
      const data = news.data || news || []
      const limitedNews = Array.isArray(data) ? (limit ? data.slice(0, limit) : data) : []
      return {
        success: true,
        data: limitedNews,
        total: limitedNews.length
      }
    } catch (error) {
      console.warn('获取最新资讯失败，返回空数据:', error.message || error)
      return { success: false, data: [], total: 0 }
    }
  },

  // 获取推荐资讯
  async getFeaturedNews(limit = 8) {
    try {
      const news = await smartFetch('/api/data/featured-news.json') as any
      const data = news.data || news || []
      const limitedNews = Array.isArray(data) ? (limit ? data.slice(0, limit) : data) : []
      return {
        success: true,
        data: limitedNews,
        total: limitedNews.length
      }
    } catch (error) {
      console.warn('获取推荐资讯失败，尝试获取最新资讯:', error.message || error)
      // 如果推荐资讯获取失败，回退到最新资讯
      return this.getLatestNews(limit)
    }
  },

  // 获取所有资讯
  async getAllNews(limit?: number) {
    return staticDataService.getAllNews(limit)
  },

  // 获取分页资讯（用于瀑布流加载）
  async getNewsByPage(page = 1, pageSize = 20) {
    try {
      // 使用news-list.json获取所有资讯数据
      const news = await smartFetch('/api/data/news-list.json') as any
      const data = news.data || news || []
      
      if (!Array.isArray(data)) {
        return {
          success: false,
          data: [],
          total: 0,
          hasMore: false,
          currentPage: page
        }
      }

      const startIndex = (page - 1) * pageSize
      const endIndex = startIndex + pageSize
      const paginatedData = data.slice(startIndex, endIndex)
      const hasMore = endIndex < data.length

      return {
        success: true,
        data: paginatedData,
        total: data.length,
        hasMore,
        currentPage: page,
        pageSize,
        totalPages: Math.ceil(data.length / pageSize)
      }
    } catch (error) {
      console.warn('获取分页资讯失败:', error.message || error)
      return {
        success: false,
        data: [],
        total: 0,
        hasMore: false,
        currentPage: page
      }
    }
  },

  // 获取资讯详情
  async getNewsDetail(newsId: string) {
    console.log(`📰 staticDataService.getNewsDetail: 开始获取资讯详情`, {
      newsId,
      targetPath: `/api/data/news/${newsId}.json`
    })
    
    try {
      const newsDetail = await smartFetch(`/api/data/news/${newsId}.json`) as any
      console.log(`📰 staticDataService.getNewsDetail: 获取成功`, {
        newsId,
        hasNewsDetail: !!newsDetail,
        hasData: !!(newsDetail?.data),
        newsDetailKeys: newsDetail ? Object.keys(newsDetail) : [],
        dataKeys: newsDetail?.data ? Object.keys(newsDetail.data) : [],
        hasRecommendedReading: !!(newsDetail?.data?.recommended_reading),
        recommendedReadingCount: Array.isArray(newsDetail?.data?.recommended_reading) ? 
          newsDetail.data.recommended_reading.length : 0,
        success: newsDetail?.success
      })
      
      return newsDetail.success ? newsDetail.data : newsDetail
    } catch (error) {
      console.error('📰 staticDataService.getNewsDetail: 获取资讯详情失败:', {
        newsId,
        error: error.message,
        stack: error.stack
      })
      return null
    }
  }
}

// 组合服务（兼容原有API结构）
export const staticCombinedService = {
  // 获取首页数据
  async getHomepageData() {
    return staticDataService.getHomepageData()
  },

  // 获取所有工具
  async getAllTools() {
    try {
      const [hotTools, latestTools] = await Promise.all([
        staticDataService.getHotTools(),
        staticDataService.getLatestTools()
      ])
      
      const allTools = [...hotTools.data, ...latestTools.data]
      return {
        success: true,
        data: allTools,
        total: allTools.length
      }
    } catch (error) {
      console.error('获取所有工具失败:', error)
      return { success: false, data: [], total: 0 }
    }
  }
}

// 工具服务
export const staticToolsService = {
  getToolDetail: staticDataService.getToolDetail.bind(staticDataService),
  getHotTools: staticDataService.getHotTools.bind(staticDataService),
  getLatestTools: staticDataService.getLatestTools.bind(staticDataService),
  searchTools: staticDataService.searchTools.bind(staticDataService)
}

// 排行榜服务
export const staticRankingService = {
  getRankingData: staticDataService.getRankingData.bind(staticDataService),
  getAvailableRankingCategories: staticDataService.getAvailableRankingCategories.bind(staticDataService)
}

// 默认导出（保持向后兼容）
export default {
  tools: staticDataService,
  news: staticNewsService,
  combined: staticCombinedService
}