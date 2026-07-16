/**
 * 缓存管理器
 */

export interface CacheItem<T = any> {
  data: T
  timestamp: number
  ttl: number
  version?: string
}

export interface CacheOptions {
  ttl?: number // 生存时间（毫秒）
  version?: string // 版本号，用于缓存失效
  storage?: 'memory' | 'session' | 'local' // 存储类型
}

export class CacheManager {
  private memoryCache = new Map<string, CacheItem>()
  private readonly defaultTTL = 5 * 60 * 1000 // 5分钟
  private readonly maxMemoryItems = 100 // 内存缓存最大项目数

  /**
   * 获取缓存数据
   */
  get<T = any>(key: string, options: CacheOptions = {}): T | null {
    const { storage = 'memory' } = options

    try {
      let item: CacheItem<T> | null = null

      switch (storage) {
        case 'memory':
          item = this.memoryCache.get(key) as CacheItem<T> || null
          break
        case 'session':
          if (process.client) {
            const stored = sessionStorage.getItem(key)
            item = stored ? JSON.parse(stored) : null
          }
          break
        case 'local':
          if (process.client) {
            const stored = localStorage.getItem(key)
            item = stored ? JSON.parse(stored) : null
          }
          break
      }

      if (!item) return null

      // 检查是否过期
      const now = Date.now()
      if (now - item.timestamp > item.ttl) {
        this.delete(key, { storage })
        return null
      }

      // 检查版本
      if (options.version && item.version !== options.version) {
        this.delete(key, { storage })
        return null
      }

      return item.data
    } catch (error) {
      console.warn(`Cache get error for key ${key}:`, error)
      return null
    }
  }

  /**
   * 设置缓存数据
   */
  set<T = any>(key: string, data: T, options: CacheOptions = {}): void {
    const {
      ttl = this.defaultTTL,
      version,
      storage = 'memory'
    } = options

    const item: CacheItem<T> = {
      data,
      timestamp: Date.now(),
      ttl,
      version
    }

    try {
      switch (storage) {
        case 'memory':
          // 检查内存缓存大小限制
          if (this.memoryCache.size >= this.maxMemoryItems) {
            this.cleanupMemoryCache()
          }
          this.memoryCache.set(key, item)
          break
        case 'session':
          if (process.client) {
            sessionStorage.setItem(key, JSON.stringify(item))
          }
          break
        case 'local':
          if (process.client) {
            localStorage.setItem(key, JSON.stringify(item))
          }
          break
      }
    } catch (error) {
      console.warn(`Cache set error for key ${key}:`, error)
    }
  }

  /**
   * 删除缓存数据
   */
  delete(key: string, options: CacheOptions = {}): void {
    const { storage = 'memory' } = options

    try {
      switch (storage) {
        case 'memory':
          this.memoryCache.delete(key)
          break
        case 'session':
          if (process.client) {
            sessionStorage.removeItem(key)
          }
          break
        case 'local':
          if (process.client) {
            localStorage.removeItem(key)
          }
          break
      }
    } catch (error) {
      console.warn(`Cache delete error for key ${key}:`, error)
    }
  }

  /**
   * 清空缓存
   */
  clear(storage: 'memory' | 'session' | 'local' = 'memory'): void {
    try {
      switch (storage) {
        case 'memory':
          this.memoryCache.clear()
          break
        case 'session':
          if (process.client) {
            sessionStorage.clear()
          }
          break
        case 'local':
          if (process.client) {
            localStorage.clear()
          }
          break
      }
    } catch (error) {
      console.warn(`Cache clear error for storage ${storage}:`, error)
    }
  }

  /**
   * 获取或设置缓存（如果不存在则执行获取函数）
   */
  async getOrSet<T = any>(
    key: string,
    getter: () => Promise<T>,
    options: CacheOptions = {}
  ): Promise<T> {
    // 尝试从缓存获取
    const cached = this.get<T>(key, options)
    if (cached !== null) {
      return cached
    }

    // 缓存不存在，执行获取函数
    try {
      const data = await getter()
      this.set(key, data, options)
      return data
    } catch (error) {
      console.error(`Error in getOrSet for key ${key}:`, error)
      throw error
    }
  }

  /**
   * 批量获取缓存
   */
  getBatch<T = any>(keys: string[], options: CacheOptions = {}): Record<string, T | null> {
    const result: Record<string, T | null> = {}
    keys.forEach(key => {
      result[key] = this.get<T>(key, options)
    })
    return result
  }

  /**
   * 批量设置缓存
   */
  setBatch<T = any>(items: Record<string, T>, options: CacheOptions = {}): void {
    Object.entries(items).forEach(([key, data]) => {
      this.set(key, data, options)
    })
  }

  /**
   * 检查缓存是否存在且有效
   */
  has(key: string, options: CacheOptions = {}): boolean {
    return this.get(key, options) !== null
  }

  /**
   * 获取缓存统计信息
   */
  getStats(): {
    memorySize: number
    memoryKeys: string[]
    sessionSize?: number
    localSize?: number
  } {
    const stats = {
      memorySize: this.memoryCache.size,
      memoryKeys: Array.from(this.memoryCache.keys()),
      sessionSize: undefined as number | undefined,
      localSize: undefined as number | undefined
    }

    if (process.client) {
      try {
        stats.sessionSize = sessionStorage.length
        stats.localSize = localStorage.length
      } catch (error) {
        // 忽略存储访问错误
      }
    }

    return stats
  }

  /**
   * 清理过期的内存缓存
   */
  private cleanupMemoryCache(): void {
    const now = Date.now()
    const toDelete: string[] = []

    this.memoryCache.forEach((item, key) => {
      if (now - item.timestamp > item.ttl) {
        toDelete.push(key)
      }
    })

    // 如果过期项目不够，删除最旧的项目
    if (toDelete.length < this.maxMemoryItems * 0.1) {
      const entries = Array.from(this.memoryCache.entries())
      entries.sort((a, b) => a[1].timestamp - b[1].timestamp)
      const oldestKeys = entries.slice(0, Math.floor(this.maxMemoryItems * 0.2)).map(([key]) => key)
      toDelete.push(...oldestKeys)
    }

    toDelete.forEach(key => this.memoryCache.delete(key))
  }

  /**
   * 定期清理过期缓存
   */
  startPeriodicCleanup(interval = 60000): () => void {
    const timer = setInterval(() => {
      this.cleanupMemoryCache()
    }, interval)

    return () => clearInterval(timer)
  }
}

// 创建全局缓存管理器实例
export const cacheManager = new CacheManager()

// 首页专用缓存键
export const CACHE_KEYS = {
  HOMEPAGE_DATA: 'homepage-data',
  HOT_TOOLS: 'hot-tools',
  LATEST_TOOLS: 'latest-tools',
  CATEGORIES: 'categories',
  WEEKLY_NEWS: 'weekly-news',
  PROCESSED_TOOLS: 'processed-tools'
} as const

// 缓存配置
export const CACHE_CONFIG = {
  SHORT: { ttl: 2 * 60 * 1000, storage: 'memory' as const }, // 2分钟，内存
  MEDIUM: { ttl: 5 * 60 * 1000, storage: 'session' as const }, // 5分钟，会话
  LONG: { ttl: 30 * 60 * 1000, storage: 'local' as const }, // 30分钟，本地
} as const