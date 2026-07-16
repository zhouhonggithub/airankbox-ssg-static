<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
    <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
      <svg class="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"/>
      </svg>
      热门工具
    </h3>
    
    <div v-if="pending" class="space-y-4">
      <div v-for="i in 6" :key="i" class="animate-pulse flex items-center space-x-3">
        <div class="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
        <div class="flex-1">
          <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-1"></div>
          <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
        </div>
      </div>
    </div>
    
    <div v-else-if="tools.length > 0" class="space-y-3">
      <FloatingTooltip
        v-for="tool in tools"
        :key="tool.id"
        :content="tool.description || '暂无描述'"
        placement="right"
        :delay="300"
      >
        <div
          class="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 border border-transparent hover:border-blue-500 dark:hover:border-blue-400 cursor-pointer transition-all duration-200 group"
          @click="navigateTo(`/tools/${tool.id}`)"
        >
        <img
          :src="tool.logoUrl || tool.logo_url || '/default-tool-icon.svg'"
          :alt="tool.name"
          class="w-10 h-10 rounded-lg object-cover flex-shrink-0"
          @error="handleImageError"
        />
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {{ tool.name }}
          </p>
          <p class="text-xs text-gray-500 dark:text-gray-400 truncate">
            {{ tool.description }}
          </p>
          
        </div>
        </div>
      </FloatingTooltip>
    </div>
    
    <div v-else class="text-center py-8">
      <svg class="w-12 h-12 text-gray-300 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
      <p class="text-sm text-gray-500 dark:text-gray-400">暂无热门工具</p>
    </div>
    
    <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
      <NuxtLink
        to="/ranking"
        class="text-sm text-red-600 dark:text-red-400 hover:underline"
      >
        查看更多工具 →
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { staticCombinedService, staticDataService } from '~/utils/staticDataService'

interface Tool {
  id: string
  name: string
  description: string
  logoUrl?: string
  logo_url?: string
  rating?: number
  score?: number
}

interface Props {
  limit?: number
  data?: Tool[]  // 新增：允许外部传入数据
}

const props = withDefaults(defineProps<Props>(), {
  limit: 6,
  data: undefined
})

const tools = ref<Tool[]>([])
const pending = ref(true)

// 监听外部数据变化
watch(() => props.data, (newData) => {
  if (newData && Array.isArray(newData)) {
    tools.value = newData.slice(0, props.limit)
    pending.value = false
  }
}, { immediate: true })

// 如果没有外部数据，则获取数据
if (!props.data) {
  // 获取热门工具数据 - 直接获取工具数据，避免复杂的首页数据获取
  const { data, pending: loadingPending } = await useLazyAsyncData('hot-tools-sidebar', async () => {
    try {
      // 直接获取热门工具，使用正确的服务方法
      const hotToolsData = await staticDataService.getHotTools()
      
      console.log('🔥 RecommendedTools: 热门工具数据获取结果:', {
        success: hotToolsData.success,
        hasData: Array.isArray(hotToolsData.data),
        dataLength: hotToolsData.data?.length || 0,
        firstTool: hotToolsData.data?.[0]
      })
      
      if (hotToolsData.success && Array.isArray(hotToolsData.data)) {
        const allTools = hotToolsData.data
        
        // 按照首页相同的热门工具排序逻辑：按浏览量或评分排序
        const sortedByPopularity = [...allTools].sort((a: any, b: any) => 
          (b.view_count || b.viewCount || b.score || 0) - (a.view_count || a.viewCount || a.score || 0)
        )
      
      // 按照首页相同的数据处理逻辑
      const processedData = sortedByPopularity
        .filter((item: any) => item && item.id && item.name) // 过滤无效数据
        .slice(0, props.limit)
        .map((item: any) => ({
          id: item.id,
          name: item.name,
          description: item.description || item.summary || '暂无描述',
          logoUrl: item.logo_url || item.logoUrl || '/default-tool-icon.svg',
          rating: item.rating || item.score || 0,
          score: item.score || item.rating || 0,
          view_count: item.view_count || item.viewCount || 0,
          category: item.category
        }))
      
        return processedData
      }
      
      return []
    } catch (error) {
      console.error('🔥 RecommendedTools: 获取热门工具数据失败:', {
        error: error,
        message: error.message,
        stack: error.stack
      })
      return []
    }
  })

  watch([data, loadingPending], ([newData, newPending]) => {
    tools.value = newData || []
    pending.value = newPending
  }, { immediate: true })
}

// 处理图片错误
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/default-tool-icon.svg'
}
</script>