<template>
  <div class="recommended-reading-section bg-gray-50 dark:bg-gray-900 py-12 mt-16">
    <div class="container mx-auto px-4">
      <div class="max-w-6xl mx-auto">
        <!-- 标题区域 -->
        <div class="text-center mb-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center">
            <svg class="w-6 h-6 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
            </svg>
            推荐阅读
          </h2>
          <p class="text-gray-600 dark:text-gray-400">为您精选的相关资讯内容</p>
        </div>

        <!-- 资讯网格 -->
        <div v-if="recommendedNews.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article
            v-for="news in recommendedNews"
            :key="news.id"
            class="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer group border border-gray-100 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400"
            @click="navigateTo(`/news/${news.id}`)"
          >
            <!-- 图片区域 -->
            <div class="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
              <img
                v-if="news.cover_image"
                :src="news.cover_image"
                :alt="news.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                @error="handleImageError"
              />
              <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                <svg class="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              
              <!-- 分类标签 -->
              <div class="absolute top-3 left-3">
                <span class="px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded-full shadow-sm">
                  {{ getCategoryName(news.category || '') }}
                </span>
              </div>
              
              <!-- 精选标识 -->
              <div v-if="news.is_featured" class="absolute top-3 right-3">
                <span class="px-2 py-1 bg-yellow-500 text-white text-xs font-medium rounded-full flex items-center gap-1 shadow-sm">
                  <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  精选
                </span>
              </div>
            </div>

            <!-- 内容区域 -->
            <div class="p-4">
              <!-- 标题 -->
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {{ news.title }}
              </h3>

              <!-- 摘要 -->
              <p class="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">
                {{ news.description ? (news.description.length > 100 ? news.description.substring(0, 100) + '...' : news.description) : '暂无描述' }}
              </p>

              <!-- 底部信息 -->
              <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div class="flex items-center gap-3">
                  <!-- 发布时间 -->
                  <span class="flex items-center gap-1">
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    {{ formatDate(news.published_at) }}
                  </span>
                  
                  <!-- 来源 -->
                  <span v-if="news.source_name" class="flex items-center gap-1">
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
                    </svg>
                    {{ news.source_name }}
                  </span>
                </div>

                <!-- 统计信息 -->
                <div class="flex items-center gap-2">
                  <span v-if="news.view_count" class="flex items-center gap-1">
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                    {{ formatNumber(news.view_count) }}
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>

        <!-- 空状态 -->
        <div v-else class="text-center py-12">
          <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
          </svg>
          <p class="text-gray-500 dark:text-gray-400">暂无推荐资讯</p>
        </div>

        <!-- 查看更多按钮 -->
        <div v-if="recommendedNews.length > 0" class="text-center mt-8">
          <NuxtLink
            to="/news"
            class="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
            </svg>
            查看更多资讯
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AINews } from '~/types/news'
import { staticNewsService } from '~/utils/staticDataService'

interface Props {
  limit?: number
  excludeIds?: number[]
  category?: string
  tags?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  limit: 6,
  excludeIds: () => [],
  category: '',
  tags: () => []
})

// 响应式数据
const recommendedNews = ref<AINews[]>([])

// 分类名称映射
const categoryNames: Record<string, string> = {
  general: '综合资讯',
  technology: '技术前沿',
  industry: '行业应用',
  research: '学术研究',
  product: '产品发布',
  policy: '政策法规',
  investment: '投资融资',
  opinion: '观点评论',
}

const getCategoryName = (category: string) => {
  return categoryNames[category] || category || '综合'
}

// 获取推荐资讯
const loadRecommendedNews = async () => {
  try {
    const newsResponse = await staticNewsService.getAllNews()
    if (newsResponse.success && newsResponse.data) {
      let allNews = newsResponse.data.filter(news => !props.excludeIds.includes(news.id))
      
      // 如果指定了分类，优先显示同分类的资讯
      if (props.category) {
        const sameCategoryNews = allNews.filter(news => news.category === props.category)
        const otherNews = allNews.filter(news => news.category !== props.category)
        allNews = [...sameCategoryNews, ...otherNews]
      }
      
      // 如果指定了标签，优先显示相关标签的资讯
      if (props.tags.length > 0) {
        const processedTags = props.tags.map(tag => tag.toLowerCase())
        allNews.sort((a, b) => {
          const aTagScore = getTagScore(a.tags, processedTags)
          const bTagScore = getTagScore(b.tags, processedTags)
          return bTagScore - aTagScore
        })
      }
      
      // 随机排序并选择指定数量
      const shuffled = allNews
        .sort(() => 0.5 - Math.random())
        .slice(0, props.limit)
      
      recommendedNews.value = shuffled
    }
  } catch (error) {
    console.error('获取推荐资讯失败:', error)
    recommendedNews.value = []
  }
}

// 计算标签匹配分数
const getTagScore = (newsTags: string | undefined, targetTags: string[]): number => {
  if (!newsTags || targetTags.length === 0) return 0
  
  let tags: string[] = []
  
  // 处理JSON格式的tags
  if (typeof newsTags === 'string' && newsTags.startsWith('[')) {
    try {
      tags = JSON.parse(newsTags).map((tag: string) => tag.toLowerCase().trim())
    } catch (e) {
      return 0
    }
  } else {
    // 处理字符串格式
    tags = newsTags
      .split(',')
      .map(tag => tag.toLowerCase().trim())
      .filter(tag => tag && tag !== '""' && tag !== '[]')
  }
  
  return tags.filter(tag => targetTags.some(targetTag => tag.includes(targetTag))).length
}

// 工具方法
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/images/default-news.jpg'
}

const formatNumber = (num: number): string => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}

const formatDate = (dateString?: string) => {
  if (!dateString) return ''

  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 1) {
    return '今天'
  } else if (diffDays === 2) {
    return '昨天'
  } else if (diffDays <= 7) {
    return `${diffDays - 1}天前`
  } else {
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
    })
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadRecommendedNews()
})

// 监听props变化，重新加载数据
watch(() => [props.category, props.tags, props.excludeIds], () => {
  loadRecommendedNews()
}, { deep: true })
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