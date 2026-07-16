/**
 * Analytics Service for SSG Site
 * 异步请求到 admin.airankbox.com API
 */

const ANALYTICS_BASE_URL = 'https://admin.airankbox.com'

interface AnalyticsConfig {
  userId?: string
  sessionId?: string
}

class AnalyticsService {
  private config: AnalyticsConfig = {}

  constructor() {
    this.initializeSession()
  }

  private initializeSession() {
    // 生成或获取session ID
    if (typeof window !== 'undefined') {
      let sessionId = sessionStorage.getItem('analytics_session_id')
      if (!sessionId) {
        sessionId = this.generateSessionId()
        sessionStorage.setItem('analytics_session_id', sessionId)
      }
      this.config.sessionId = sessionId

      // 获取用户ID（如果有）
      const userId = localStorage.getItem('user_id')
      if (userId) {
        this.config.userId = userId
      }
    }
  }

  private generateSessionId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  private getUserAgent(): string {
    return typeof window !== 'undefined' ? window.navigator.userAgent : ''
  }

  private getReferrer(): string {
    return typeof window !== 'undefined' ? document.referrer : ''
  }

  private getClientIP(): string {
    // SSG站点无法直接获取IP，由服务端处理
    return ''
  }

  private async makeRequest(endpoint: string, data: any): Promise<void> {
    try {
      await fetch(`${ANALYTICS_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        mode: 'cors'
      })
    } catch (error) {
      console.warn('Analytics request failed:', error)
    }
  }

  // 1. 广告点击记录
  async trackAdClick(adId: string, adName: string, position: string, targetUrl: string): Promise<void> {
    await this.makeRequest('/api/ads/click', {
      adId,
      adName,
      position,
      targetUrl,
      timestamp: new Date().toISOString()
    })
  }

  // 2. 工具访问记录
  async trackToolView(toolId: string, toolName: string, actionType: string = 'view', viewTime: number = 0): Promise<void> {
    await this.makeRequest('/api/analytics/tool-view', {
      user_id: this.config.userId || 'anonymous',
      tool_id: toolId,
      tool_name: toolName,
      action_type: actionType,
      session_id: this.config.sessionId,
      view_time: viewTime,
      referrer: this.getReferrer(),
      user_agent: this.getUserAgent(),
      ip_address: this.getClientIP()
    })
  }

  // 3. 页面访问记录
  async trackPageView(pageType: string, pagePath: string, pageTitle: string, viewTime: number = 0): Promise<string | null> {
    try {
      const response = await fetch(`${ANALYTICS_BASE_URL}/api/analytics/page-view`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: this.config.userId || 'anonymous',
          page_type: pageType,
          page_path: pagePath,
          page_title: pageTitle,
          session_id: this.config.sessionId,
          view_time: viewTime,
          referrer: this.getReferrer(),
          user_agent: this.getUserAgent(),
          ip_address: this.getClientIP()
        }),
        mode: 'cors'
      })

      if (response.ok) {
        const result = await response.json()
        return result.id || null
      }
    } catch (error) {
      console.warn('Page view tracking failed:', error)
    }
    return null
  }

  // 4. 更新页面停留时间
  async updatePageViewTime(viewId: string, viewTime: number): Promise<void> {
    try {
      await fetch(`${ANALYTICS_BASE_URL}/api/analytics/page-view/${viewId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          view_time: viewTime
        }),
        mode: 'cors'
      })
    } catch (error) {
      console.warn('Page view time update failed:', error)
    }
  }

  // 5. 资讯访问记录
  async trackNewsView(newsId: string): Promise<void> {
    await this.makeRequest(`/api/news/${newsId}/view`, {})
  }

  // 6. 资讯点赞记录
  async trackNewsLike(newsId: string): Promise<void> {
    await this.makeRequest(`/api/news/${newsId}/like`, {})
  }

  // 7. UTM参数跟踪
  async trackUTM(utmParams: {
    utm_source?: string
    utm_medium?: string
    utm_campaign?: string
    utm_term?: string
    utm_content?: string
  }, pageUrl: string): Promise<void> {
    await this.makeRequest('/api/utm/track', {
      ...utmParams,
      page_url: pageUrl,
      referrer: this.getReferrer(),
      user_agent: this.getUserAgent(),
      timestamp: Date.now()
    })
  }

  // 8. UTM页面停留时间
  async trackUTMPageView(pageUrl: string, duration: number): Promise<void> {
    await this.makeRequest('/api/utm/pageview', {
      page_url: pageUrl,
      duration,
      timestamp: Date.now()
    })
  }

  // 9. 广告展示记录
  async trackAdView(adId: string, position: string): Promise<void> {
    await this.makeRequest('/api/ads/view', {
      adId,
      position,
      timestamp: new Date().toISOString()
    })
  }

  // 页面停留时间跟踪器
  createPageTracker(pageType: string, pagePath: string, pageTitle: string) {
    let viewId: string | null = null
    let startTime = Date.now()
    let lastUpdateTime = startTime

    // 记录页面访问
    this.trackPageView(pageType, pagePath, pageTitle).then(id => {
      viewId = id
    })

    // 定期更新停留时间
    const updateInterval = setInterval(() => {
      if (viewId) {
        const currentTime = Date.now()
        const totalTime = Math.floor((currentTime - startTime) / 1000)
        this.updatePageViewTime(viewId, totalTime)
        lastUpdateTime = currentTime
      }
    }, 30000) // 每30秒更新一次

    // 页面离开时的最终更新
    const handleBeforeUnload = () => {
      if (viewId) {
        const totalTime = Math.floor((Date.now() - startTime) / 1000)
        this.updatePageViewTime(viewId, totalTime)
      }
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', handleBeforeUnload)
    }

    return {
      stop: () => {
        clearInterval(updateInterval)
        if (typeof window !== 'undefined') {
          window.removeEventListener('beforeunload', handleBeforeUnload)
        }
        handleBeforeUnload()
      }
    }
  }

  // UTM参数解析
  parseUTMParams(): any {
    if (typeof window === 'undefined') return {}
    
    const urlParams = new URLSearchParams(window.location.search)
    return {
      utm_source: urlParams.get('utm_source'),
      utm_medium: urlParams.get('utm_medium'),
      utm_campaign: urlParams.get('utm_campaign'),
      utm_term: urlParams.get('utm_term'),
      utm_content: urlParams.get('utm_content')
    }
  }

  // 自动跟踪UTM参数
  autoTrackUTM(): void {
    if (typeof window === 'undefined') return

    const utmParams = this.parseUTMParams()
    const hasUTMParams = Object.values(utmParams).some(value => value !== null)
    
    if (hasUTMParams) {
      this.trackUTM(utmParams, window.location.href)

      // 跟踪UTM页面停留时间
      let startTime = Date.now()
      const handleBeforeUnload = () => {
        const duration = Math.floor((Date.now() - startTime) / 1000)
        this.trackUTMPageView(window.location.href, duration)
      }

      window.addEventListener('beforeunload', handleBeforeUnload)
    }
  }
}

// 创建全局实例
export const analytics = new AnalyticsService()

// 页面级别的简化接口
export const useAnalytics = () => {
  return {
    trackPageView: (pageType: string, pagePath: string, pageTitle: string) => 
      analytics.createPageTracker(pageType, pagePath, pageTitle),
    trackToolView: (toolId: string, toolName: string, actionType?: string) =>
      analytics.trackToolView(toolId, toolName, actionType),
    trackNewsView: (newsId: string) => analytics.trackNewsView(newsId),
    trackNewsLike: (newsId: string) => analytics.trackNewsLike(newsId),
    trackAdClick: (adId: string, adName: string, position: string, targetUrl: string) =>
      analytics.trackAdClick(adId, adName, position, targetUrl),
    trackAdView: (adId: string, position: string) => 
      analytics.trackAdView(adId, position),
    autoTrackUTM: () => analytics.autoTrackUTM()
  }
}

export default analytics