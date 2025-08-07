<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
    <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
      <svg class="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/>
      </svg>
      最新资讯
    </h3>
    
    <div v-if="pending" class="space-y-4">
      <div v-for="i in 4" :key="i" class="animate-pulse">
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
        <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
      </div>
    </div>
    
    <div v-else-if="news.length > 0" class="space-y-4">
      <article
        v-for="newsItem in news"
        :key="newsItem.id"
        class="cursor-pointer group border-b border-gray-100 dark:border-gray-700 pb-3 last:border-b-0 last:pb-0"
        @click="navigateTo(`/news/${newsItem.id}`)"
      >
        <div class="space-y-2">
          <h4 class="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-relaxed">
            {{ newsItem.title }}
          </h4>
          <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>{{ formatDate(newsItem.published_at) }}</span>
            <div class="flex items-center space-x-2">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
              <span>{{ formatNumber(newsItem.view_count || 0) }}</span>
            </div>
          </div>
        </div>
      </article>
    </div>
    
    <div v-else class="text-center py-8">
      <svg class="w-12 h-12 text-gray-300 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
      </svg>
      <p class="text-sm text-gray-500 dark:text-gray-400">暂无资讯数据</p>
    </div>
    
    <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
      <NuxtLink
        to="/news"
        class="text-sm text-blue-600 dark:text-blue-400 hover:underline"
      >
        查看更多资讯 →
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { staticNewsService } from '~/utils/staticDataService'

interface NewsItem {
  id: string | number
  title: string
  published_at: string
  view_count?: number
}

interface Props {
  limit?: number
  data?: NewsItem[]  // 新增：允许外部传入数据
}

const props = withDefaults(defineProps<Props>(), {
  limit: 5,
  data: undefined
})

const news = ref<NewsItem[]>([])
const pending = ref(true)

// 监听外部数据变化
watch(() => props.data, (newData) => {
  if (newData && Array.isArray(newData)) {
    news.value = newData.slice(0, props.limit)
    pending.value = false
  }
}, { immediate: true })

// 如果没有外部数据，则获取数据
if (!props.data) {
  // 获取最新资讯数据
  const { data, pending: loadingPending } = await useLazyAsyncData('latest-news', async () => {
    try {
      const response = await staticNewsService.getLatestNews(props.limit)
      
      if (response.success && Array.isArray(response.data)) {
        const processedData = response.data.map((item: any) => ({
          id: item.id,
          title: item.title,
          published_at: item.published_at || item.publishedAt || item.created_at,
          view_count: item.view_count || item.viewCount || 0
        }))
        return processedData
      }
      return []
    } catch (error) {
      return []
    }
  })

  watch([data, loadingPending], ([newData, newPending]) => {
    news.value = newData || []
    pending.value = newPending
  }, { immediate: true })
}

// 格式化日期
const formatDate = (dateString?: string) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const now = new Date()
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
  
  if (diffInHours < 1) {
    return '刚刚'
  } else if (diffInHours < 24) {
    return `${diffInHours}小时前`
  } else if (diffInHours < 48) {
    return '昨天'
  } else {
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric'
    })
  }
}

// 格式化数字
const formatNumber = (num: number): string => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>