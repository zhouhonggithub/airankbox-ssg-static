<template>
  <div class="news-page">
    <!-- 搜索区域 -->
    <div class="container mx-auto px-4">
      <SearchHero
        background-image="/images/search_news.png"
        title="AI资讯"
        description="最新的AI行业动态和技术资讯"
        placeholder="搜索AI资讯、新闻..."
        v-model:search-query="searchQuery"
        @search="handleSearch"
        :show-ads="true"
        ad-title1="AI工具推荐"
        ad-description1="发现最新最热门的AI工具"
        ad-title2="智能推荐"
        ad-description2="个性化内容为您精选"
      />
    </div>

    <!-- 推荐资讯九宫格 -->
    <div class="container mx-auto px-4 py-8">
      <div class="bg-gray-50/60 dark:bg-gray-800/60 rounded-lg p-6 shadow-lg">
        <RecommendedNewsGrid
          :news="featuredNews"
          :loading="loading"
        />
      </div>
    </div>


    <!-- 主要内容区域 -->
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- 左侧：资讯列表 -->
        <div class="lg:col-span-3 bg-gray-50/60 dark:bg-gray-800/60 rounded-lg p-6 shadow-lg">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
              <svg class="w-6 h-6 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
              </svg>
              最新资讯
            </h2>
          </div>

          <!-- 资讯列表 -->
          <div class="space-y-6">
            <div v-if="pending" class="space-y-6">
              <SkeletonNews variant="list" :count="6" />
            </div>

            <div v-else-if="newsList.length === 0" class="text-center py-12">
              <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
              </svg>
              <p class="text-gray-500 text-lg">暂无资讯内容</p>
            </div>

            <!-- 资讯列表项 -->
            <NewsListItem
              v-for="news in newsList"
              :key="news.id"
              :news="news"
            />
          </div>

          <!-- 加载更多按钮 -->
          <div v-if="hasMore" class="mt-8 text-center">
            <button
              @click="loadMore"
              :disabled="loading"
              class="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="loading" class="flex items-center space-x-2">
                <LoadingSpinner type="spinner" size="sm" color="white" />
                <span>加载中...</span>
              </span>
              <span v-else class="flex items-center space-x-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
                </svg>
                <span>查看更多资讯</span>
              </span>
            </button>
            <p class="text-gray-500 dark:text-gray-400 text-sm mt-3">
              已显示 {{ newsList.length }} / {{ totalCount || '...' }} 条资讯
            </p>
          </div>
          
          <!-- 已加载完所有内容提示 -->
          <div v-else-if="newsList.length > 0" class="mt-8 text-center py-6 border-t border-gray-200 dark:border-gray-700">
            <svg class="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            <p class="text-gray-500 dark:text-gray-400 text-sm">已加载全部资讯内容</p>
            <p class="text-gray-400 dark:text-gray-500 text-xs mt-1">共 {{ newsList.length }} 条资讯</p>
          </div>
        </div>

        <!-- 右侧：侧边栏 -->
        <div class="lg:col-span-1 space-y-6">
          <!-- 广告位 - 资讯首页上方 -->
          <AdDisplay position="news_list_top" />

          <!-- 广告位 - 资讯首页下方 -->
          <AdDisplay position="news_list_bottom" />

          <!-- 推荐工具组件 - 带悬浮滚动效果 -->
          <ClientOnly>
            <FloatingScroll 
              :top-offset="10"
              :enabled="true"
            >
              <RecommendedTools :limit="8" />
            </FloatingScroll>
          </ClientOnly>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AINews } from '~/types/news'

// SEO设置
useSeoMeta({
  title: 'AI资讯 - 最新人工智能新闻和资讯',
  ogTitle: 'AI资讯 - 最新人工智能新闻和资讯',
  description: '获取最新的AI资讯、人工智能新闻、技术动态和行业分析，了解AI领域的最新发展趋势。',
  ogDescription: '获取最新的AI资讯、人工智能新闻、技术动态和行业分析，了解AI领域的最新发展趋势。',
  ogImage: '/images/news-og-image.jpg',
})

// 导入 API 服务
import { staticNewsService } from '~/utils/staticDataService'

// 导入Analytics服务
import { useAnalytics } from '~/utils/analyticsService'
const analytics = useAnalytics()

// 响应式数据
const searchQuery = ref('')
const featuredNews = ref<any[]>([])
const newsList = ref<any[]>([])
const loading = ref(false)
const hasMore = ref(true)
const page = ref(1)
const totalCount = ref(0)
const popularTags = ref(['ChatGPT', 'AI绘画', '机器学习', '深度学习', 'GPT-4', 'AI工具'])

