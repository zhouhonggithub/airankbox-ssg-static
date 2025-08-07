import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios';
import type { ApiResponse } from '~/types';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    const config = useRuntimeConfig();
    
    this.client = axios.create({
      baseURL: config.public.apiBase,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // 请求拦截器
    this.client.interceptors.request.use(
      (config) => {
        // 添加认证头或其他请求配置
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // 响应拦截器
    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error) => {
        if (error.response) {
          // 服务器返回错误状态码
          console.error('API Error:', error.response.status, error.response.data);
        } else if (error.request) {
          // 请求发送失败
          console.error('Network Error:', error.message);
        } else {
          // 其他错误
          console.error('Error:', error.message);
        }
        return Promise.reject(error);
      }
    );
  }

  // GET 请求
  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.get(url, config);
      return this.formatResponse(response);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // POST 请求
  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.post(url, data, config);
      return this.formatResponse(response);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // PUT 请求
  async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.put(url, data, config);
      return this.formatResponse(response);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // DELETE 请求
  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.delete(url, config);
      return this.formatResponse(response);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // 格式化响应
  private formatResponse<T>(response: AxiosResponse): ApiResponse<T> {
    return {
      success: true,
      data: response.data,
      message: 'Success'
    };
  }

  // 错误处理
  private handleError(error: any): ApiResponse {
    if (error.response) {
      return {
        success: false,
        data: null,
        message: error.response.data?.message || 'Server Error',
        error: error.response.data?.error || error.message
      };
    } else {
      return {
        success: false,
        data: null,
        message: 'Network Error',
        error: error.message
      };
    }
  }

  // 设置认证头
  setAuthToken(token: string) {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  // 清除认证头
  clearAuthToken() {
    delete this.client.defaults.headers.common['Authorization'];
  }
}

// 创建全局API实例
export const apiClient = new ApiClient();

// 导出常用方法
export const $api = {
  get: <T = any>(url: string, config?: AxiosRequestConfig) => apiClient.get<T>(url, config),
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => apiClient.post<T>(url, data, config),
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => apiClient.put<T>(url, data, config),
  delete: <T = any>(url: string, config?: AxiosRequestConfig) => apiClient.delete<T>(url, config),
};