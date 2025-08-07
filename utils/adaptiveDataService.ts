/**
 * 自适应数据服务层 - 简化版
 * 客户端只使用静态文件，服务端根据环境选择数据源
 */

import { envConfig } from '~/config/environment'

export interface AdaptiveDataResponse<T = any> {
  success: boolean
  data: T
  source: 'static' | 'api'
  timestamp: string
}

export class AdaptiveDataService {
  private static instance: AdaptiveDataService
  
  constructor() {
    if (process.client) {
      console.log(`🔄 客户端数据服务初始化 - 使用静态文件`)
    }
  }
  
  static getInstance(): AdaptiveDataService {
    if (!AdaptiveDataService.instance) {
      AdaptiveDataService.instance = new AdaptiveDataService()
    }
    return AdaptiveDataService.instance
  }
  
  /**
   * 获取工具数据
   */
  async getTools(options?: {
    limit?: number
    trending?: boolean
    category?: string
  }): Promise<AdaptiveDataResponse> {
    return this.fetchStaticData('/hot-tools.json')
  }
  
  /**
   * 获取资讯数据
   */
  async getNews(options?: {
    limit?: number
    featured?: boolean
    page?: number
  }): Promise<AdaptiveDataResponse> {
    const { featured = false } = options || {}
    const fileName = featured ? '/featured-news.json' : '/latest-news.json'
    return this.fetchStaticData(fileName)
  }
  
  /**
   * 获取排行榜数据
   */
  async getRanking(role: string = 'overall'): Promise<AdaptiveDataResponse> {
    return this.fetchStaticData(`/ranking/${role}.json`)
  }
  
  /**
   * 获取工具详情
   */
  async getToolDetail(id: string): Promise<AdaptiveDataResponse> {
    return this.fetchStaticData(`/tools/${id}.json`)
  }
  
  /**
   * 获取资讯详情
   */
  async getNewsDetail(id: string): Promise<AdaptiveDataResponse> {
    return this.fetchStaticData(`/news/${id}.json`)
  }
  
  /**
   * 获取分类数据
   */
  async getCategories(): Promise<AdaptiveDataResponse> {
    return this.fetchStaticData('/categories.json')
  }
  
  /**
   * 获取角色数据
   */
  async getRoles(): Promise<AdaptiveDataResponse> {
    return this.fetchStaticData('/roles.json')
  }
  
  /**
   * 获取首页数据
   */
  async getHomepageData(): Promise<AdaptiveDataResponse> {
    return this.fetchStaticData('/homepage.json')
  }
  
  /**
   * 获取广告数据
   */
  async getAdvertisements(): Promise<AdaptiveDataResponse> {
    return this.fetchStaticData('/advertisements.json')
  }
  
  /**
   * 统一的静态数据获取方法
   */
  private async fetchStaticData(path: string): Promise<AdaptiveDataResponse> {
    try {
      const url = `${envConfig.staticData.basePath}${path}`
      const data = await $fetch(url)
      
      return {
        success: true,
        data: data.data || data,
        source: 'static',
        timestamp: new Date().toISOString()
      }
    } catch (error) {
      console.error(`Failed to fetch static data: ${path}`, error)
      return {
        success: false,
        data: null,
        source: 'static',
        timestamp: new Date().toISOString()
      }
    }
  }
  
  /**
   * 获取上传文件URL
   */
  getUploadUrl(fileName: string): string {
    return `${envConfig.uploads.baseUrl}/${fileName}`
  }
  
  /**
   * 检查数据源健康状态
   */
  async healthCheck(): Promise<{
    environment: string
    dataSource: string
    status: 'healthy' | 'degraded' | 'unhealthy'
    details: any
  }> {
    try {
      const result = await this.getCategories()
      
      return {
        environment: envConfig.name,
        dataSource: envConfig.staticData.source,
        status: result.success ? 'healthy' : 'degraded',
        details: {
          timestamp: new Date().toISOString(),
          basePath: envConfig.staticData.basePath
        }
      }
    } catch (error) {
      return {
        environment: envConfig.name,
        dataSource: envConfig.staticData.source,
        status: 'unhealthy',
        details: {
          error: error.message,
          timestamp: new Date().toISOString()
        }
      }
    }
  }
}

// 导出单例实例
export const adaptiveDataService = AdaptiveDataService.getInstance()

// Composable 封装
export const useAdaptiveData = () => {
  return {
    service: adaptiveDataService,
    getTools: adaptiveDataService.getTools.bind(adaptiveDataService),
    getNews: adaptiveDataService.getNews.bind(adaptiveDataService),
    getRanking: adaptiveDataService.getRanking.bind(adaptiveDataService),
    getToolDetail: adaptiveDataService.getToolDetail.bind(adaptiveDataService),
    getNewsDetail: adaptiveDataService.getNewsDetail.bind(adaptiveDataService),
    getCategories: adaptiveDataService.getCategories.bind(adaptiveDataService),
    getRoles: adaptiveDataService.getRoles.bind(adaptiveDataService),
    getHomepageData: adaptiveDataService.getHomepageData.bind(adaptiveDataService),
    getAdvertisements: adaptiveDataService.getAdvertisements.bind(adaptiveDataService),
    getUploadUrl: adaptiveDataService.getUploadUrl.bind(adaptiveDataService),
    healthCheck: adaptiveDataService.healthCheck.bind(adaptiveDataService)
  }
}