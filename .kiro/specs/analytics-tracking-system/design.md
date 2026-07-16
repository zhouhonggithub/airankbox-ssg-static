# 分析跟踪系统设计文档

## 概述

分析跟踪系统是一个轻量级、高性能的前端数据收集系统，用于跟踪用户在 AIRankBox 网站上的各种行为。系统采用模块化设计，支持多种跟踪场景，并确保在不影响用户体验的前提下收集有价值的分析数据。

## 架构

### 系统架构图

```mermaid
graph TB
    A[用户交互] --> B[事件监听器]
    B --> C[跟踪管理器]
    C --> D[数据处理器]
    D --> E[队列管理器]
    E --> F[网络发送器]
    F --> G[生产API服务器]
    
    C --> H[会话管理器]
    C --> I[环境检测器]
    I --> J[开发环境日志]
    
    H --> K[本地存储]
    E --> L[重试机制]
    F --> M[错误处理]
```

### 核心组件

1. **跟踪管理器 (TrackingManager)**：统一的跟踪入口，负责协调各个跟踪模块
2. **事件收集器 (EventCollector)**：收集各种用户交互事件
3. **会话管理器 (SessionManager)**：管理用户会话和标识
4. **数据发送器 (DataSender)**：负责数据的网络传输
5. **环境适配器 (EnvironmentAdapter)**：根据环境调整行为

## 组件和接口

### 1. 跟踪管理器 (TrackingManager)

```typescript
interface TrackingManager {
  // 初始化跟踪系统
  initialize(config: TrackingConfig): void
  
  // 广告跟踪
  trackAdView(adId: string, position: string): void
  trackAdClick(adId: string, adName: string, position: string, targetUrl: string): void
  
  // 工具跟踪
  trackToolView(toolId: string, toolName: string): void
  trackToolAction(toolId: string, actionType: string): void
  
  // 页面跟踪
  trackPageView(pageType: string, pagePath: string, pageTitle: string): string
  updatePageViewTime(viewId: string, duration: number): void
  
  // 资讯跟踪
  trackNewsView(newsId: string): void
  trackNewsLike(newsId: string): void
  
  // UTM跟踪
  trackUTM(utmParams: UTMParams): void
  trackUTMPageView(pageUrl: string, duration: number): void
}
```

### 2. 配置接口

```typescript
interface TrackingConfig {
  apiBaseUrl: string
  environment: 'development' | 'production' | 'test'
  enableDebug: boolean
  retryAttempts: number
  retryDelay: number
  batchSize: number
  flushInterval: number
}

interface UTMParams {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
}
```

### 3. 会话管理器

```typescript
interface SessionManager {
  getSessionId(): string
  getUserId(): string | null
  setUserId(userId: string): void
  isNewSession(): boolean
  updateLastActivity(): void
}
```

### 4. 数据发送器

```typescript
interface DataSender {
  send(endpoint: string, data: any): Promise<void>
  sendBatch(requests: TrackingRequest[]): Promise<void>
  retry(request: TrackingRequest): Promise<void>
}

interface TrackingRequest {
  endpoint: string
  method: 'POST' | 'PUT'
  data: any
  timestamp: number
  retryCount: number
}
```

## 数据模型

### 1. 广告跟踪数据

```typescript
interface AdViewData {
  adId: string
  position: string
  timestamp: string
}

interface AdClickData {
  adId: string
  adName: string
  position: string
  targetUrl: string
  timestamp: string
}
```

### 2. 工具跟踪数据

```typescript
interface ToolViewData {
  user_id: string
  tool_id: string
  tool_name: string
  action_type: string
  session_id: string
  view_time: number
  referrer: string
  user_agent: string
  ip_address: string
}
```

### 3. 页面跟踪数据

```typescript
interface PageViewData {
  user_id: string
  page_type: string
  page_path: string
  page_title: string
  session_id: string
  view_time: number
  referrer: string
  user_agent: string
  ip_address: string
}
```

### 4. UTM跟踪数据

```typescript
interface UTMTrackData {
  utm_source: string
  utm_medium: string
  utm_campaign: string
  utm_term: string
  utm_content: string
  page_url: string
  referrer: string
  user_agent: string
  timestamp: number
}
```

## 错误处理

### 错误类型

1. **网络错误**：API服务器不可达或响应超时
2. **数据错误**：发送的数据格式不正确
3. **权限错误**：API认证失败
4. **配置错误**：环境配置不正确

### 错误处理策略

1. **重试机制**：网络错误时自动重试，最多3次
2. **降级处理**：服务不可用时优雅降级，不影响用户体验
3. **本地缓存**：失败的请求缓存到本地，稍后重试
4. **错误日志**：记录错误信息用于调试和监控

## 测试策略

### 单元测试

1. **跟踪管理器测试**：验证各种跟踪方法的正确性
2. **会话管理器测试**：验证会话ID生成和管理逻辑
3. **数据发送器测试**：验证网络请求和重试机制
4. **环境适配器测试**：验证不同环境下的行为

### 集成测试

1. **端到端跟踪测试**：验证完整的跟踪流程
2. **多页面跟踪测试**：验证跨页面的会话管理
3. **错误场景测试**：验证各种错误情况的处理
4. **性能测试**：验证跟踪系统对页面性能的影响

### 手动测试

1. **广告跟踪测试**：手动点击广告验证跟踪数据
2. **工具访问测试**：访问不同工具验证数据收集
3. **UTM参数测试**：使用不同UTM参数验证跟踪
4. **跨浏览器测试**：验证在不同浏览器中的兼容性

## 实现细节

### 环境配置

```typescript
const config = {
  development: {
    apiBaseUrl: '',
    enableDebug: true,
    enableTracking: false
  },
  production: {
    apiBaseUrl: 'https://admin.airankbox.com',
    enableDebug: false,
    enableTracking: true
  }
}
```

### 数据收集时机

1. **页面加载时**：收集页面浏览数据和UTM参数
2. **用户交互时**：收集点击、滚动等交互数据
3. **页面卸载时**：更新停留时间和发送缓存数据
4. **定时批量**：定期批量发送累积的跟踪数据

### 性能优化

1. **异步处理**：所有跟踪操作异步执行，不阻塞UI
2. **批量发送**：将多个跟踪请求合并批量发送
3. **延迟加载**：跟踪脚本延迟加载，优先保证页面渲染
4. **内存管理**：及时清理过期的跟踪数据

### 隐私保护

1. **数据最小化**：只收集必要的分析数据
2. **匿名化处理**：对敏感信息进行匿名化
3. **用户控制**：提供跟踪开关，尊重用户选择
4. **合规性**：遵循GDPR和国内相关法规

## 部署和监控

### 部署策略

1. **渐进式部署**：先在部分页面启用，逐步扩展
2. **A/B测试**：对比启用前后的性能指标
3. **回滚机制**：出现问题时快速回滚到之前版本

### 监控指标

1. **数据收集率**：成功收集的事件比例
2. **发送成功率**：API请求的成功率
3. **性能影响**：页面加载时间的变化
4. **错误率**：跟踪系统的错误频率