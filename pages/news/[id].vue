<template>
  <div class="news-detail-page">
    <div v-if="pending" class="container mx-auto px-4 py-8">
      <SkeletonDetail type="news" />
    </div>

    <div v-else-if="!news" class="container mx-auto px-4 py-8 text-center">
      <div class="max-w-md mx-auto">
        <svg class="w-24 h-24 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
        </svg>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">资讯不存在</h1>
        <p class="text-gray-600 dark:text-gray-400 mb-6">抱歉，您访问的资讯页面不存在或已被删除。</p>
        <NuxtLink
          to="/news"
          class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          返回资讯列表
        </NuxtLink>
      </div>
    </div>

    <div v-else class="container mx-auto px-4 py-8">
      <!-- 面包屑导航 -->
      <nav class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <NuxtLink to="/" class="hover:text-blue-600 dark:hover:text-blue-400">首页</NuxtLink>
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
        </svg>
        <NuxtLink to="/news" class="hover:text-blue-600 dark:hover:text-blue-400">AI资讯</NuxtLink>
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
        </svg>
        <span class="text-gray-900 dark:text-white truncate">{{ news.title }}</span>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- 主要内容区域 -->
        <div class="lg:col-span-3">
          <!-- 文章头部 -->
          <article class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-8">
            <!-- 封面图片 -->
           

            <!-- 文章信息 -->
            <div class="p-8">
              <!-- 标题 -->
              <h1 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                {{ news.title }}
              </h1>

              <!-- 元信息 -->
              <div class="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-600 dark:text-gray-400">
                <!-- 来源 -->
                <div v-if="news.source_name" class="flex items-center space-x-2">
                  <img
                    v-if="news.source_logo"
                    :src="news.source_logo"
                    :alt="news.source_name + ' logo'"
                    class="w-5 h-5 object-contain rounded"
                    @error="(e) => ((e.target as HTMLImageElement).style.display = 'none')"
                  />
                  <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
                  </svg>
                  <span>{{ news.source_name }}</span>
                </div>

                <!-- 作者 -->
                <div v-if="news.author" class="flex items-center space-x-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                  <span>{{ news.author }}</span>
                </div>

                <!-- 发布时间 -->
                <div class="flex items-center space-x-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <span>{{ formatDate(news.published_at) }}</span>
                </div>

                
                <!-- 点赞按钮 -->
                <button
                  @click="handleNewsLike"
                  :class="[
                    'inline-flex items-center px-3 py-1 text-sm font-medium rounded-md transition-all duration-300 transform',
                    isLiked 
                      ? 'bg-red-500 text-white border border-red-500 scale-110' 
                      : 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 hover:scale-105',
                    isLiking ? 'animate-pulse' : ''
                  ]"
                  :disabled="isLiking"
                >
                  <svg 
                    :class="[
                      'w-4 h-4 mr-1 transition-all duration-300',
                      isLiked ? 'fill-current animate-bounce' : 'fill-none',
                      isLiking ? 'animate-spin' : ''
                    ]" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                  <span class="transition-all duration-300">
                    {{ isLiking ? '点赞中...' : (isLiked ? '已点赞' : '点赞') }}
                    {{ displayLikeCount > 0 ? displayLikeCount : '' }}
                  </span>
                </button>
                
                <!-- 分享按钮 -->
                <button
                  @click="shareArticle"
                  class="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
                >
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"/>
                  </svg>
                  分享
                </button>
              </div>

              <!-- 标签 -->
              <div v-if="processedTags.length > 0" class="flex flex-wrap gap-2 mb-6">
                <span
                  v-for="tag in processedTags"
                  :key="tag"
                  class="px-2 py-1 bg-blue-100 rounded dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs cursor-pointer hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                  @click="searchByTag(tag)"
                >
                  #{{ tag }}
                </span>
              </div>

              <!-- 正文内容 -->
              <div v-if="news.content" class="mb-6 mt-12">
                <div class="prose prose-lg dark:prose-invert max-w-none" v-html="formatNewsContent(news.content)"></div>
              </div>

              <!-- 查看原文按钮 -->
              <div v-if="news.source_url" class="mb-8">
                <a
                  :href="news.source_url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                  查看原文
                </a>
              </div>
            </div>
          </article>

        </div>

        <!-- 侧边栏 -->
        <div class="lg:col-span-1 space-y-6">
          <!-- 广告位 - 资讯详情页上方 -->
          <AdDisplay position="news_detail_top" />

          <!-- 广告位 - 资讯详情页下方 -->
          <AdDisplay position="news_detail_bottom" />

          <!-- 最新资讯组件 - 静态显示 -->
          <LatestNews :limit="5" />

          <!-- 推荐工具组件 - CSS悬浮效果 -->
          <div style="position: sticky; top: 10px; z-index: 20;">
            <RecommendedTools :limit="8" />
          </div>
        </div>
      </div>

      <!-- 底部：推荐内容区域 -->
      <div class="mt-12">
        <!-- 新闻推荐 -->
        <div id="recommended-reading-section">
          <RelatedNewsRecommendation 
            :current-news-id="newsId" 
            :category="news?.category" 
            :limit="6" 
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AINews } from '~/types/news'

