export type ToolCategory =
  | 'writing'
  | 'image'
  | 'coding'
  | 'learning'
  | 'audio'
  | 'video'
  | 'other'
  | 'productivity'
  | 'analytics'
  | 'design'
  | 'development'
  | 'automation'
  | 'testing'
  | 'operations'
  | 'security'
  | 'research'
  | 'marketing'
  | 'chat'
  | 'office';

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  subcategory?: string;
  tags: string[];
  url?: string;
  icon?: string;
  rating?: number;
  isNew?: boolean;
  isHot?: boolean;
  isRecommended?: boolean;
  score: number;
  logoUrl?: string;
  websiteUrl: string;
  company?: string;
  categoryName?: string;
  subcategoryNames?: string[];
  screenshot_url?: string;
  screenshots?: string[];
  like_count?: number;
  review_count?: number;
  view_count?: number;
  price?: number;
  currency?: string;
  release_date?: string;
  update_date?: string;
  version?: string;
  content_rating?: string;
  privacy_policy_url?: string;
  video_url?: string;
  size?: number;
  in_app_purchases?: boolean;
  ad_supported?: boolean;
  downloads?: number;
  developer_email?: string;
  is_trending?: boolean;
  is_pending?: boolean;
  htmlContent?: string;
  content?: string;
  pricing?: string;
  created_at?: string;
  rolelist?: string;
  app_store_url?: string;
  github_url?: string;
  stackoverflow_url?: string;
  ranknum?: number;
  subcategories?: {
    category: string;
    subcategory: string;
    displayName?: string;
  }[];
  subcategory_names:string;
  rolenames:string;
}

export interface Category {
  id: number;
  name: string;
  code: string;
  level: number;
  parent_id: number | null;
  sort_order: number;
  icon_class?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CategoryStats {
  id: ToolCategory;
  name: string;
  count: number;
}

export interface SubCategory {
  id: string;
  name: string;
  parentId: string;
}

export interface ToolFilters {
  category?: ToolCategory;
  subcategory?: string;
  search?: string;
  tags?: string[];
  isNew?: boolean;
  isHot?: boolean;
  minRating?: number;
  maxRating?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface ToolRole {
  id: string;
  name: string;
  code: string;
  description?: string;
  icon?: string;
  color?: string;
}