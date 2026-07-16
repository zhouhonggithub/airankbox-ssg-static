/**
 * 骨架屏相关的组合式函数
 */

export interface SkeletonOptions {
  timeout?: number // 超时时间（毫秒）
  retryCount?: number // 重试次数
  onTimeout?: () => void // 超时回调
  onError?: (error: Error) => void // 错误回调
}

/**
 * 骨架屏状态管理
 */
export function useSkeleton(options: SkeletonOptions = {}) {
  const {
    timeout = 10000, // 默认10秒超时
    retryCount = 3,
    onTimeout,
    onError
  } = options

  const isLoading = ref(true)
  const hasError = ref(false)
  const errorMessage = ref('')
  const retryAttempts = ref(0)

  let timeoutId: NodeJS.Timeout | null = null

  // 开始加载
  const startLoading = () => {
    isLoading.value = true
    hasError.value = false
    errorMessage.value = ''
    
    // 设置超时
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    
    timeoutId = setTimeout(() => {
      if (isLoading.value) {
        handleTimeout()
      }
    }, timeout)
  }

  // 完成加载
  const finishLoading = () => {
    isLoading.value = false
    if (timeoutId) {
      clearTimeout(timeoutId)
      timeoutId = null
    }
  }

  // 处理错误
  const handleError = (error: Error) => {
    hasError.value = true
    errorMessage.value = error.message
    isLoading.value = false
    
    if (timeoutId) {
      clearTimeout(timeoutId)
      timeoutId = null
    }
    
    onError?.(error)
  }

  // 处理超时
  const handleTimeout = () => {
    const timeoutError = new Error('加载超时，请稍后重试')
    handleError(timeoutError)
    onTimeout?.()
  }

  // 重试
  const retry = () => {
    if (retryAttempts.value < retryCount) {
      retryAttempts.value++
      startLoading()
      return true
    }
    return false
  }

  // 重置状态
  const reset = () => {
    isLoading.value = false
    hasError.value = false
    errorMessage.value = ''
    retryAttempts.value = 0
    
    if (timeoutId) {
      clearTimeout(timeoutId)
      timeoutId = null
    }
  }

  // 清理
  onUnmounted(() => {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
  })

  return {
    isLoading: readonly(isLoading),
    hasError: readonly(hasError),
    errorMessage: readonly(errorMessage),
    retryAttempts: readonly(retryAttempts),
    startLoading,
    finishLoading,
    handleError,
    retry,
    reset
  }
}

/**
 * 骨架屏动画延迟计算
 */
export function useSkeletonDelay(baseDelay = 50) {
  const getDelay = (index: number) => {
    return `${index * baseDelay}ms`
  }

  const getStaggeredDelay = (index: number, groupSize = 3) => {
    const group = Math.floor(index / groupSize)
    const position = index % groupSize
    return `${(group * 200) + (position * baseDelay)}ms`
  }

  return {
    getDelay,
    getStaggeredDelay
  }
}

/**
 * 骨架屏可见性检测
 */
export function useSkeletonVisibility() {
  const isVisible = ref(false)
  const targetRef = ref<HTMLElement>()

  const { stop } = useIntersectionObserver(
    targetRef,
    ([{ isIntersecting }]) => {
      isVisible.value = isIntersecting
    },
    {
      threshold: 0.1
    }
  )

  onUnmounted(() => {
    stop()
  })

  return {
    isVisible: readonly(isVisible),
    targetRef
  }
}

/**
 * 骨架屏性能监控
 */
export function useSkeletonPerformance() {
  const startTime = ref(0)
  const endTime = ref(0)
  const duration = computed(() => endTime.value - startTime.value)

  const start = () => {
    startTime.value = performance.now()
  }

  const end = () => {
    endTime.value = performance.now()
  }

  const reset = () => {
    startTime.value = 0
    endTime.value = 0
  }

  return {
    duration: readonly(duration),
    start,
    end,
    reset
  }
}