// 获取路由参数
const route = useRoute()
const newsId = route.params.id as string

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
  return categoryNames[category] || category
}

// 导入 API 服务
import { staticNewsService } from '~/utils/staticDataService'
import { mockNews } from '~/data/mockNews'

// 导入Analytics服务
import { useAnalytics } from '~/utils/analyticsService'
const analytics = useAnalytics()

// 🔧 移除响应式数据定义，改用computed从统一数据源获取
// const news = ref<AINews | null>(null)
// const relatedNews = ref<AINews[]>([])
// const latestNews = ref<any[]>([])

// 模拟最新资讯数据（作为后备）
const mockLatestNews = [
  {
    id: 2,
    title: 'Google推出Gemini Ultra，挑战ChatGPT地位',
    published_at: '2025-07-27T14:30:00Z',
    view_count: 12800
  },
  {
    id: 3,
    title: 'Meta发布Llama 3，开源大模型再获突破',
    published_at: '2025-07-26T09:15:00Z',
    view_count: 9600
  },
  {
    id: 4,
    title: 'AI绘画工具Midjourney V6版本正式上线',
    published_at: '2025-07-25T16:20:00Z',
    view_count: 5400
  },
  {
    id: 5,
    title: '微软Copilot集成更多Office应用功能',
    published_at: '2025-07-24T11:45:00Z',
    view_count: 3200
  }
]



