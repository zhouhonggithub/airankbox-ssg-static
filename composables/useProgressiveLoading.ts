/**
 * 渐进式加载组合式函数
 */

export interface LoadingStage {
  name: string
  priority: number
  loader: () => Promise<any>
  onSuccess?: (data: any) => void
  onError?: (error: Error) => void
}

export interface ProgressiveLoadingOptions {
  stages: LoadingStage[]
  concurrency?: number // 并发加载数量
  timeout?: number // 超时时间
  retryCount?: number // 重试次数
}

export function useProgressiveLoading(options: ProgressiveLoadingOptions) {
  const {
    stages,
    concurrency = 2,
    timeout = 10000,
    retryCount = 3
  } = options

  // 状态管理
  const isLoading = ref(true)
  const loadingStages = ref<Record<string, boolean>>({})
  const completedStages = ref<Record<string, any>>({})
  const errors = ref<Record<string, Error>>({})
  const progress = ref(0)

  // 初始化加载状态
  stages.forEach(stage => {
    loadingStages.value[stage.name] = false
    completedStages.value[stage.name] = null
  })

  /**
   * 执行单个加载阶段
   */
  const executeStage = async (stage: LoadingStage, retries = 0): Promise<void> => {
    try {
      loadingStages.value[stage.name] = true
      
      // 设置超时
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error(`Stage ${stage.name} timeout`)), timeout)
      })

      // 执行加载
      const result = await Promise.race([
        stage.loader(),
        timeoutPromise
      ])

      // 成功处理
      completedStages.value[stage.name] = result
      loadingStages.value[stage.name] = false
      
      if (stage.onSuccess) {
        stage.onSuccess(result)
      }

      // 更新进度
      updateProgress()

    } catch (error) {
      loadingStages.value[stage.name] = false
      
      // 重试机制
      if (retries < retryCount) {
        console.warn(`Stage ${stage.name} failed, retrying... (${retries + 1}/${retryCount})`)
        await new Promise(resolve => setTimeout(resolve, 1000 * (retries + 1))) // 指数退避
        return executeStage(stage, retries + 1)
      }

      // 记录错误
      const err = error instanceof Error ? error : new Error(String(error))
      errors.value[stage.name] = err
      
      if (stage.onError) {
        stage.onError(err)
      }

      console.error(`Stage ${stage.name} failed after ${retryCount} retries:`, err)
      updateProgress()
    }
  }

  /**
   * 更新加载进度
   */
  const updateProgress = () => {
    const completed = Object.values(completedStages.value).filter(Boolean).length
    const failed = Object.keys(errors.value).length
    const total = stages.length
    
    progress.value = Math.round(((completed + failed) / total) * 100)
    
    // 检查是否全部完成
    if (completed + failed >= total) {
      isLoading.value = false
    }
  }

  /**
   * 开始渐进式加载
   */
  const startLoading = async () => {
    isLoading.value = true
    progress.value = 0
    
    // 按优先级排序
    const sortedStages = [...stages].sort((a, b) => a.priority - b.priority)
    
    // 分批执行，控制并发数
    const batches: LoadingStage[][] = []
    for (let i = 0; i < sortedStages.length; i += concurrency) {
      batches.push(sortedStages.slice(i, i + concurrency))
    }

    // 逐批执行
    for (const batch of batches) {
      await Promise.allSettled(
        batch.map(stage => executeStage(stage))
      )
    }
  }

  /**
   * 重试失败的阶段
   */
  const retryFailedStages = async () => {
    const failedStageNames = Object.keys(errors.value)
    const failedStages = stages.filter(stage => failedStageNames.includes(stage.name))
    
    // 清除错误状态
    failedStageNames.forEach(name => {
      delete errors.value[name]
    })

    // 重新执行失败的阶段
    await Promise.allSettled(
      failedStages.map(stage => executeStage(stage))
    )
  }

  /**
   * 获取特定阶段的数据
   */
  const getStageData = (stageName: string) => {
    return completedStages.value[stageName]
  }

  /**
   * 检查阶段是否完成
   */
  const isStageCompleted = (stageName: string) => {
    return !!completedStages.value[stageName]
  }

  /**
   * 检查阶段是否正在加载
   */
  const isStageLoading = (stageName: string) => {
    return loadingStages.value[stageName]
  }

  /**
   * 检查阶段是否失败
   */
  const isStageFailed = (stageName: string) => {
    return !!errors.value[stageName]
  }

  /**
   * 获取加载统计信息
   */
  const getLoadingStats = () => {
    const completed = Object.values(completedStages.value).filter(Boolean).length
    const loading = Object.values(loadingStages.value).filter(Boolean).length
    const failed = Object.keys(errors.value).length
    const total = stages.length

    return {
      completed,
      loading,
      failed,
      total,
      progress: progress.value
    }
  }

  return {
    // 状态
    isLoading: readonly(isLoading),
    loadingStages: readonly(loadingStages),
    completedStages: readonly(completedStages),
    errors: readonly(errors),
    progress: readonly(progress),
    
    // 方法
    startLoading,
    retryFailedStages,
    getStageData,
    isStageCompleted,
    isStageLoading,
    isStageFailed,
    getLoadingStats
  }
}