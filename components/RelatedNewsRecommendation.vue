<template>
  <div class="related-news-recommendation">
    <div class="mb-8">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
        <svg class="w-6 h-6 mr-3 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4V2a1 1 0 011-1h4a1 1 0 011 1v2M7 4h10l2 13H5l2-13zM7 4v8a1 1 0 001 1h8a1 1 0 001-1V4M9 8h6M9 12h6"/>
        </svg>
        推荐阅读
      </h2>
      <p class="text-gray-600 dark:text-gray-400 mt-2">更多精彩AI资讯内容推荐</p>
    </div>

    <!-- 🔍 调试信息 - 始终显示用于排查 -->
    <div class="mb-4 p-2 bg-yellow-100 dark:bg-yellow-900 text-xs rounded border-l-4 border-yellow-500">
      📰 RelatedNewsRecommendation Debug: pending={{ pending }}, recommendations.length={{ recommendations?.length || 0 }}, hasRecommendations={{ !!(recommendations && recommendations.length > 0) }}
    </div>

    <div v-if="pending" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <LoadingSpinner v-for="i in limit" :key="i" type="pulse" size="lg" />
    </div>

    <div v-else-if="!recommendations || recommendations.length === 0" class="text-center py-12">
      <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
      </svg>
      <p class="text-gray-500 text-lg">暂无推荐资讯</p>
      <!-- 🔍 调试信息 -->
      <div class="mt-4 text-xs text-gray-400 bg-red-50 dark:bg-red-900 p-2 rounded">
        📰 RelatedNewsRecommendation: 数据为空或加载失败<br>
        recommendations.length: {{ recommendations?.length || 0 }}<br>
        pending: {{ pending }}
      </div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <article
        v-for="article in recommendations"
        :key="article.id"
        class="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden cursor-pointer group border border-gray-200 dark:border-gray-700"
        @click="goToNews(article)"
      >
        <!-- 缩略图 -->
        <div class="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 overflow-hidden">
          <img
            v-if="article.imageUrl"
            :src="article.imageUrl"
            :alt="article.title"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            @error="handleImageError"
          />
          <div v-else class="w-full h-full flex items-center justify-center">
            <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/>
            </svg>
          </div>
          
          <!-- 推荐标签 -->
          <div class="absolute top-3 left-3">
            <span class="bg-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium backdrop-blur-sm">
              推荐
            </span>
          </div>
          
          <!-- 阅读量和时间标签 -->
          <div class="absolute bottom-2 right-2 flex items-center space-x-2">
            <span v-if="article.view_count" class="bg-black/60 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm flex items-center">
              <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
              {{ formatNumber(article.view_count) }}
            </span>
          </div>
        </div>

        <!-- 内容区域 -->
        <div class="p-5">
          <!-- 分类标签 -->
          <div v-if="article.category" class="mb-2">
            <span class="inline-flex items-center px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium rounded-full">
              {{ getCategoryName(article.category) }}
            </span>
          </div>

          <h3 class="font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-3 text-lg leading-tight">
            {{ article.title }}
          </h3>
          
          <p v-if="article.summary" class="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
            {{ article.summary }}
          </p>

          <!-- 标签 -->
          <div v-if="article.tags && article.tags.length > 0" class="flex flex-wrap gap-1 mb-4">
            <span
              v-for="tag in article.tags.slice(0, 2)"
              :key="tag"
              class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-md"
            >
              {{ tag }}
            </span>
          </div>

          <!-- 底部信息 -->
          <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <div class="flex items-center space-x-3">
              <!-- 作者信息 -->
              <span v-if="article.author" class="flex items-center">
                <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
                {{ article.author }}
              </span>
              
              <!-- 发布时间 -->
              <span>{{ formatDate(article.published_at || article.createdAt) }}</span>
            </div>
            
            <svg class="w-4 h-4 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </div>
        </div>
      </article>
    </div>

    <!-- 查看更多 -->
    <div v-if="recommendations && recommendations.length > 0" class="text-center mt-10">
      <NuxtLink
        to="/news"
        class="inline-flex items-center px-8 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white font-medium rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/>
        </svg>
        发现更多资讯
        <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
// 组件 props
interface Props {
  currentNewsId?: string  // 当前资讯ID，用于排除
  category?: string       // 当前资讯分类，用于推荐相关内容
  limit?: number          // 显示数量限制
}

const props = withDefaults(defineProps<Props>(), {
  limit: 6,
  category: ''
})

// 导入服务
import { staticNewsService } from '~/utils/staticDataService'

// 🔧 修复：使用 useLazyAsyncData 返回的数据，不再手动管理 ref
// const recommendations = ref<any[]>([])

// 🔧 从 useLazyAsyncData 获取数据
const recommendations = computed(() => {
  const result = data.value || []
  console.log('📰 RelatedNewsRecommendation: computed recommendations 计算结果:', result.length)
  return result
})

console.log('📰 RelatedNewsRecommendation: 组件初始化')

