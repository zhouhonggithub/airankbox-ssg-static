// SSG 静态数据服务 - 替换动态API调用
// 保持向后兼容，内部使用自适应数据服务

import { useAdaptiveData } from './adaptiveDataService'

// 静态数据获取函数（向后兼容）
export const staticDataService = {
  // 获取分类数据
  async getCategories() {
    try {
      const categories = await $fetch('/api/data/categories.json') as any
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
      const tools = await $fetch('/api/data/hot-tools.json') as any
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
      const tools = await $fetch('/api/data/latest-tools.json') as any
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
      const news = await $fetch('/api/data/featured-news.json') as any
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
      const news = await $fetch('/api/data/news-list.json') as any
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
          const homepageData = await $fetch('/api/data/homepage.json') as any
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
    try {
      const toolData = await $fetch(`/api/data/tools/${toolId}.json`) as any
      return {
        success: true,
        data: toolData.data || toolData
      }
    } catch (error) {
      console.error(`获取工具详情失败 (${toolId}):`, error)
      return { success: false, data: null }
    }
  },

  // 获取排行榜数据
  async getRankingData(category = 'overall', limit?: number) {
    try {
      const rankingData = await $fetch(`/api/data/ranking/${category}.json`) as any
      const tools = limit ? rankingData.data.slice(0, limit) : rankingData.data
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
      console.error(`获取排行榜数据失败 (${category}):`, error)
      return { success: false, data: [], total: 0 }
    }
  },

  // 获取所有可用的排行榜分类
  async getAvailableRankingCategories() {
    try {
      const roles = await $fetch('/api/data/roles.json') as any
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

      return {
        success: true,
        data: [...mainCategories, ...roleCategories]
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
      const news = await $fetch('/api/data/featured-news.json') as any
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
      const news = await $fetch('/api/data/featured-news.json') as any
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
      const news = await $fetch('/api/data/news-list.json') as any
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
    try {
      const newsDetail = await $fetch(`/api/data/news/${newsId}.json`) as any
      return newsDetail.success ? newsDetail.data : newsDetail
    } catch (error) {
      console.warn(`获取资讯详情失败 ${newsId}:`, error.message || error)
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
  getRankingData: staticDataService.getRankingData.bind(staticDataService)
}

// 默认导出（保持向后兼容）
export default {
  tools: staticDataService,
  news: staticNewsService,
  combined: staticCombinedService
}