// SSG专用静态数据服务 - 直接使用JSON文件

// 获取分类数据
export const getCategories = async () => {
  try {
    const categories = await $fetch('/api/api/data/categories.json') as any
    return {
      success: true,
      data: categories.data || categories,
      total: categories.total || (categories.data ? categories.data.length : categories.length)
    }
  } catch (error) {
    console.error('获取分类数据失败:', error)
    return { success: false, data: [], total: 0 }
  }
}

// 获取角色数据
export const getRoles = async () => {
  try {
    const roles = await $fetch('/api/data/roles.json') as any
    return {
      success: true,
      data: roles.data || roles,
      total: roles.total || (roles.data ? roles.data.length : roles.length)
    }
  } catch (error) {
    console.error('获取角色数据失败:', error)
    return { success: false, data: [], total: 0 }
  }
}

// 获取热门工具
export const getHotTools = async (limit?: number) => {
  try {
    const tools = await $fetch('/api/data/hot-tools.json') as any
    const data = tools.data || tools
    return {
      success: true,
      data: limit ? data.slice(0, limit) : data,
      total: data.length
    }
  } catch (error) {
    console.error('获取热门工具失败:', error)
    return { success: false, data: [], total: 0 }
  }
}

// 获取最新工具
export const getLatestTools = async (limit?: number) => {
  try {
    const tools = await $fetch('/api/data/latest-tools.json') as any
    const data = tools.data || tools
    return {
      success: true,
      data: limit ? data.slice(0, limit) : data,
      total: data.length
    }
  } catch (error) {
    console.error('获取最新工具失败:', error)
    return { success: false, data: [], total: 0 }
  }
}

// 获取工具详情
export const getToolDetail = async (id: string) => {
  try {
    const tool = await $fetch(`/api/data/tools/${id}.json`) as any
    return {
      success: true,
      data: tool.data || tool
    }
  } catch (error) {
    console.error(`获取工具详情失败 (${id}):`, error)
    return { success: false, data: null }
  }
}

// 获取推荐资讯
export const getFeaturedNews = async (limit?: number) => {
  try {
    const news = await $fetch('/api/data/featured-news.json') as any
    const data = news.data || news
    return {
      success: true,
      data: limit ? data.slice(0, limit) : data,
      total: data.length
    }
  } catch (error) {
    console.error('获取推荐资讯失败:', error)
    return { success: false, data: [], total: 0 }
  }
}

// 获取最新资讯
export const getLatestNews = async (limit?: number) => {
  try {
    const news = await $fetch('/api/data/latest-news.json') as any
    const data = news.data || news
    return {
      success: true,
      data: limit ? data.slice(0, limit) : data,
      total: data.length
    }
  } catch (error) {
    console.error('获取最新资讯失败:', error)
    return { success: false, data: [], total: 0 }
  }
}

// 获取所有资讯列表
export const getNewsList = async (page: number = 1, pageSize: number = 12) => {
  try {
    const news = await $fetch('/api/data/news-list.json') as any
    const data = news.data || news
    const total = data.length
    const start = (page - 1) * pageSize
    const end = start + pageSize
    
    return {
      success: true,
      data: data.slice(start, end),
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    }
  } catch (error) {
    console.error('获取资讯列表失败:', error)
    return { success: false, data: [], total: 0, page, pageSize, totalPages: 0 }
  }
}

// 获取资讯详情
export const getNewsDetail = async (id: string | number) => {
  try {
    const news = await $fetch(`/api/data/news/${id}.json`) as any
    return {
      success: true,
      data: news.data || news
    }
  } catch (error) {
    console.error(`获取资讯详情失败 (${id}):`, error)
    return { success: false, data: null }
  }
}

// 获取排行榜数据
export const getRankingTools = async (role: string = 'overall', page: number = 1, limit: number = 20) => {
  try {
    const ranking = await $fetch(`/api/data/ranking/${role}.json`) as any
    const data = ranking.data || ranking
    const total = data.length
    const start = (page - 1) * limit
    const end = start + limit
    
    return {
      success: true,
      data: data.slice(start, end),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  } catch (error) {
    console.error(`获取排行榜数据失败 (${role}):`, error)
    return { success: false, data: [], total: 0, page, limit, totalPages: 0 }
  }
}

// 获取首页数据
export const getHomepageData = async () => {
  try {
    const homepage = await $fetch('/api/data/homepage.json') as any
    return {
      success: true,
      data: homepage.data || homepage
    }
  } catch (error) {
    console.error('获取首页数据失败:', error)
    // 如果没有首页数据文件，尝试组合其他数据
    const [categories, hotTools, latestNews] = await Promise.all([
      getCategories(),
      getHotTools(6),
      getFeaturedNews(6)
    ])
    
    return {
      success: true,
      data: {
        categories: categories.data,
        hotTools: hotTools.data,
        featuredNews: latestNews.data
      }
    }
  }
}

// 统一的静态数据服务导出
export const staticDataService = {
  getCategories,
  getRoles,
  getHotTools,
  getLatestTools,
  getToolDetail,
  getFeaturedNews,
  getLatestNews,
  getNewsList,
  getNewsDetail,
  getRankingTools,
  getHomepageData
}