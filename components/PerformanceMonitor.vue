<template>
  <div v-if="showMonitor && 1==2" class="fixed bottom-4 right-4 bg-black bg-opacity-80 text-white p-4 rounded-lg text-xs font-mono z-50">
    <div class="mb-2 font-bold">性能监控</div>
    <div>首屏时间: {{ firstPaintTime }}ms</div>
    <div>内容加载: {{ contentLoadTime }}ms</div>
    <div>数据处理: {{ dataProcessTime }}ms</div>
    <div>内存使用: {{ memoryUsage }}MB</div>
    <div class="mt-2">
      <div class="text-green-400">✓ 已完成: {{ completedStages }}</div>
      <div class="text-yellow-400">⏳ 加载中: {{ loadingStages }}</div>
      <div class="text-red-400" v-if="failedStages > 0">✗ 失败: {{ failedStages }}</div>
    </div>
    <button 
      @click="showMonitor = false"
      class="mt-2 px-2 py-1 bg-gray-600 hover:bg-gray-500 rounded text-xs"
    >
      隐藏
    </button>
  </div>
</template>

<script setup lang="ts">
interface Props {
  loadingStats?: {
    completed: number
    loading: number
    failed: number
    total: number
    progress: number
  }
}

const props = withDefaults(defineProps<Props>(), {
  loadingStats: () => ({ completed: 0, loading: 0, failed: 0, total: 0, progress: 0 })
})

const showMonitor = ref(false)
const isDev = process.dev
const firstPaintTime = ref(0)
const contentLoadTime = ref(0)
const dataProcessTime = ref(0)
const memoryUsage = ref(0)

const completedStages = computed(() => props.loadingStats.completed)
const loadingStages = computed(() => props.loadingStats.loading)
const failedStages = computed(() => props.loadingStats.failed)

// 性能监控
onMounted(() => {
  if (!isDev) return

  // 显示监控面板
  showMonitor.value = true

  // 监控首屏渲染时间
  if (performance.getEntriesByType) {
    const paintEntries = performance.getEntriesByType('paint')
    const firstPaint = paintEntries.find(entry => entry.name === 'first-paint')
    if (firstPaint) {
      firstPaintTime.value = Math.round(firstPaint.startTime)
    }
  }

  // 监控内容加载时间
  const startTime = performance.now()
  nextTick(() => {
    contentLoadTime.value = Math.round(performance.now() - startTime)
  })

  // 监控内存使用
  const updateMemoryUsage = () => {
    if (performance.memory) {
      memoryUsage.value = Math.round(performance.memory.usedJSHeapSize / 1024 / 1024)
    }
  }

  updateMemoryUsage()
  const memoryTimer = setInterval(updateMemoryUsage, 2000)

  // 监控数据处理时间
  const observer = new PerformanceObserver((list) => {
    const entries = list.getEntries()
    entries.forEach((entry) => {
      if (entry.name.includes('data-process')) {
        dataProcessTime.value = Math.round(entry.duration)
      }
    })
  })

  try {
    observer.observe({ entryTypes: ['measure'] })
  } catch (error) {
    // 忽略不支持的浏览器
  }

  onUnmounted(() => {
    clearInterval(memoryTimer)
    observer.disconnect()
  })
})

// 键盘快捷键切换显示
onMounted(() => {
  if (!isDev) return

  const handleKeyPress = (event: KeyboardEvent) => {
    if (event.ctrlKey && event.shiftKey && event.key === 'P') {
      showMonitor.value = !showMonitor.value
    }
  }

  document.addEventListener('keydown', handleKeyPress)
  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeyPress)
  })
})
</script>

<style scoped>
/* 确保监控面板在最顶层 */
.z-50 {
  z-index: 9999;
}
</style>