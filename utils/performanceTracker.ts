/**
 * 性能跟踪工具
 */

export interface PerformanceMetrics {
  firstPaint?: number
  firstContentfulPaint?: number
  largestContentfulPaint?: number
  firstInputDelay?: number
  cumulativeLayoutShift?: number
  timeToInteractive?: number
  domContentLoaded?: number
  loadComplete?: number
}

export interface CustomMetrics {
  dataLoadTime?: number
  dataProcessTime?: number
  renderTime?: number
  cacheHitRate?: number
}

export class PerformanceTracker {
  private metrics: PerformanceMetrics = {}
  private customMetrics: CustomMetrics = {}
  private observers: PerformanceObserver[] = []
  private startTime = performance.now()

  constructor() {
    this.initializeObservers()
  }

  /**
   * 初始化性能观察器
   */
  private initializeObservers(): void {
    if (!process.client) return

    try {
      // 观察绘制时间
      const paintObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        entries.forEach((entry) => {
          if (entry.name === 'first-paint') {
            this.metrics.firstPaint = entry.startTime
          } else if (entry.name === 'first-contentful-paint') {
            this.metrics.firstContentfulPaint = entry.startTime
          }
        })
      })
      paintObserver.observe({ entryTypes: ['paint'] })
      this.observers.push(paintObserver)

      // 观察最大内容绘制
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const lastEntry = entries[entries.length - 1]
        this.metrics.largestContentfulPaint = lastEntry.startTime
      })
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] })
      this.observers.push(lcpObserver)

      // 观察首次输入延迟
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        entries.forEach((entry) => {
          this.metrics.firstInputDelay = entry.processingStart - entry.startTime
        })
      })
      fidObserver.observe({ entryTypes: ['first-input'] })
      this.observers.push(fidObserver)

      // 观察布局偏移
      const clsObserver = new PerformanceObserver((list) => {
        let clsValue = 0
        const entries = list.getEntries()
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value
          }
        })
        this.metrics.cumulativeLayoutShift = clsValue
      })
      clsObserver.observe({ entryTypes: ['layout-shift'] })
      this.observers.push(clsObserver)

      // 观察自定义测量
      const measureObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        entries.forEach((entry) => {
          if (entry.name.startsWith('data-load')) {
            this.customMetrics.dataLoadTime = entry.duration
          } else if (entry.name.startsWith('data-process')) {
            this.customMetrics.dataProcessTime = entry.duration
          } else if (entry.name.startsWith('render')) {
            this.customMetrics.renderTime = entry.duration
          }
        })
      })
      measureObserver.observe({ entryTypes: ['measure'] })
      this.observers.push(measureObserver)

    } catch (error) {
      console.warn('Performance observer initialization failed:', error)
    }
  }

  /**
   * 标记性能测量开始
   */
  mark(name: string): void {
    if (process.client && performance.mark) {
      performance.mark(`${name}-start`)
    }
  }

  /**
   * 标记性能测量结束并计算持续时间
   */
  measure(name: string): number {
    if (!process.client || !performance.mark || !performance.measure) {
      return 0
    }

    try {
      performance.mark(`${name}-end`)
      performance.measure(name, `${name}-start`, `${name}-end`)
      
      const entries = performance.getEntriesByName(name, 'measure')
      const lastEntry = entries[entries.length - 1]
      return lastEntry ? lastEntry.duration : 0
    } catch (error) {
      console.warn(`Performance measure failed for ${name}:`, error)
      return 0
    }
  }

  /**
   * 记录页面加载时间
   */
  recordPageLoad(): void {
    if (!process.client) return

    // DOM内容加载完成时间
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.metrics.domContentLoaded = performance.now() - this.startTime
      })
    } else {
      this.metrics.domContentLoaded = performance.now() - this.startTime
    }

    // 页面完全加载时间
    if (document.readyState !== 'complete') {
      window.addEventListener('load', () => {
        this.metrics.loadComplete = performance.now() - this.startTime
      })
    } else {
      this.metrics.loadComplete = performance.now() - this.startTime
    }
  }

  /**
   * 计算缓存命中率
   */
  updateCacheHitRate(hits: number, total: number): void {
    this.customMetrics.cacheHitRate = total > 0 ? (hits / total) * 100 : 0
  }

  /**
   * 获取所有性能指标
   */
  getMetrics(): PerformanceMetrics & CustomMetrics {
    return {
      ...this.metrics,
      ...this.customMetrics
    }
  }

  /**
   * 获取性能评分
   */
  getPerformanceScore(): {
    score: number
    details: Record<string, { value: number; score: number; weight: number }>
  } {
    const metrics = this.getMetrics()
    
    const scoringRules = {
      firstContentfulPaint: { good: 1800, poor: 3000, weight: 0.15 },
      largestContentfulPaint: { good: 2500, poor: 4000, weight: 0.25 },
      firstInputDelay: { good: 100, poor: 300, weight: 0.25 },
      cumulativeLayoutShift: { good: 0.1, poor: 0.25, weight: 0.25 },
      dataLoadTime: { good: 1000, poor: 3000, weight: 0.1 }
    }

    const details: Record<string, { value: number; score: number; weight: number }> = {}
    let totalScore = 0
    let totalWeight = 0

    Object.entries(scoringRules).forEach(([key, rule]) => {
      const value = metrics[key as keyof typeof metrics] || 0
      let score = 100

      if (value > rule.poor) {
        score = 0
      } else if (value > rule.good) {
        score = Math.round(((rule.poor - value) / (rule.poor - rule.good)) * 100)
      }

      details[key] = { value, score, weight: rule.weight }
      totalScore += score * rule.weight
      totalWeight += rule.weight
    })

    return {
      score: totalWeight > 0 ? Math.round(totalScore / totalWeight) : 0,
      details
    }
  }

  /**
   * 发送性能数据到分析服务
   */
  sendToAnalytics(): void {
    if (!process.client) return

    const metrics = this.getMetrics()
    const score = this.getPerformanceScore()

    // 这里可以发送到你的分析服务
    console.log('Performance Metrics:', {
      metrics,
      score,
      userAgent: navigator.userAgent,
      timestamp: Date.now()
    })

    // 示例：发送到Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('event', 'performance_metrics', {
        custom_map: {
          first_contentful_paint: metrics.firstContentfulPaint,
          largest_contentful_paint: metrics.largestContentfulPaint,
          first_input_delay: metrics.firstInputDelay,
          cumulative_layout_shift: metrics.cumulativeLayoutShift,
          performance_score: score.score
        }
      })
    }
  }

  /**
   * 清理观察器
   */
  cleanup(): void {
    this.observers.forEach(observer => observer.disconnect())
    this.observers = []
  }
}

// 创建全局性能跟踪器实例
export const performanceTracker = new PerformanceTracker()

// 页面卸载时发送性能数据
if (process.client) {
  window.addEventListener('beforeunload', () => {
    performanceTracker.sendToAnalytics()
    performanceTracker.cleanup()
  })
}