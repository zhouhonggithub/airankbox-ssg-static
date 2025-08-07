import { $api } from '~/utils/api';
import type { AINews, NewsListParams, PaginatedNewsResponse, NewsStats } from '~/types';

export class NewsService {
  // 获取新闻列表
  static async getNews(params: NewsListParams = {}) {
    const queryParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && String(value) !== '') {
        queryParams.append(key, String(value));
      }
    });

    const url = `/news${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return await $api.get<PaginatedNewsResponse>(url);
  }

  // 获取所有新闻（用于静态生成）
  static async getAllNews() {
    return await $api.get<AINews[]>('/news?status=published&limit=1000');
  }

  // 获取新闻详情
  static async getNewsById(id: string | number) {
    return await $api.get<AINews>(`/news/${id}`);
  }

  // 获取最新新闻
  static async getLatestNews(limit: number = 10) {
    return await $api.get<AINews[]>(`/news/latest?limit=${limit}`);
  }

  // 获取推荐新闻
  static async getFeaturedNews(limit: number = 9) {
    return await $api.get<AINews[]>(`/news?featured=true&limit=${limit}`);
  }

  // 获取热门新闻
  static async getPopularNews(limit: number = 10) {
    return await $api.get<AINews[]>(`/news?sort=view_count&order=desc&limit=${limit}`);
  }

  // 按分类获取新闻
  static async getNewsByCategory(category: string, params: {
    page?: number;
    limit?: number;
  } = {}) {
    const queryParams = new URLSearchParams();
    queryParams.append('category', category);
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && String(value) !== '') {
        queryParams.append(key, String(value));
      }
    });

    return await $api.get<PaginatedNewsResponse>(`/news?${queryParams.toString()}`);
  }

  // 搜索新闻
  static async searchNews(query: string, params: {
    page?: number;
    limit?: number;
    category?: string;
  } = {}) {
    const queryParams = new URLSearchParams();
    queryParams.append('keyword', query);
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && String(value) !== '') {
        queryParams.append(key, String(value));
      }
    });

    return await $api.get<PaginatedNewsResponse>(`/news?${queryParams.toString()}`);
  }

  // 获取相关新闻
  static async getRelatedNews(newsId: string | number, limit: number = 5) {
    return await $api.get<AINews[]>(`/news/${newsId}/related?limit=${limit}`);
  }

  // 记录新闻浏览
  static async recordNewsView(newsId: string | number) {
    return await $api.post(`/news/${newsId}/view`);
  }

  // 新闻点赞
  static async likeNews(newsId: string | number) {
    return await $api.post(`/news/${newsId}/like`);
  }

  // 获取新闻统计
  static async getNewsStats() {
    return await $api.get<NewsStats>('/news/stats');
  }

  // 获取新闻分类
  static async getNewsCategories() {
    return await $api.get('/news/categories');
  }

  // 获取热门标签
  static async getPopularTags(limit: number = 20) {
    return await $api.get(`/news/tags?limit=${limit}`);
  }

  // 按标签获取新闻
  static async getNewsByTag(tag: string, params: {
    page?: number;
    limit?: number;
  } = {}) {
    const queryParams = new URLSearchParams();
    queryParams.append('tag', tag);
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && String(value) !== '') {
        queryParams.append(key, String(value));
      }
    });

    return await $api.get<PaginatedNewsResponse>(`/news?${queryParams.toString()}`);
  }

  // 获取新闻归档
  static async getNewsArchive(year?: number, month?: number) {
    const queryParams = new URLSearchParams();
    
    if (year) queryParams.append('year', String(year));
    if (month) queryParams.append('month', String(month));

    return await $api.get<PaginatedNewsResponse>(`/news/archive?${queryParams.toString()}`);
  }

  // 获取新闻时间线
  static async getNewsTimeline() {
    return await $api.get('/news/timeline');
  }

  // RSS订阅相关
  static async getRSSFeeds() {
    return await $api.get('/news/rss-feeds');
  }

  // 收集RSS新闻
  static async collectRSSNews() {
    return await $api.post('/news/collect');
  }
}