// 获取推荐资讯数据
const { data, pending } = await useLazyAsyncData('news-recommendations', async () => {
  console.log('📰 RelatedNewsRecommendation: 开始获取数据...', {
    currentNewsId: props.currentNewsId,
    category: props.category,
    limit: props.limit
  })
  
  try {
    // 🔧 直接使用API路由获取数据，确保与侧边栏数据源一致
    let newsData = []
    
    // 优先获取推荐资讯
    try {
      const featuredResponse = await $fetch('/api/data/featured-news.json')
      if (featuredResponse && Array.isArray(featuredResponse.data) && featuredResponse.data.length > 0) {
        newsData = featuredResponse.data
      }
    } catch (error) {
      // 继续其他方法
    }
    
    // 如果没有推荐资讯，获取最新资讯
    if (newsData.length === 0) {
      try {
        const latestResponse = await $fetch('/api/data/latest-news.json')
        if (latestResponse && Array.isArray(latestResponse.data)) {
          newsData = latestResponse.data
        }
      } catch (error) {
        newsData = []
      }
    }

    if (newsData.length > 0) {
      let processedNews = newsData.map((item: any) => ({
        id: Number(item.id),
        title: String(item.title || ''),
        summary: String(item.summary || item.description || ''),
        imageUrl: String(item.image_url || item.imageUrl || item.cover_image || item.cover || ''),
        published_at: String(item.published_at || item.publishedAt || item.created_at || ''),
        createdAt: String(item.created_at || item.createdAt || ''),
        view_count: Number(item.view_count || item.viewCount || 0),
        author: String(item.author || ''),
        category: String(item.category || ''),
        tags: (() => {
          if (!item.tags) return []
          
          // 处理JSON格式的tags，如 ["AI资讯","机器之心"]
          if (typeof item.tags === 'string' && item.tags.startsWith('[')) {
            try {
              return JSON.parse(item.tags).map((tag: string) => tag.trim()).filter((tag: string) => tag && tag.length > 0)
            } catch (e) {
              return []
            }
          }
          
          // 处理数组格式
          if (Array.isArray(item.tags)) {
            return item.tags.filter(t => t && t.trim() && t !== '""' && t !== '[]')
          }
          
          // 处理字符串格式
          if (typeof item.tags === 'string') {
            return item.tags.split(',').map(t => t.trim()).filter(t => t && t !== '""' && t !== '[]')
          }
          
          return []
        })()
      }))

      // 如果有当前资讯ID，则排除当前资讯
      if (props.currentNewsId) {
        processedNews = processedNews.filter((news: any) => news.id.toString() !== props.currentNewsId.toString())
      }

      // 如果有分类筛选，优先显示同分类资讯
      if (props.category) {
        const sameCategory = processedNews.filter((news: any) => news.category === props.category)
        const otherCategory = processedNews.filter((news: any) => news.category !== props.category)
        processedNews = [...sameCategory, ...otherCategory]
      }

      // 限制数量
      processedNews = processedNews.slice(0, props.limit)

      // 🔧 修复：直接返回数据，不手动设置 recommendations.value
      console.log('📰 RelatedNewsRecommendation: 数据处理完成，即将返回', processedNews.length, '条推荐')
      return processedNews
    }

    return []
  } catch (error) {
    console.error('获取推荐资讯失败:', error)
    return []
  }
}, {
  server: true,
  lazy: false,
  default: () => [],
  // 🔧 关键修复：确保服务端客户端数据一致性
  key: `news-recommendations-${props.currentNewsId}-${props.category}-${props.limit}`,
  transform: (data) => {
    // 确保返回的数据格式一致
    return data || []
  }
})

// 🔍 组件挂载日志
onMounted(() => {
  console.log('📰 RelatedNewsRecommendation: 组件已挂载，当前数据状态:', {
    pending: pending.value,
    recommendationsCount: recommendations.value?.length || 0,
    hasRecommendations: !!(recommendations.value && recommendations.value.length > 0),
    data: data.value
  })
})

// 跳转到资讯详情
const goToNews = (article: any) => {
  navigateTo(`/news/${article.id}`)
}

// 处理图片错误
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/default-news-cover.jpg'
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

// 🔧 修复日期格式化，确保服务端客户端一致（避免相对时间差异）
const formatDate = (dateString: string): string => {
  if (!dateString) return ''
  try {
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return ''
    // 使用固定日期格式避免hydration不匹配
    return date.toISOString().split('T')[0] // 返回 YYYY-MM-DD 格式
  } catch (error) {
    return ''
  }
}

// 获取分类名称
const getCategoryName = (category: string): string => {
  const categoryNames: Record<string, string> = {
    general: '综合资讯',
    technology: '技术前沿',
    industry: '行业应用',
    research: '学术研究',
    product: '产品发布',
    policy: '政策法规',
    investment: '投资融资',
    opinion: '观点评论',
    ai_tools: 'AI工具',
    ai_news: 'AI资讯',
    tutorial: '教程指南',
    interview: '人物访谈'
  }
  
  return categoryNames[category] || category || '资讯'
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>