// 🔧 修复客户端导航数据加载问题 - 使用refreshCookie确保客户端导航时数据刷新
const refreshCookie = useCookie('news-refresh', { default: () => Date.now() })
const { data: newsData, pending, refresh } = await useLazyAsyncData(`news-detail-${newsId}-${refreshCookie.value}`, async () => {
  // 独立获取资讯详情，确保数据结构一致
  let newsDetail = null
  
  // 1. 优先使用静态数据服务获取资讯详情
  try {
    const response = await staticNewsService.getNewsDetail(newsId)
    if (response) {
      newsDetail = response
    }
  } catch (error) {
    console.warn('静态数据服务获取资讯失败，尝试备用方法:', error)
  }
  
  // 2. 如果没有专门文件，从资讯列表获取
  if (!newsDetail) {
    try {
      const listResponse = await staticNewsService.getAllNews()
      if (listResponse && listResponse.success && listResponse.data) {
        newsDetail = listResponse.data.find((n: any) => n.id?.toString() === newsId)
      }
    } catch (error) {
      console.warn('从资讯列表获取失败:', error)
    }
  }
  
  // 3. 从推荐资讯中查找
  if (!newsDetail) {
    try {
      const featuredResponse = await staticNewsService.getFeaturedNews()
      if (featuredResponse && featuredResponse.success && featuredResponse.data) {
        newsDetail = featuredResponse.data.find((n: any) => n.id?.toString() === newsId)
      }
    } catch (error) {
      console.warn('从推荐资讯获取失败:', error)
    }
  }
  
  if (!newsDetail) {
    throw createError({
      statusCode: 404,
      statusMessage: '资讯不存在'
    })
  }
  
  // 🔧 标准化数据结构，确保服务端客户端一致，包含SEO字段
  const standardizedNews = {
    id: Number(newsDetail.id),
    title: String(newsDetail.title || ''),
    description: String(newsDetail.description || newsDetail.summary || ''),
    content: String(newsDetail.content || ''),
    cover_image: String(newsDetail.cover_image || newsDetail.coverImage || newsDetail.image_url || ''),
    category: String(newsDetail.category || ''),
    tags: newsDetail.tags || null,
    author: String(newsDetail.author || ''),
    source_name: String(newsDetail.source_name || newsDetail.sourceName || ''),
    source_url: String(newsDetail.source_url || newsDetail.sourceUrl || ''),
    published_at: String(newsDetail.published_at || newsDetail.publishedAt || newsDetail.created_at || ''),
    updated_at: String(newsDetail.updated_at || newsDetail.updatedAt || ''),
    view_count: Number(newsDetail.view_count || newsDetail.viewCount || 0),
    like_count: Number(newsDetail.like_count || newsDetail.likeCount || 0),
    comment_count: Number(newsDetail.comment_count || newsDetail.commentCount || 0),
    is_featured: Number(newsDetail.is_featured || newsDetail.featured || 0),
    content_type: String(newsDetail.content_type || newsDetail.contentType || ''),
    status: String(newsDetail.status || ''),
    created_at: String(newsDetail.created_at || newsDetail.createdAt || ''),
    // 🔧 添加SEO字段
    seo_keywords: Array.isArray(newsDetail.seo_keywords) ? newsDetail.seo_keywords : [],
    meta_description: String(newsDetail.meta_description || ''),
    seo_title: String(newsDetail.seo_title || ''),
    canonical_url: String(newsDetail.canonical_url || ''),
    // 🔧 添加其他可能需要的字段
    pub_date: String(newsDetail.pub_date || newsDetail.published_at || newsDetail.publishedAt || newsDetail.created_at || '')
  }
  
  // 🔧 独立获取侧边栏数据，确保数据结构一致
  let latestNewsData: any[] = []
  
  try {
    const latestResponse = await $fetch('/api/data/latest-news.json', {
      query: { _t: Date.now() }
    })
    if (latestResponse && Array.isArray(latestResponse.data)) {
      latestNewsData = latestResponse.data.slice(0, 5).map((item: any) => ({
        id: Number(item.id),
        title: String(item.title || ''),
        published_at: String(item.published_at || item.publishedAt || item.created_at || ''),
        view_count: Number(item.view_count || item.viewCount || 0)
      }))
    }
  } catch (error) {
    latestNewsData = []
  }
  
  // 🔧 返回完全标准化的数据结构
  return {
    news: standardizedNews,
    latest: latestNewsData
  }
}, {
  server: true,  // 🔧 服务端渲染
  lazy: true,    // 🔧 启用懒加载，避免阻塞路由切换
  default: () => ({
    news: null,
    latest: []
  })
})

// 🔧 监听路由变化，确保数据刷新
watchEffect(() => {
  if (process.client && route.params.id !== newsId) {
    // 路由参数变化时刷新cookie并重新获取数据
    refreshCookie.value = Date.now()
    refresh()
  }
})

// 🔧 从统一的数据源获取数据 - 添加响应式处理和类型安全
const news = computed(() => {
  const rawNews = newsData.value?.news
  if (!rawNews) return rawNews
  
  // 🔧 确保content字段始终是字符串，防止[object Object]问题
  const safeNews = {
    ...rawNews,
    content: typeof rawNews.content === 'string' 
      ? rawNews.content 
      : rawNews.content?.content || rawNews.content?.data || String(rawNews.content || '')
  }
  
  console.log('📰 news computed: 数据类型检查', {
    hasContent: !!safeNews.content,
    contentType: typeof safeNews.content,
    contentLength: safeNews.content?.length || 0,
    isString: typeof safeNews.content === 'string'
  })
  
  return safeNews
})

const latestNews = computed(() => newsData.value?.latest || [])

// 🔧 客户端导航时强制刷新数据
onMounted(() => {
  // 检查是否是客户端导航（非首次加载）
  if (process.client && !news.value && !pending.value) {
    console.log('🔄 客户端导航检测到数据缺失，强制刷新...')
    refreshCookie.value = Date.now()
    nextTick(() => {
      refresh()
    })
  }
  
  // 🔧 Analytics页面访问跟踪
  const pageTitle = news.value ? `${news.value.title} - AI资讯` : 'AI资讯详情'
  const pageTracker = analytics.trackPageView('news-detail', route.fullPath, pageTitle)
  
  // 自动UTM跟踪
  analytics.autoTrackUTM()
  
  // 页面卸载时停止跟踪
  onUnmounted(() => {
    if (pageTracker && pageTracker.stop) {
      pageTracker.stop()
    }
  })
})

