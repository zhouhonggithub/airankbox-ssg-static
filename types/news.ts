// AI资讯相关类型定义
export interface AINews {
  id: number | string;
  title: string;
  description?: string;
  content?: string;
  content_type: 'original' | 'referenced';
  source_url?: string;
  source_name?: string;
  source_logo?: string;
  author?: string;
  cover_image?: string;
  images?: string[];
  tags?: string;
  category?: string;
  status: 'draft' | 'published' | 'archived';
  view_count: number;
  like_count: number;
  comment_count?: number;
  is_featured: number;
  pub_date?: string;
  published_at?: string;
  created_at: string;
  updated_at: string;
  guid?: string;
}

export interface NewsCategory {
  id: string;
  name: string;
  description?: string;
  slug: string;
  sort_order: number;
  is_active: number;
  created_at: string;
}

export interface NewsComment {
  id: string;
  news_id: string;
  parent_id?: string;
  author_name: string;
  author_email?: string;
  author_website?: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected' | 'spam';
  user_ip?: string;
  user_agent?: string;
  like_count: number;
  created_at: string;
  replies?: NewsComment[];
}

export interface NewsTag {
  id: string;
  name: string;
  slug: string;
  description?: string;
  usage_count: number;
  created_at: string;
}

// 资讯列表查询参数
export interface NewsListParams {
  page?: number;
  pageSize?: number;
  limit?: number;
  category?: string;
  keyword?: string;
  featured?: boolean;
  status?: 'draft' | 'published' | 'archived';
}

// 资讯统计数据
export interface NewsStats {
  totalNews: number;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  categoryStats: Array<{
    category: string;
    count: number;
  }>;
  dailyStats: Array<{
    date: string;
    count: number;
  }>;
}

// 分页响应类型
export interface PaginatedNewsResponse {
  data: AINews[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// 新闻详情页面元数据
export interface NewsMetadata {
  title: string;
  description: string;
  keywords: string[];
  image: string;
  url: string;
  publishedTime: string;
  modifiedTime: string;
  author: string;
}

// RSS源配置
export interface RSSSource {
  id: string;
  name: string;
  url: string;
  category: string;
  is_active: boolean;
  last_fetched?: string;
  created_at: string;
}