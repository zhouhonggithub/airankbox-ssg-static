/**
 * 广告服务
 * 根据位置ID获取和管理广告展示
 */

export interface Advertisement {
  id: string
  name: string
  description: string
  type: 'banner' | 'sidebar'
  position: string
  image_url: string
  title: string
  subtitle?: string
  button_text?: string
  target_url: string
  target_roles?: string
  start_date?: string
  end_date?: string
  status: 'active' | 'inactive'
  priority: number
  view_count: number
  click_count: number
  created_at: string
  updated_at: string
  width?: number
  height?: number
  mobile_image_url?: string
  mobile_width?: number
  mobile_height?: number
  background_color?: string
}

export class AdService {
  private static adsCache: Advertisement[] | null = null
  
  /**
   * 获取所有广告数据
   */
  static async getAllAds(): Promise<Advertisement[]> {
    if (this.adsCache) {
      return this.adsCache
    }
    
    try {
      const response = await $fetch('/api/data/advertisements.json')
      if (response && response.success && Array.isArray(response.data)) {
        this.adsCache = response.data
        return response.data
      }
    } catch (error) {
      console.warn('获取广告数据失败:', error)
    }
    
    return []
  }
  
  /**
   * 根据位置获取活动广告
   */
  static async getAdByPosition(position: string): Promise<Advertisement | null> {
    const allAds = await this.getAllAds()
    
    // 筛选符合条件的广告
    const activeAds = allAds.filter(ad => 
      ad.position === position && 
      ad.status === 'active' &&
      this.isAdTimeValid(ad)
    )
    
    if (activeAds.length === 0) {
      return null
    }
    
    // 按优先级排序，取第一个
    activeAds.sort((a, b) => (b.priority || 0) - (a.priority || 0))
    
    return activeAds[0]
  }
  
  /**
   * 检查广告时间有效性
   */
  private static isAdTimeValid(ad: Advertisement): boolean {
    const now = new Date()
    
    if (ad.start_date) {
      const startDate = new Date(ad.start_date)
      if (now < startDate) {
        return false
      }
    }
    
    if (ad.end_date) {
      const endDate = new Date(ad.end_date)
      if (now > endDate) {
        return false
      }
    }
    
    return true
  }
  
  /**
   * 根据位置获取多个广告
   */
  static async getAdsByPosition(position: string, limit = 5): Promise<Advertisement[]> {
    const allAds = await this.getAllAds()
    
    const activeAds = allAds.filter(ad => 
      ad.position === position && 
      ad.status === 'active' &&
      this.isAdTimeValid(ad)
    )
    
    // 按优先级排序
    activeAds.sort((a, b) => (b.priority || 0) - (a.priority || 0))
    
    return activeAds.slice(0, limit)
  }
  
  /**
   * 获取首页广告
   */
  static async getHomepageAds(): Promise<{
    left: Advertisement | null
    right: Advertisement | null
  }> {
    const [leftAd, rightAd] = await Promise.all([
      this.getAdByPosition('homepage_left'),
      this.getAdByPosition('homepage_right')
    ])
    
    return {
      left: leftAd,
      right: rightAd
    }
  }
  
  /**
   * 获取侧边栏广告
   */
  static async getSidebarAds(page: 'news_detail' | 'tool_detail' | 'news_list' | 'ranking'): Promise<{
    top: Advertisement | null
    bottom: Advertisement | null
  }> {
    const [topAd, bottomAd] = await Promise.all([
      this.getAdByPosition(`${page}_top`),
      this.getAdByPosition(`${page}_bottom`)
    ])
    
    return {
      top: topAd,
      bottom: bottomAd
    }
  }
  
  /**
   * 清除缓存
   */
  static clearCache(): void {
    this.adsCache = null
  }
}

/**
 * 广告位置常量
 */
export const AD_POSITIONS = {
  HOMEPAGE_LEFT: 'homepage_left',
  HOMEPAGE_RIGHT: 'homepage_right',
  NEWS_DETAIL_TOP: 'news_detail_top',
  NEWS_DETAIL_BOTTOM: 'news_detail_bottom',
  TOOL_DETAIL_TOP: 'tool_detail_top',
  TOOL_DETAIL_BOTTOM: 'tool_detail_bottom',
  NEWS_LIST_TOP: 'news_list_top',
  NEWS_LIST_BOTTOM: 'news_list_bottom',
  RANKING_LEFT_TOP: 'ranking_left_top',
  RANKING_LEFT_BOTTOM: 'ranking_left_bottom',
  NEWS_SEARCH_TOP: 'news_search_top',
  NEWS_SEARCH_BOTTOM: 'news_search_bottom',
} as const

export type AdPosition = typeof AD_POSITIONS[keyof typeof AD_POSITIONS]

/**
 * 便捷的广告获取函数
 */
export const useAd = (position: string) => {
  return useLazyAsyncData(`ad-${position}`, () => AdService.getAdByPosition(position))
}

export const useAds = (position: string, limit = 5) => {
  return useLazyAsyncData(`ads-${position}`, () => AdService.getAdsByPosition(position, limit))
}

export default AdService