// SEO设置 - 使用 watchEffect 来响应数据变化
watchEffect(() => {
  if (news.value) {
    // 🔧 Analytics跟踪 - 资讯访问记录
    analytics.trackNewsView(String(news.value.id))
    
    // 🔧 使用静态数据中的SEO字段
    const seoTitle = news.value.seo_title || `${news.value.title} - AI资讯 | AIRankBox`
    const metaDesc = news.value.meta_description || news.value.description || news.value.title
    const keywords = Array.isArray(news.value.seo_keywords) ? news.value.seo_keywords.join(', ') : ''
    const canonicalUrl = news.value.canonical_url || `https://airankbox.com/news/${route.params.id}`
    
    useSeoMeta({
      title: seoTitle,
      ogTitle: seoTitle,
      description: metaDesc,
      ogDescription: metaDesc,
      keywords: keywords,
      ogImage: news.value.cover_image || '/images/news-og-image.jpg',
      ogUrl: canonicalUrl,
      ogType: 'article',
      ogSiteName: 'AIRankBox',
      twitterCard: 'summary_large_image',
      twitterTitle: seoTitle,
      twitterDescription: metaDesc,
      twitterImage: news.value.cover_image || '/images/news-og-image.jpg',
      twitterSite: '@AIRankBox',
      articleAuthor: news.value.author ? [news.value.author] : undefined,
      articlePublishedTime: news.value.pub_date || news.value.published_at,
      articleModifiedTime: news.value.updated_at || news.value.pub_date || news.value.published_at,
      articleSection: getCategoryName(news.value.category || ''),
      articleTag: Array.isArray(news.value.seo_keywords) ? news.value.seo_keywords : undefined,
      robots: 'index, follow',
      author: news.value.author || 'AIRankBox',
      viewport: 'width=device-width, initial-scale=1'
    })

    // 结构化数据和canonical链接
    useHead({
      link: [
        {
          rel: 'canonical',
          href: canonicalUrl
        }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            headline: news.value.title,
            description: news.value.description,
            image: news.value.cover_image,
            datePublished: news.value.pub_date || news.value.published_at,
            dateModified: news.value.updated_at || news.value.pub_date || news.value.published_at,
            author: {
              '@type': 'Person',
              name: news.value.author || news.value.source_name || 'AIRankBox',
            },
            publisher: {
              '@type': 'Organization',
              name: 'AIRankBox',
              url: 'https://airankbox.com',
              logo: {
                '@type': 'ImageObject',
                url: 'https://airankbox.com/images/logo.png'
              }
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': canonicalUrl
            }
          })
        }
      ]
    })
  }
})

// 🔧 处理摘要中的内容格式化
import { formatSummary } from '~/utils/contentFormatter'

const processedSummary = computed(() => {
  if (!news.value?.description) return ''
  return formatSummary(news.value.description)
})

// 处理标签，过滤空值和特殊字符
const processedTags = computed(() => {
  if (!news.value?.tags) return []
  
  // 处理JSON格式的tags，如 ["AI资讯","机器之心"]
  if (typeof news.value.tags === 'string' && news.value.tags.startsWith('[')) {
    try {
      return JSON.parse(news.value.tags)
        .map((tag: string) => tag.trim())
        .filter((tag: string) => tag && tag.length > 0)
        .slice(0, 8) // 限制显示标签数量
    } catch (e) {
      console.warn('Failed to parse tags JSON:', news.value.tags)
      return []
    }
  }
  
  // 处理数组格式
  if (Array.isArray(news.value.tags)) {
    return news.value.tags
      .filter(tag => tag && tag.trim().length > 0)
      .slice(0, 8)
  }
  
  // 处理字符串格式
  if (typeof news.value.tags === 'string') {
    return news.value.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag && tag !== '""' && tag !== '[]' && tag.length > 0)
      .slice(0, 8) // 限制显示标签数量
  }
  
  return []
})

// 估算阅读时间
const estimatedReadTime = computed(() => {
  if (!news.value?.content) return 1

  const wordsPerMinute = 200 // 中文阅读速度约200字/分钟
  const textLength = news.value.content.replace(/<[^>]*>/g, '').length
  const readTime = Math.ceil(textLength / wordsPerMinute)

  return Math.max(1, readTime)
})



