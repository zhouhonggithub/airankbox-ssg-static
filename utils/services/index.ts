// 导出所有服务
export { ToolsService } from './toolsService';
export { NewsService } from './newsService';

// 统一的服务接口
export class ApiService {
  // 获取站点统计
  static async getSiteStats() {
    const { $api } = await import('~/utils/api');
    return await $api.get('/stats');
  }

  // 获取搜索建议
  static async getSearchSuggestions(query: string, type: 'tools' | 'news' | 'all' = 'all') {
    const { $api } = await import('~/utils/api');
    return await $api.get(`/search/suggestions?q=${encodeURIComponent(query)}&type=${type}`);
  }

  // 获取站点地图数据
  static async getSitemapData() {
    const { $api } = await import('~/utils/api');
    return await $api.get('/sitemap');
  }

  // 获取热门搜索关键词
  static async getPopularKeywords(limit: number = 10) {
    const { $api } = await import('~/utils/api');
    return await $api.get(`/search/popular?limit=${limit}`);
  }

  // 记录搜索行为
  static async recordSearch(query: string, type: 'tools' | 'news' = 'tools', results: number = 0) {
    const { $api } = await import('~/utils/api');
    return await $api.post('/search/record', {
      query,
      type,
      results,
      timestamp: new Date().toISOString()
    });
  }

  // 获取广告
  static async getAds(position: string) {
    const { $api } = await import('~/utils/api');
    return await $api.get(`/ads?position=${position}&status=active`);
  }

  // 记录广告浏览
  static async recordAdView(adId: string) {
    const { $api } = await import('~/utils/api');
    return await $api.post(`/ads/${adId}/view`);
  }

  // 记录广告点击
  static async recordAdClick(adId: string) {
    const { $api } = await import('~/utils/api');
    return await $api.post(`/ads/${adId}/click`);
  }

  // 获取页面分析数据
  static async getPageAnalytics(path: string, startDate?: string, endDate?: string) {
    const { $api } = await import('~/utils/api');
    const params = new URLSearchParams();
    params.append('path', path);
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);
    
    return await $api.get(`/analytics/pages?${params.toString()}`);
  }

  // 记录页面浏览
  static async recordPageView(data: {
    path: string;
    title?: string;
    referrer?: string;
    userAgent?: string;
    sessionId?: string;
  }) {
    const { $api } = await import('~/utils/api');
    return await $api.post('/analytics/page-view', data);
  }

  // 获取用户反馈
  static async submitFeedback(feedback: {
    type: 'bug' | 'suggestion' | 'feature' | 'other';
    title: string;
    content: string;
    email?: string;
    url?: string;
  }) {
    const { $api } = await import('~/utils/api');
    return await $api.post('/feedback', feedback);
  }

  // 订阅邮件列表
  static async subscribe(email: string, preferences?: string[]) {
    const { $api } = await import('~/utils/api');
    return await $api.post('/subscribe', { email, preferences });
  }

  // 获取配置信息
  static async getConfig(keys?: string[]) {
    const { $api } = await import('~/utils/api');
    const params = keys ? `?keys=${keys.join(',')}` : '';
    return await $api.get(`/config${params}`);
  }

  // 健康检查
  static async healthCheck() {
    const { $api } = await import('~/utils/api');
    return await $api.get('/health');
  }
}

// 导出常用方法的简化版本
export const api = {
  // 工具相关
  async getTools(params: any) {
    const { ToolsService } = await import('./toolsService');
    return await ToolsService.getTools(params);
  },
  async getTool(id: string) {
    const { ToolsService } = await import('./toolsService');
    return await ToolsService.getToolById(id);
  },
  async getLatestTools(limit?: number) {
    const { ToolsService } = await import('./toolsService');
    return await ToolsService.getLatestTools(limit);
  },
  async getTrendingTools(limit?: number) {
    const { ToolsService } = await import('./toolsService');
    return await ToolsService.getTrendingTools(limit);
  },
  async getRankingTools(params: any) {
    const { ToolsService } = await import('./toolsService');
    return await ToolsService.getRankingTools(params);
  },
  
  // 新闻相关
  async getNews(params: any) {
    const { NewsService } = await import('./newsService');
    return await NewsService.getNews(params);
  },
  async getNewsItem(id: string | number) {
    const { NewsService } = await import('./newsService');
    return await NewsService.getNewsById(id);
  },
  async getLatestNews(limit?: number) {
    const { NewsService } = await import('./newsService');
    return await NewsService.getLatestNews(limit);
  },
  async getFeaturedNews(limit?: number) {
    const { NewsService } = await import('./newsService');
    return await NewsService.getFeaturedNews(limit);
  },
  
  // 通用
  async getStats() {
    return await ApiService.getSiteStats();
  },
  async getSearchSuggestions(query: string, type?: 'tools' | 'news' | 'all') {
    return await ApiService.getSearchSuggestions(query, type);
  },
  async recordPageView(data: any) {
    return await ApiService.recordPageView(data);
  },
  async getAds(position: string) {
    return await ApiService.getAds(position);
  },
};