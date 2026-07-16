/**
 * 数据处理优化工具
 */

import type { Tool } from '~/types/tools'
import { cacheManager, CACHE_KEYS, CACHE_CONFIG } from './cacheManager'

export interface ProcessedHomepageData {
  hotTools: Tool[]
  latestTools: Tool[]
  categories: any[]
  weeklyNews: any[]
}

export interface DataProcessorOptions {
  batchSize?: number
  useCache?: boolean
  cacheKey?: string
  cacheTTL?: number // 缓存时间（毫秒）
}

/**
 * 数据处理器类
 */
export class DataProcessor {
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>()
  private options: Required<DataProcessorOptions>

  constructor(options: DataProcessorOptions = {}) {
    this.options = {
      batchSize: 100,
      useCache: true,
      cacheKey: 'homepage-data',
      cacheTTL: 5 * 60 * 1000, // 5分钟
      ...options
    }
  }

  /**
   * 获取缓存数据
   */
  private getCache(key: string): any | null {
    if (!this.options.useCache) return null

    const cached = this.cache.get(key)
    if (!cached) return null

    const now = Date.now()
    if (now - cached.timestamp > cached.ttl) {
      this.cache.delete(key)
      return null
    }

    return cached.data
  }

  /**
   * 设置缓存数据
   */
  private setCache(key: string, data: any, ttl?: number): void {
    if (!this.options.useCache) return

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttl || this.options.cacheTTL
    })
  }

  /**
   * 异步处理工具数据
   */
  async processTools(rawTools: any[]): Promise<Tool[]> {
    const cacheKey = `${CACHE_KEYS.PROCESSED_TOOLS}-${rawTools.length}`
    
    return cacheManager.getOrSet(
      cacheKey,
      async () => {
        return new Promise<Tool[]>((resolve) => {
          // 使用 setTimeout 模拟异步处理，避免阻塞主线程
          setTimeout(() => {
            const processed = rawTools
              .filter((tool: any) => tool.id && tool.id.trim() !== '')
              .map((tool: any) => ({
                ...tool,
                logoUrl: tool.logo_url || tool.logoUrl || '/default-tool-icon.svg',
                websiteUrl: tool.website_url || tool.websiteUrl,
                viewCount: tool.view_count || tool.viewCount || 0,
                createdAt: tool.created_at || tool.createdAt,
                rating: tool.score || tool.rating || 0
              }))

            resolve(processed)
          }, 0)
        })
      },
      CACHE_CONFIG.MEDIUM
    )
  }

  /**
   * 异步处理分类数据
   */
  async processCategories(categoriesData: any[], allTools: Tool[]): Promise<any[]> {
    const cacheKey = `${CACHE_KEYS.CATEGORIES}-${categoriesData.length}-${allTools.length}`
    
    return cacheManager.getOrSet(
      cacheKey,
      async () => {
        return new Promise<any[]>((resolve) => {
          setTimeout(() => {
            const processed = categoriesData.map((category: any) => {
              let categoryTools: Tool[] = []

              if (category.level === 1) {
                // 主分类处理
                const subCategoryCodes = categoriesData
                  .filter((cat: any) => cat.level === 2 && cat.parent_id === category.id)
                  .map((cat: any) => cat.code)

                categoryTools = allTools.filter((tool: any) => {
                  if (tool.category === category.code) return true
                  
                  if (tool.subcategory && subCategoryCodes.length > 0) {
                    const toolSubCategories = tool.subcategory.split(',').map((s: string) => s.trim())
                    return toolSubCategories.some(toolSubCat => subCategoryCodes.includes(toolSubCat))
                  }
                  
                  return false
                })
              } else if (category.level === 2) {
                // 子分类处理
                categoryTools = allTools.filter((tool: any) => {
                  if (tool.subcategory) {
                    const subCategories = tool.subcategory.split(',').map((s: string) => s.trim())
                    return subCategories.includes(category.code)
                  }
                  return false
                })
              }

              // 排序分类工具
              const sortedCategoryTools = categoryTools.sort((a: any, b: any) => {
                const aRank = a.ranknum || 999999
                const bRank = b.ranknum || 999999
                if (aRank === bRank) {
                  return (b.viewCount || 0) - (a.viewCount || 0)
                }
                return aRank - bRank
              })

              return {
                ...category,
                tools: sortedCategoryTools
              }
            })

            resolve(processed)
          }, 0)
        })
      },
      CACHE_CONFIG.MEDIUM
    )
  }

  /**
   * 异步处理资讯数据
   */
  async processNews(rawNews: any[]): Promise<any[]> {
    const cacheKey = `${CACHE_KEYS.WEEKLY_NEWS}-${rawNews.length}`
    
    return cacheManager.getOrSet(
      cacheKey,
      async () => {
        return new Promise<any[]>((resolve) => {
          setTimeout(() => {
            const processed = rawNews
              .map((news: any) => ({
                id: news.id || `news-${Date.now()}-${Math.random()}`,
                title: news.title || '暂无标题',
                publishedAt: news.published_at || news.publishedAt || news.created_at || new Date().toISOString(),
                imageUrl: news.cover_image || news.coverImage || news.image_url || null
              }))
              .filter(news => news.title !== '暂无标题')

            resolve(processed)
          }, 0)
        })
      },
      CACHE_CONFIG.SHORT
    )
  }

  /**
   * 分批处理大量数据
   */
  async processBatch<T, R>(
    items: T[],
    processor: (batch: T[]) => Promise<R[]>,
    batchSize?: number
  ): Promise<R[]> {
    const size = batchSize || this.options.batchSize
    const results: R[] = []

    for (let i = 0; i < items.length; i += size) {
      const batch = items.slice(i, i + size)
      const batchResults = await processor(batch)
      results.push(...batchResults)
      
      // 让出控制权，避免阻塞主线程
      await new Promise(resolve => setTimeout(resolve, 0))
    }

    return results
  }

  /**
   * 清除缓存
   */
  clearCache(key?: string): void {
    if (key) {
      this.cache.delete(key)
    } else {
      this.cache.clear()
    }
  }

  /**
   * 获取缓存统计信息
   */
  getCacheStats(): { size: number; keys: string[] } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys())
    }
  }
}

/**
 * 工具排序函数
 */
export const sortTools = {
  byDate: (tools: Tool[]) => {
    return [...tools].sort((a: any, b: any) => {
      const aTime = new Date(a.update_date || a.release_date || a.createdAt || '').getTime()
      const bTime = new Date(b.update_date || b.release_date || b.createdAt || '').getTime()
      return bTime - aTime
    })
  },

  byPopularity: (tools: Tool[]) => {
    return [...tools].sort((a: any, b: any) => 
      (b.viewCount || b.rating || 0) - (a.viewCount || a.rating || 0)
    )
  },

  byRank: (tools: Tool[]) => {
    return [...tools].sort((a: any, b: any) => {
      const aRank = a.ranknum || 999999
      const bRank = b.ranknum || 999999
      if (aRank === bRank) {
        return (b.viewCount || 0) - (a.viewCount || 0)
      }
      return aRank - bRank
    })
  }
}

/**
 * 创建默认数据处理器实例
 */
export const createDataProcessor = (options?: DataProcessorOptions) => {
  return new DataProcessor(options)
}