// 处理图片错误
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/images/default-news.jpg'
}

// 格式化摘要
const formatSummary = (summary: string) => {
  if (!summary) return ''

  // 如果内容已经包含HTML标签，直接返回
  if (/<[a-z][\s\S]*>/i.test(summary)) {
    return summary
  }

  let formatted = summary.trim()

  // 先处理双换行符为段落分隔符
  formatted = formatted.replace(/\n\s*\n/g, '||PARAGRAPH||')

  // 处理单换行符为<br>
  formatted = formatted.replace(/\n/g, '<br>')

  // 将段落分隔符转换为段落标签
  const paragraphs = formatted.split('||PARAGRAPH||').filter((p) => p.trim())

  if (paragraphs.length > 1) {
    formatted = paragraphs.map((p) => `<p class="mb-3">${p.trim()}</p>`).join('')
  } else {
    formatted = paragraphs[0] || formatted
  }

  // 处理【】标记为小标题
  formatted = formatted.replace(
    /【([^】]+)】/g,
    '<strong class="formatted-title text-gray-800 dark:text-gray-200 font-medium block mt-2 mb-1">$1</strong>',
  )

  // 处理以-开头的列表项
  formatted = formatted.replace(/^-\s*(.+)$/gm, '<span class="block">• $1</span>')

  // 处理URL链接
  formatted = formatted.replace(
    /(https?:\/\/[^\s<>"]+)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 underline break-all">链接</a>',
  )

  return formatted
}

// 🔧 修复日期格式化，确保服务端客户端一致
const formatDate = (dateString?: string) => {
  if (!dateString) return ''
  try {
    // 使用 UTC 时间避免时区差异导致的 hydration 不匹配
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return ''
    // 使用固定格式避免本地化差异
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    return `${year}年${month}月${day}日 ${hours}:${minutes}`
  } catch (error) {
    return ''
  }
}

// 🔧 使用专业的开源库处理 Markdown 和 HTML 内容
import { formatContent } from '~/utils/contentFormatter'

const formatNewsContent = (content: any): string => {
  console.log('📰 formatNewsContent: 详细输入分析', {
    type: typeof content,
    isString: typeof content === 'string',
    isObject: typeof content === 'object',
    isArray: Array.isArray(content),
    hasContent: !!content,
    contentPreview: typeof content === 'string' ? content.substring(0, 100) + '...' : content,
    keys: typeof content === 'object' && content !== null ? Object.keys(content) : 'N/A'
  })
  
  if (!content) {
    console.warn('⚠️ formatNewsContent: 内容为空')
    return ''
  }
  
  // 🔧 确保传递给formatContent的是正确类型
  const result = formatContent(content, 'auto')
  
  console.log('📰 formatNewsContent: 格式化完成', {
    outputType: typeof result,
    outputLength: result.length,
    outputPreview: result.substring(0, 200) + '...'
  })
  
  return result
}

// 格式化数字
const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}

// 按标签搜索
const searchByTag = (tag: string) => {
  navigateTo(`/search/news?tag=${encodeURIComponent(tag)}`)
}
// 资讯点赞处理
const isLiking = ref(false)
const isLiked = ref(false)
const showHeartAnimation = ref(false)

// 显示的点赞数量
const displayLikeCount = computed(() => {
  return news.value?.like_count || 0
})

const handleNewsLike = async () => {
  if (news.value && !isLiking.value) {
    isLiking.value = true
    
    // 触发红心动画
    showHeartAnimation.value = true
    
    // 跟踪点赞事件
    analytics.trackNewsLike(String(news.value.id))
    
    // 切换点赞状态
    isLiked.value = !isLiked.value
    
    // 模拟点赞数增加/减少（实际项目中应该调用API）
    if (news.value.like_count !== undefined) {
      if (isLiked.value) {
        news.value.like_count += 1
      } else {
        news.value.like_count = Math.max(0, news.value.like_count - 1)
      }
    }
    
    // 重置动画状态
    setTimeout(() => {
      showHeartAnimation.value = false
      isLiking.value = false
    }, 1000)
  }
}

// 分享文章
const shareArticle = async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: news.value?.title,
        text: news.value?.description,
        url: window.location.href,
      })
    } catch (error) {
      console.log('分享取消或失败')
    }
  } else {
    // 复制到剪贴板
    await navigator.clipboard.writeText(window.location.href)
    // 这里可以显示一个提示消息
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.prose {
  color: inherit;
}

.prose h1,
.prose h2,
.prose h3,
.prose h4,
.prose h5,
.prose h6 {
  color: inherit;
}

.prose a {
  color: #3b82f6;
  text-decoration: underline;
}

.prose a:hover {
  color: #1d4ed8;
}

.dark .prose a {
  color: #60a5fa;
}

.dark .prose a:hover {
  color: #93c5fd;
}

/* 格式化标题样式 */
:deep(.formatted-title) {
  word-wrap: break-word;
  word-break: break-all;
  white-space: normal;
  line-height: 1.6;
  text-indent: 0;
}

/* 通用强调文本换行支持 */
:deep(strong) {
  word-wrap: break-word;
  word-break: break-all;
  white-space: normal;
  line-height: 1.6;
}

/* 点赞按钮动画效果 */
.like-button {
  position: relative;
  overflow: hidden;
}

.like-button::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: radial-gradient(circle, rgba(239, 68, 68, 0.3) 0%, transparent 70%);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: all 0.6s ease;
  pointer-events: none;
}

