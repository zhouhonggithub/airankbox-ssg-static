// 通用类型定义
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface SearchParams {
  q?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface ImageUpload {
  file: File;
  preview?: string;
  uploaded?: boolean;
  url?: string;
}

// SEO相关类型
export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  siteName?: string;
}

// 广告相关类型
export interface Advertisement {
  id: string;
  name: string;
  description?: string;
  type: 'banner' | 'sidebar' | 'inline' | 'popup';
  position: string;
  image_url?: string;
  mobile_image_url?: string;
  title: string;
  subtitle?: string;
  button_text?: string;
  target_url: string;
  target_roles?: string;
  width?: number;
  height?: number;
  mobile_width?: number;
  mobile_height?: number;
  background_color?: string;
  start_date?: string;
  end_date?: string;
  status: 'active' | 'inactive' | 'scheduled' | 'expired';
  priority: number;
  view_count: number;
  click_count: number;
  created_at: string;
  updated_at: string;
}

// 统计分析类型
export interface AnalyticsData {
  pageViews: number;
  uniqueVisitors: number;
  averageSessionDuration: number;
  bounceRate: number;
  topPages: Array<{
    path: string;
    views: number;
    title?: string;
  }>;
  topReferrers: Array<{
    source: string;
    visits: number;
  }>;
  deviceStats: {
    desktop: number;
    mobile: number;
    tablet: number;
  };
  browserStats: Array<{
    browser: string;
    percentage: number;
  }>;
}

// 用户交互类型
export interface UserInteraction {
  type: 'view' | 'like' | 'share' | 'click';
  entityType: 'tool' | 'news' | 'ad';
  entityId: string;
  userId?: string;
  sessionId: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

// 错误类型
export interface AppError {
  code: string;
  message: string;
  details?: any;
  statusCode?: number;
}

// 加载状态类型
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// 主题类型
export type Theme = 'light' | 'dark' | 'auto';

// 语言类型
export type Locale = 'zh-CN' | 'en-US';

// 设备类型
export type DeviceType = 'desktop' | 'tablet' | 'mobile';

// 排序选项
export interface SortOption {
  field: string;
  label: string;
  order: 'asc' | 'desc';
}

// 筛选器类型
export interface Filter {
  key: string;
  label: string;
  type: 'select' | 'checkbox' | 'radio' | 'range' | 'search';
  options?: Array<{
    value: string;
    label: string;
    count?: number;
  }>;
  value?: any;
}

// 配置类型
export interface AppConfig {
  siteName: string;
  siteUrl: string;
  apiBaseUrl: string;
  enableAnalytics: boolean;
  enableAds: boolean;
  theme: Theme;
  locale: Locale;
  pageSize: number;
  cacheTimeout: number;
}

// 重新导出其他模块的类型
export * from './tools';
export * from './news';