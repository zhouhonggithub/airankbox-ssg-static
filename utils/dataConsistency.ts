// 数据一致性工具函数，解决 SSR/CSR hydration 问题

// 安全的数据转换函数，确保服务器端和客户端数据结构一致
export const safeDataTransform = <T>(data: any, defaultValue: T): T => {
  if (data === null || data === undefined) {
    return defaultValue
  }
  return data
}

// 处理数组数据，确保始终返回数组
export const ensureArray = <T>(data: any): T[] => {
  if (!data) return []
  if (Array.isArray(data)) return data
  if (data.data && Array.isArray(data.data)) return data.data
  return []
}

// 处理对象数据，确保基本属性存在
export const normalizeToolData = (tool: any) => {
  if (!tool) return null
  
  return {
    id: tool.id || '',
    name: tool.name || tool.title || '',
    description: tool.description || tool.summary || '',
    logoUrl: tool.logo_url || tool.logoUrl || tool.icon || '',
    category: tool.category || '',
    tags: tool.tags ? (Array.isArray(tool.tags) ? tool.tags : tool.tags.split(',').filter(Boolean)) : 
          tool.subcategory ? tool.subcategory.split(',').filter(Boolean) : [],
    rating: tool.score || tool.rating || tool.final_score || 0,
    view_count: tool.view_count || tool.viewCount || 0,
    created_at: tool.created_at || tool.createdAt || '',
    // 确保所有可能的字段都有默认值
    company: tool.company || '',
    website_url: tool.website_url || '',
    subcategory: tool.subcategory || '',
    subcategory_names: tool.subcategory_names || '',
    rolenames: tool.rolenames || ''
  }
}

// 处理新闻数据标准化
export const normalizeNewsData = (news: any) => {
  if (!news) return null
  
  return {
    id: news.id || 0,
    title: news.title || '',
    description: news.description || news.summary || '',
    cover_image: news.cover_image || news.coverImage || news.image_url || '',
    published_at: news.published_at || news.publishedAt || news.created_at || '',
    category: news.category || '',
    tags: news.tags || '',
    author: news.author || '',
    source_name: news.source_name || news.sourceName || '',
    view_count: news.view_count || news.viewCount || 0,
    like_count: news.like_count || news.likeCount || 0,
    comment_count: news.comment_count || news.commentCount || 0,
    is_featured: news.is_featured || news.featured || 0
  }
}

// 创建响应式数据的安全初始化函数
export const createReactiveData = <T>(initialValue: T) => {
  const data = ref<T>(initialValue)
  
  const safeUpdate = (newValue: T) => {
    // 确保更新是安全的，避免 hydration mismatch
    if (process.client) {
      nextTick(() => {
        data.value = newValue
      })
    } else {
      data.value = newValue
    }
  }
  
  return { data, safeUpdate }
}

// 延迟执行函数, 避免 hydration 期间的不一致
export const safeClientOnlyUpdate = (callback: () => void) => {
  if (process.client) {
    nextTick(() => {
      callback()
    })
  }
}

// 检查是否为客户端环境
export const isClient = () => process.client

// 安全的数据加载钩子
export const useSafeAsyncData = <T>(
  key: string, 
  handler: () => Promise<T>,
  options?: {
    default?: () => T,
    server?: boolean,
    client?: boolean
  }
) => {
  const defaultFn = options?.default || (() => ({} as T))
  
  return useLazyAsyncData(key, handler, {
    default: defaultFn,
    server: options?.server !== false,
    client: options?.client !== false,
    // 确保 SSR 和 CSR 的一致性
    transform: (data: any) => {
      // 标准化数据结构
      if (data && typeof data === 'object') {
        return JSON.parse(JSON.stringify(data))
      }
      return data
    }
  })
}