.like-button.liked::before {
  width: 200px;
  height: 200px;
  opacity: 0;
}

/* 心形图标动画 */
.heart-icon {
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.heart-icon.liked {
  animation: heartBeat 0.8s ease-in-out;
}

@keyframes heartBeat {
  0% { transform: scale(1); }
  14% { transform: scale(1.3); }
  28% { transform: scale(1); }
  42% { transform: scale(1.2); }
  70% { transform: scale(1); }
}

/* 点赞数字动画 */
.like-count {
  transition: all 0.3s ease;
}

.like-count.updated {
  animation: countUp 0.5s ease-out;
}

@keyframes countUp {
  0% { transform: translateY(10px); opacity: 0; }
  50% { transform: translateY(-5px); opacity: 1; }
  100% { transform: translateY(0); opacity: 1; }
}

/* 资讯内容样式 - 现代化增强版 */
.news-content {
  @apply prose prose-lg max-w-none;
  line-height: 1.8;
}

/* 标题样式 - 现代化层次设计 */
.news-content :deep(h1) {
  @apply text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-8 pb-4 leading-tight;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  border-bottom: 2px solid #e5e7eb;
  position: relative;
  
  border-image: linear-gradient(135deg, #3bd2ad, #3f90ec) 1;
  padding-left: 1rem;
}

.news-content :deep(h1)::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, #3bd2ad, #3f90ec);
  border-radius: 1px;
}

.news-content :deep(h2) {
  @apply text-2xl font-semibold text-gray-900 dark:text-white mt-10 mb-6 leading-tight;
  position: relative;
  padding-left: 2rem;
  
  border-image: linear-gradient(135deg, #3bd2ad, #3f90ec) 1;
}

.news-content :deep(h2)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 6px;
  height: 2rem;
  background: linear-gradient(135deg, #3bd2ad, #3f90ec);
  border-radius: 3px;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.news-content :deep(h2):hover::before {
  opacity: 1;
}

.news-content :deep(h3) {
  @apply text-xl font-medium text-gray-800 dark:text-gray-200 mt-8 mb-4;
  position: relative;
  padding-left: 1.5rem;
  
  border-image: linear-gradient(135deg, #3bd2ad, #3f90ec) 1;
}

.news-content :deep(h3)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 1.5rem;
  background: linear-gradient(135deg, #3bd2ad, #3f90ec);
  border-radius: 2px;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.news-content :deep(h4) {
  @apply text-lg font-medium text-gray-700 dark:text-gray-300 mt-6 mb-3;
  position: relative;
  padding-left: 1rem;
  
  border-image: linear-gradient(135deg, #3bd2ad, #3f90ec) 1;
}

.news-content :deep(h4)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 2px;
  height: 1.25rem;
  background: linear-gradient(135deg, #3bd2ad, #3f90ec);
  border-radius: 1px;
}

.news-content :deep(h5) {
  @apply text-base font-medium text-gray-600 dark:text-gray-400 mt-5 mb-2;
}

.news-content :deep(h6) {
  @apply text-sm font-medium text-gray-500 dark:text-gray-500 mt-4 mb-1;
}

/* 段落样式 - 增强可读性 */
.news-content :deep(p) {
  @apply text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-base;
  text-align: justify;
  word-spacing: 0.1em;
  letter-spacing: 0.02em;
}

.news-content :deep(p)::selection {
  @apply bg-blue-100 dark:bg-blue-900/30;
}

/* 列表样式 - 现代化设计 */
.news-content :deep(ul) {
  @apply list-none space-y-3 mb-8 pl-0;
}

.news-content :deep(ol) {
  @apply list-none space-y-3 mb-8 pl-0;
}

.news-content :deep(li) {
  @apply text-gray-700 dark:text-gray-300 leading-relaxed;
  position: relative;
  padding-left: 2rem;
}

.news-content :deep(ul li)::before {
  content: '';
  position: absolute;
  left: 0.5rem;
  top: 0.75rem;
  width: 0.625rem;
  height: 0.625rem;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.3);
}

.news-content :deep(ol) {
  counter-reset: list-counter;
}

.news-content :deep(ol li) {
  counter-increment: list-counter;
}

.news-content :deep(ol li)::before {
  content: counter(list-counter);
  position: absolute;
  left: 0;
  top: 0.125rem;
  width: 1.5rem;
  height: 1.5rem;
  background: linear-gradient(135deg, #10b981, #3b82f6);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.3);
}

/* 链接样式 - 增强交互体验 */
.news-content :deep(a) {
  @apply text-blue-600 dark:text-blue-400 font-medium break-words;
  text-decoration: none;
  border-bottom: 1px solid transparent;
  padding: 0.125rem 0.25rem;
  border-radius: 0.25rem;
  transition: all 0.2s ease;
  position: relative;
}

.news-content :deep(a)::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #3b82f6, #8b5cf6);
  transition: width 0.3s ease;
}

.news-content :deep(a):hover {
  @apply text-blue-800 dark:text-blue-300 bg-blue-50/50 dark:bg-blue-900/20;
  transform: translateY(-1px);
}

.news-content :deep(a):hover::before {
  width: 100%;
}

/* 强调文本样式 - 突出显示 */
.news-content :deep(strong) {
  @apply font-bold text-gray-900 dark:text-white;
  background: linear-gradient(135deg, #fef3c7, #fde68a);
  padding: 0.125rem 0.375rem;
  border-radius: 0.375rem;
  border-left: 3px solid #f59e0b;
  box-shadow: 0 1px 3px rgba(245, 158, 11, 0.2);
  position: relative;
}

.dark .news-content :deep(strong) {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(217, 119, 6, 0.2));
  border-left-color: #d97706;
}

.news-content :deep(em) {
  @apply italic text-gray-800 dark:text-gray-200 font-medium;
  background: rgba(156, 163, 175, 0.1);
  padding: 0.125rem 0.25rem;
  border-radius: 0.25rem;
}

.news-content :deep(del) {
  @apply line-through text-gray-500 dark:text-gray-400;
  opacity: 0.75;
  background: rgba(239, 68, 68, 0.1);
  padding: 0.125rem 0.25rem;
  border-radius: 0.25rem;
}

/* 代码样式 - 专业展示 */
.news-content :deep(code) {
  @apply text-red-600 dark:text-red-400 text-sm font-mono;
  background: linear-gradient(135deg, #f9fafb, #f3f4f6);
  padding: 0.25rem 0.5rem;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.2s ease;
}

.news-content :deep(code):hover {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.dark .news-content :deep(code) {
  background: linear-gradient(135deg, #1f2937, #111827);
  border-color: #374151;
}

/* 代码块样式 - Terminal风格 */
.news-content :deep(pre) {
  @apply border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden mb-8 shadow-lg;
  background: linear-gradient(135deg, #f9fafb, #f3f4f6);
  position: relative;
}

.dark .news-content :deep(pre) {
  background: linear-gradient(135deg, #1f2937, #111827);
}

.news-content :deep(pre)::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5rem;
  background: linear-gradient(135deg, #e5e7eb, #d1d5db);
  border-bottom: 1px solid #d1d5db;
}

.dark .news-content :deep(pre)::before {
  background: linear-gradient(135deg, #374151, #4b5563);
  border-bottom-color: #4b5563;
}

.news-content :deep(pre code) {
  @apply bg-transparent border-0 p-6 text-gray-800 dark:text-gray-200 block mt-8;
  box-shadow: none;
  border-radius: 0;
  font-size: 0.875rem;
  line-height: 1.6;
}

/* 引用块样式 - 优雅设计 */
.news-content :deep(blockquote) {
  @apply my-8 rounded-r-xl shadow-lg;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05));
  
  border-image: linear-gradient(135deg, #3b82f6, #8b5cf6) 1;
  padding: 1.5rem 2rem;
  position: relative;
  backdrop-filter: blur(10px);
}

.dark .news-content :deep(blockquote) {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1));
}

.news-content :deep(blockquote)::before {
  content: '"';
  position: absolute;
  top: -0.5rem;
  left: 0.5rem;
  font-size: 4rem;
  color: rgba(59, 130, 246, 0.3);
  font-family: serif;
  line-height: 1;
}

.news-content :deep(blockquote p) {
  @apply italic text-gray-800 dark:text-gray-200 mb-0;
  font-size: 1.1rem;
}

/* 图片样式 - 现代化展示 */
.news-content :deep(img) {
  @apply max-w-full h-auto mx-auto border border-gray-200 dark:border-gray-700 my-8;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  cursor: pointer;
}

.news-content :deep(img):hover {
  transform: scale(1.02) rotate(0.5deg);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

/* 分割线样式 - 优雅分割 */
.news-content :deep(hr) {
  @apply my-12 border-0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #d1d5db, transparent);
  position: relative;
}

.news-content :deep(hr)::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 0.5rem;
  height: 0.5rem;
  background: #9ca3af;
  border-radius: 50%;
}

/* 表格样式 - 现代化数据展示 */
.news-content :deep(table) {
  @apply w-full my-8 rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-800;
  border-collapse: separate;
  border-spacing: 0;
}

.news-content :deep(thead) {
  background: linear-gradient(135deg, #f9fafb, #f3f4f6);
}

.dark .news-content :deep(thead) {
  background: linear-gradient(135deg, #374151, #4b5563);
}

.news-content :deep(th) {
  @apply px-6 py-4 text-left font-semibold text-gray-900 dark:text-white text-sm uppercase tracking-wider;
  border-bottom: 2px solid #e5e7eb;
}

.dark .news-content :deep(th) {
  border-bottom-color: #4b5563;
}

.news-content :deep(td) {
  @apply px-6 py-4 text-gray-700 dark:text-gray-300;
  border-bottom: 1px solid #f3f4f6;
  transition: background-color 0.2s ease;
}

.dark .news-content :deep(td) {
  border-bottom-color: #374151;
}

.news-content :deep(tr):hover td {
  @apply bg-gray-50 dark:bg-gray-700/50;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .news-content :deep(h1) {
    @apply text-2xl mt-8 mb-6;
  }
  
  .news-content :deep(h2) {
    @apply text-xl mt-6 mb-4;
  }
  
  .news-content :deep(h3) {
    @apply text-lg mt-5 mb-3;
  }
  
  .news-content :deep(pre) {
    @apply mx-0;
  }
  
  .news-content :deep(pre code) {
    @apply p-4 text-sm;
  }
  
  .news-content :deep(blockquote) {
    @apply px-4 py-4 my-6;
  }
  
  .news-content :deep(table) {
    @apply text-sm;
  }
  
  .news-content :deep(th),
  .news-content :deep(td) {
    @apply px-3 py-2;
  }
}

/* 打印样式 */
@media print {
  .news-content :deep(*) {
    @apply text-black bg-white;
    box-shadow: none !important;
    border-color: #000 !important;
  }
  
  .news-content :deep(a) {
    @apply text-blue-800 underline;
  }
  
  .news-content :deep(a):after {
    content: " (" attr(href) ")";
    @apply text-xs text-gray-600;
  }
  
  .news-content :deep(img) {
    transform: none !important;
  }
}

/* 滚动条美化 */
.news-content :deep(pre)::-webkit-scrollbar {
  height: 8px;
}

.news-content :deep(pre)::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 4px;
}

.news-content :deep(pre)::-webkit-scrollbar-thumb {
  background: linear-gradient(90deg, #cbd5e1, #94a3b8);
  border-radius: 4px;
}

.news-content :deep(pre)::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(90deg, #94a3b8, #64748b);
}
</style>
