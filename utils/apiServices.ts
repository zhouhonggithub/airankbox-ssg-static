// API 服务集成 - 替换模拟数据

// API 基础 URLs - 修复端口配置
export const API_ENDPOINTS = {
  TOOLS_BASE: 'http://localhost:3001/api',
  NEWS_BASE: 'http://localhost:3001/api'
}

// 工具相关 API 服务
export const toolsService = {
  // 获取所有工具
  async getAllTools() {
    try {
      const response = await $fetch(`${API_ENDPOINTS.TOOLS_BASE}/all-tools`)
      return response
    } catch (error) {
      console.error('获取所有工具失败:', error)
      throw error
    }
  },

  // 获取推荐工具
  async getTrendingTools(limit = 6) {
    try {
      const response = await $fetch(`${API_ENDPOINTS.TOOLS_BASE}/tools-filtered?limit=${limit}&trending=1`)
      return response
    } catch (error) {
      console.error('获取推荐工具失败:', error)
      throw error
    }
  },

  // 获取工具详情 (POST 请求)
  async getToolDetail(toolId: string) {
    try {
      const response = await $fetch(`${API_ENDPOINTS.TOOLS_BASE}/tools/${toolId}/view`, {
        method: 'POST'
      })
      return response
    } catch (error) {
      console.error('获取工具详情失败:', error)
      throw error
    }
  },

  // 获取分类
  async getCategories() {
    try {
      const response = await $fetch(`${API_ENDPOINTS.TOOLS_BASE}/categories`)
      return response
    } catch (error) {
      console.error('获取分类失败:', error)
      throw error
    }
  },

  // 获取排行榜数据
  async getRankingData(role = 'all', page = 1, limit = 20) {
    try {
      const response = await $fetch(`${API_ENDPOINTS.TOOLS_BASE}/tools-ranking`, {
        query: {
          role,
          page,
          limit
        }
      })
      return response
    } catch (error) {
      console.error('获取排行榜数据失败:', error)
      throw error
    }
  }
}

// 新闻相关 API 服务
export const newsService = {
  // 获取新闻列表
  async getNewsList(page = 1, pageSize = 12) {
    try {
      const response = await $fetch(`${API_ENDPOINTS.NEWS_BASE}/news?page=${page}&pageSize=${pageSize}`)
      return response
    } catch (error) {
      console.error('获取新闻列表失败:', error)
      throw error
    }
  },

  // 获取推荐新闻
  async getFeaturedNews(pageSize = 6) {
    try {
      const response = await $fetch(`${API_ENDPOINTS.NEWS_BASE}/news?featured=true&pageSize=${pageSize}`)
      return response
    } catch (error) {
      console.error('获取推荐新闻失败:', error)
      throw error
    }
  },

  // 获取最新资讯
  async getLatestNews(limit = 10) {
    try {
      const response = await $fetch(`${API_ENDPOINTS.TOOLS_BASE}/news/latest?limit=${limit}`)
      return response
    } catch (error) {
      console.error('获取最新资讯失败:', error)
      throw error
    }
  },

  // 获取资讯详情
  async getNewsDetail(newsId: string | number) {
    try {
      const response = await $fetch(`${API_ENDPOINTS.TOOLS_BASE}/news/${newsId}/view`)
      return response
    } catch (error) {
      console.error('获取资讯详情失败:', error)
      throw error
    }
  }
}

// 组合服务 - 用于页面中同时获取多个数据源
export const combinedService = {
  // 首页数据
  async getHomepageData() {
    try {
      const [allTools, categories, featuredNews, trendingTools] = await Promise.all([
        toolsService.getAllTools(),
        toolsService.getCategories(),
        newsService.getFeaturedNews(9), // 首页推荐资讯九宫格
        toolsService.getTrendingTools(6)
      ])

      return {
        tools: allTools,
        categories,
        featuredNews,
        trendingTools
      }
    } catch (error) {
      console.error('获取首页数据失败:', error)
      throw error
    }
  },

  // 资讯首页数据
  async getNewsPageData(page = 1) {
    try {
      const [newsList, featuredNews] = await Promise.all([
        newsService.getNewsList(page, 12),
        newsService.getFeaturedNews(9) // 九宫格推荐
      ])

      return {
        newsList,
        featuredNews
      }
    } catch (error) {
      console.error('获取资讯页数据失败:', error)
      throw error
    }
  },

  // 侧边栏数据 (用于工具详情页和资讯详情页)
  async getSidebarData() {
    try {
      const [latestNews, trendingTools] = await Promise.all([
        newsService.getLatestNews(4), // 最新资讯4条
        toolsService.getTrendingTools(3) // 推荐工具3个
      ])

      return {
        latestNews,
        trendingTools
      }
    } catch (error) {
      console.error('获取侧边栏数据失败:', error)
      throw error
    }
  },

  // 排行榜页面数据
  async getRankingPageData(role = 'all', page = 1, limit = 20) {
    try {
      const [rankingData, hotTools] = await Promise.all([
        toolsService.getRankingData(role, page, limit),
        toolsService.getTrendingTools(6) // 侧边栏热门工具
      ])

      return {
        rankingData,
        hotTools
      }
    } catch (error) {
      console.error('获取排行榜页面数据失败:', error)
      throw error
    }
  }
}