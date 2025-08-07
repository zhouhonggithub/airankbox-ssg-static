import { $api } from '~/utils/api';
import type { Tool, ToolFilters, PaginatedResponse, Category, ToolRole } from '~/types';

export class ToolsService {
  // 获取工具列表
  static async getTools(params: {
    page?: number;
    limit?: number;
    category?: string;
    subcategory?: string;
    search?: string;
    featured?: boolean;
    trending?: boolean;
  } = {}) {
    const queryParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, String(value));
      }
    });

    const url = `/tools${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return await $api.get<PaginatedResponse<Tool>>(url);
  }

  // 获取所有工具（用于静态生成）
  static async getAllTools() {
    return await $api.get<Tool[]>('/all-tools');
  }

  // 获取工具详情
  static async getToolById(id: string) {
    return await $api.get<Tool>(`/tools/${id}`);
  }

  // 获取最新工具
  static async getLatestTools(limit: number = 12) {
    return await $api.get<Tool[]>(`/latest-tools?limit=${limit}`);
  }

  // 获取热门工具
  static async getTrendingTools(limit: number = 12) {
    return await $api.get<Tool[]>(`/trending-tools?limit=${limit}`);
  }

  // 获取推荐工具
  static async getRecommendedTools(limit: number = 12) {
    return await $api.get<Tool[]>(`/recommended-tools?limit=${limit}`);
  }

  // 获取排行榜工具
  static async getRankingTools(params: {
    category?: string;
    role?: string;
    period?: string;
    page?: number;
    limit?: number;
  } = {}) {
    const queryParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, String(value));
      }
    });

    const url = `/ranking-tools${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return await $api.get<PaginatedResponse<Tool>>(url);
  }

  // 获取总体排行
  static async getOverallRanking(limit: number = 20) {
    return await $api.get<Tool[]>(`/overall-ranking?limit=${limit}`);
  }

  // 获取语言模型排行
  static async getLanguageModelRanking(limit: number = 20) {
    return await $api.get<Tool[]>(`/language-model-ranking?limit=${limit}`);
  }

  // 获取相似工具
  static async getSimilarTools(toolId: string, limit: number = 6) {
    return await $api.get<Tool[]>(`/tools/${toolId}/similar?limit=${limit}`);
  }

  // 获取分类列表
  static async getCategories() {
    return await $api.get<Category[]>('/categories');
  }

  // 获取工具分类统计
  static async getToolsCategories() {
    return await $api.get<Category[]>('/tools-categories');
  }

  // 获取AI工具角色
  static async getAIToolRoles() {
    return await $api.get<ToolRole[]>('/ai-tool-roles');
  }

  // 按分类获取工具
  static async getToolsByCategory(categoryCode: string, params: {
    page?: number;
    limit?: number;
    subcategory?: string;
  } = {}) {
    const queryParams = new URLSearchParams();
    queryParams.append('category', categoryCode);
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, String(value));
      }
    });

    return await $api.get<PaginatedResponse<Tool>>(`/tools?${queryParams.toString()}`);
  }

  // 搜索工具
  static async searchTools(query: string, params: {
    page?: number;
    limit?: number;
    category?: string;
    filters?: ToolFilters;
  } = {}) {
    const queryParams = new URLSearchParams();
    queryParams.append('search', query);
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '' && key !== 'filters') {
        queryParams.append(key, String(value));
      }
    });

    // 处理过滤器
    if (params.filters) {
      Object.entries(params.filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          if (Array.isArray(value)) {
            value.forEach(v => queryParams.append(key, String(v)));
          } else {
            queryParams.append(key, String(value));
          }
        }
      });
    }

    return await $api.get<PaginatedResponse<Tool>>(`/tools?${queryParams.toString()}`);
  }

  // 记录工具浏览
  static async recordToolView(toolId: string) {
    return await $api.post(`/tools/${toolId}/view`);
  }

  // 提交新工具
  static async submitTool(toolData: Partial<Tool>) {
    return await $api.post<Tool>('/submit-tool', toolData);
  }

  // 获取工具统计信息
  static async getToolStats() {
    return await $api.get('/tools/stats');
  }
}