// 真实数据加载
const { pending, data: newsData } = await useLazyAsyncData('news-page-data', async () => {
  try {
    // 获取推荐资讯数据和首页新闻列表数据（默认20条）
    const [featuredNewsData, newsListData] = await Promise.all([
      staticNewsService.getFeaturedNews(9), // 🔧 获取9条推荐资讯，九宫格布局
      staticNewsService.getNewsByPage(1, 20) // 第一页显示20条
    ])
    
    // 处理推荐资讯数据 - 添加类型检查
    const featuredData = featuredNewsData?.data || []
    const processedFeatured = Array.isArray(featuredData) ? 
      featuredData.map((news: any) => ({
        id: news.id,
        title: news.title,
        description: news.description || news.summary,
        cover_image: news.cover_image || news.coverImage || news.image_url,
        published_at: news.published_at || news.publishedAt || news.created_at,
        category: news.category,
        tags: news.tags,
        view_count: news.view_count || news.viewCount || 0,
        like_count: news.like_count || news.likeCount || 0,
        is_featured: news.is_featured || news.featured || 1
      })) : []
    
    // 处理新闻列表数据 - 添加类型检查  
    const newsData = newsListData?.data || []
    const processedNewsList = Array.isArray(newsData) ? 
      newsData.map((news: any) => ({
        id: news.id,
        title: news.title,
        description: news.description || news.summary,
        cover_image: news.cover_image || news.coverImage || news.image_url,
        published_at: news.published_at || news.publishedAt || news.created_at,
        category: news.category,
        tags: news.tags,
        author: news.author,
        source_name: news.source_name || news.sourceName,
        view_count: news.view_count || news.viewCount || 0,
        like_count: news.like_count || news.likeCount || 0,
        comment_count: news.comment_count || news.commentCount || 0,
        is_featured: news.is_featured || news.featured || 0
      })) : []
    
    // 更新分页信息
    hasMore.value = newsListData?.hasMore || false
    totalCount.value = newsListData?.total || 0
    page.value = 1

    return {
      featured: processedFeatured,
      news: processedNewsList,
      hasMore,
      totalCount: totalCount.value
    }
  } catch (error) {
    console.error('加载资讯数据失败:', error)
    
    // 发生错误时返回空数据
    return {
      featured: [],
      news: [],
      hasMore: false,
      totalCount: 0
    }
  }
})

// 监听数据变化并更新响应式变量
watch(newsData, (newData) => {
  if (newData) {
    featuredNews.value = newData.featured || []
    newsList.value = newData.news || []
    hasMore.value = newData.hasMore !== undefined ? newData.hasMore : false
    totalCount.value = newData.totalCount || 0
  }
}, { immediate: true })

// 页面挂载后确保数据正确
onMounted(() => {
  if (newsData.value) {
    featuredNews.value = newsData.value.featured || []
    newsList.value = newsData.value.news || []
    hasMore.value = newsData.value.hasMore !== undefined ? newsData.value.hasMore : false
    totalCount.value = newsData.value.totalCount || 0
  }
  
  // 🔧 Analytics页面访问跟踪
  const pageTracker = analytics.trackPageView('news-list', '/news', 'AI资讯 - 最新人工智能新闻和资讯')
  
  // 自动UTM跟踪
  analytics.autoTrackUTM()
  
  // 页面卸载时停止跟踪
  onUnmounted(() => {
    if (pageTracker && pageTracker.stop) {
      pageTracker.stop()
    }
  })
})

// 搜索处理
const handleSearch = (query: string) => {
  if (query.trim()) {
    navigateTo(`/search/news?q=${encodeURIComponent(query.trim())}`)
  }
}


// 处理图片错误
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/images/default-news.jpg'
}

// 格式化日期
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

// 加载更多
const loadMore = async () => {
  if (loading.value || !hasMore.value) return

  loading.value = true
  try {
    page.value++
    const response = await staticNewsService.getNewsByPage(page.value, 20)

    if (response?.success && response.data && response.data.length > 0) {
      // 处理新的数据
      const newItems = response.data.map((news: any) => ({
        id: news.id,
        title: news.title,
        description: news.description || news.summary,
        cover_image: news.cover_image || news.coverImage || news.image_url,
        published_at: news.published_at || news.publishedAt || news.created_at,
        category: news.category,
        tags: news.tags,
        author: news.author,
        source_name: news.source_name || news.sourceName,
        view_count: news.view_count || news.viewCount || 0,
        like_count: news.like_count || news.likeCount || 0,
        comment_count: news.comment_count || news.commentCount || 0,
        is_featured: news.is_featured || news.featured || 0
      }))
      
      newsList.value.push(...newItems)
      hasMore.value = response.hasMore
    } else {
      hasMore.value = false
    }
  } catch (error) {
    console.error('加载更多资讯失败:', error)
    hasMore.value = false
  } finally {
    loading.value = false
  }
}


// 按标签搜索
const searchByTag = (tag: string) => {
  navigateTo(`/search/news?tag=${encodeURIComponent(tag)}`)
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .grid.grid-cols-3 {
    gap: 0.5rem;
  }
  
  .grid.grid-cols-3 > div {
    height: 120px;
  }
}
</style>
