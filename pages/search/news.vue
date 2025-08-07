<template>
  <div class="search-news-page">
    <!-- 资讯首页风格的搜索区域 -->
    <div class="container mx-auto px-4">
      <SearchHero
        background-image="/images/search_news.png"
        title="AI资讯搜索"
        description="搜索和发现最新的AI行业动态和技术资讯"
        placeholder="搜索AI资讯、新闻..."
        v-model:search-query="searchInput"
        @search="performSearch"
        :show-ads="false"
      />
    </div>

    <!-- 主要内容区域 -->
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- 左侧：筛选面板 -->
        <div class="lg:col-span-1">
          <!-- 广告栏 -->
          <div class="bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl p-6 text-white mb-6">
            <h3 class="text-lg font-bold mb-2">发现最新AI资讯</h3>
            <p class="text-sm text-purple-100 mb-4">第一时间获取AI行业动态</p>
            <button class="bg-white text-purple-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-50 transition-colors">
              立即了解
            </button>
          </div>

          <!-- 热门标签 -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">热门标签</h3>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="tag in popularTags"
                :key="tag.name"
                @click="filterByTag(tag.name)"
                :class="[
                  'px-3 py-1 text-xs rounded-full transition-colors',
                  selectedTag === tag.name ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                ]"
              >
                {{ tag.name }} ({{ tag.count }})
              </button>
            </div>
          </div>

          <!-- 推荐工具组件 -->
          <RecommendedTools :limit="8" />
        </div>

        <!-- 右侧：搜索结果 -->
        <div class="lg:col-span-3">
          <div v-if="pending" class="space-y-6">
            <LoadingSpinner v-for="i in 5" :key="i" type="pulse" size="lg" />
          </div>

          <div v-else-if="filteredNews.length === 0" class="text-center py-16">
            <svg class="w-24 h-24 text-gray-300 mx-auto mb-6" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
            </svg>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">未找到相关资讯</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6">
              换个关键词试试，或查看最新资讯
            </p>
            <button
              @click="clearFilters"
              class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              清除筛选条件
            </button>
          </div>

          <div v-else>
            <!-- 搜索结果头部 -->
            <div class="flex items-center justify-between mb-6">
              <div class="flex items-center gap-4">
                <h2 class="text-xl font-bold text-gray-900 dark:text-white">搜索结果</h2>
                <div class="text-sm text-gray-600 dark:text-gray-400">
                  <span v-if="searchQuery">关键词: "{{ searchQuery }}" - </span>
                  找到 {{ filteredNews.length }} 篇资讯
                </div>
              </div>
              
              <!-- 简化的排序下拉菜单 -->
              <div class="relative">
                <button
                  @click="showSortDropdown = !showSortDropdown"
                  class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"/>
                  </svg>
                  {{ sortOptions.find(opt => opt.value === sortBy)?.label || '排序' }}
                  <svg
                    :class="['w-4 h-4 transition-transform', showSortDropdown ? 'transform rotate-180' : '']"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
                
                <!-- 排序下拉菜单 -->
                <div
                  v-show="showSortDropdown"
                  class="absolute right-0 z-10 mt-1 w-48 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg"
                >
                  <button
                    v-for="option in sortOptions"
                    :key="option.value"
                    @click="changeSortOrder(option.value)"
                    :class="[
                      'w-full px-4 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors border-b border-gray-100 dark:border-gray-600 last:border-b-0',
                      sortBy === option.value ? 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
                    ]"
                  >
                    {{ option.label }}
                  </button>
                </div>
              </div>
            </div>

            <!-- 资讯列表 -->
            <div class="space-y-6">
              <article
                v-for="news in sortedNews"
                :key="news.id"
                class="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden cursor-pointer group hover:border-blue-500 dark:hover:border-blue-400"
                @click="goToNews(news)"
              >
                <div class="flex p-6">
                  <!-- 左侧内容 -->
                  <div class="flex-1 min-w-0 pr-6">
                    <!-- 分类和精选标识 -->
                    <div class="flex items-center gap-2 mb-3">
                      <span class="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-medium rounded-full">
                        {{ getCategoryName(news.category || '') }}
                      </span>
                      <span v-if="news.is_featured" class="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs font-medium rounded-full flex items-center gap-1">
                        <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                        精选
                      </span>
                    </div>

                    <!-- 标题 -->
                    <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {{ news.title }}
                    </h3>

                    <!-- 摘要 -->
                    <div class="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3 leading-relaxed" v-html="processedSummary(news.description)"></div>

                    <!-- 底部元信息 -->
                    <div class="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
                      <!-- 来源 -->
                      <div v-if="news.source_name" class="flex items-center gap-1">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
                        </svg>
                        <span class="truncate max-w-24">{{ news.source_name }}</span>
                      </div>
                      
                      <!-- 作者 -->
                      <div v-if="news.author" class="flex items-center gap-1">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                        </svg>
                        <span class="truncate max-w-20">{{ news.author }}</span>
                      </div>
                      
                      <!-- 发布时间 -->
                      <div class="flex items-center gap-1">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <span>{{ formatDate(news.published_at) }}</span>
                      </div>

                      <!-- 统计信息 -->
                      <div class="flex items-center gap-3 ml-auto">
                        <span v-if="news.view_count" class="flex items-center gap-1">
                          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                          </svg>
                          {{ formatNumber(news.view_count) }}
                        </span>
                        <span v-if="news.like_count" class="flex items-center gap-1">
                          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                          </svg>
                          {{ formatNumber(news.like_count) }}
                        </span>
                      </div>
                    </div>

                    <!-- 标签 -->
                    <div v-if="getProcessedTags(news.tags).length > 0" class="flex flex-wrap gap-1">
                      <span
                        v-for="tag in getProcessedTags(news.tags).slice(0, 4)"
                        :key="tag"
                        class="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                        @click.stop="filterByTag(tag)"
                      >
                        {{ tag }}
                      </span>
                    </div>
                  </div>

                  <!-- 右侧缩略图 -->
                  <div v-if="news.cover_image" class="flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                    <img
                      :src="news.cover_image"
                      :alt="news.title"
                      class="w-full h-full object-cover"
                      @error="handleImageError"
                    />
                  </div>
                </div>
              </article>
            </div>

            <!-- 分页控制 -->
            <div v-if="totalPages > 1" class="flex justify-center mt-12">
              <div class="flex space-x-2">
                <button
                  v-for="page in visiblePages"
                  :key="page"
                  @click="goToPage(page)"
                  :class="[
                    'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                    currentPage === page
                      ? 'bg-green-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  ]"
                >
                  {{ page }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 推荐阅读组件 -->
    <RecommendedReading 
      :limit="6" 
      :excludeIds="filteredNews.map(news => news.id)"
      :category="selectedCategory"
      :tags="selectedTag ? [selectedTag] : []"
    />
  </div>
</template>

<script setup lang="ts">
import type { AINews } from '~/types/news'
import { staticNewsService } from '~/utils/staticDataService'

// 页面元数据
definePageMeta({
  title: 'AI资讯搜索',
  description: '搜索AI相关资讯，按分类和标签筛选，快速找到您感兴趣的AI新闻和文章。'
})

// 获取URL参数
const route = useRoute()
const router = useRouter()

// 响应式数据
const allNews = ref<AINews[]>([])
const searchQuery = ref('')
const searchInput = ref('')
const selectedCategory = ref('')
const selectedTag = ref('')
const sortBy = ref('relevance')
const showSortDropdown = ref(false)
const currentPage = ref(1)
const itemsPerPage = 10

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

// 排序选项
const sortOptions = [
  { value: 'relevance', label: '相关度' },
  { value: 'date', label: '发布时间' },
  { value: 'views', label: '浏览量高到低' },
  { value: 'likes', label: '点赞数高到低' }
]

// 点击外部关闭下拉菜单
const closeDropdown = (event: Event) => {
  const target = event.target as HTMLElement
  if (!target.closest('.relative')) {
    showSortDropdown.value = false
  }
}

// 初始化搜索参数
onMounted(() => {
  searchQuery.value = (route.query.q as string) || ''
  searchInput.value = searchQuery.value
  selectedCategory.value = (route.query.category as string) || ''
  selectedTag.value = (route.query.tag as string) || ''
  sortBy.value = (route.query.sort as string) || 'relevance'
  
  // 添加全局点击事件监听
  document.addEventListener('click', closeDropdown)
})

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown)
})

// 获取所有资讯数据
const { pending } = await useLazyAsyncData('search-news', async () => {
  try {
    const newsResponse = await staticNewsService.getAllNews()
    if (newsResponse.success && newsResponse.data) {
      allNews.value = newsResponse.data
      return newsResponse.data
    }
    return []
  } catch (error) {
    console.error('获取资讯数据失败:', error)
    return []
  }
})

// 计算可用分类
const availableCategories = computed(() => {
  const categoryCounts = allNews.value.reduce((acc: any, news: AINews) => {
    if (news.category) {
      acc[news.category] = (acc[news.category] || 0) + 1
    }
    return acc
  }, {})

  return Object.entries(categoryCounts)
    .map(([code, count]) => ({
      code,
      name: getCategoryName(code),
      count
    }))
    .sort((a, b) => b.count - a.count)
})

// 计算热门标签
const popularTags = computed(() => {
  const tagCounts: Record<string, number> = {}
  
  allNews.value.forEach(news => {
    if (news.tags) {
      const tags = getProcessedTags(news.tags)
      tags.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1
      })
    }
  })

  return Object.entries(tagCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 20)
})

// 过滤资讯
const filteredNews = computed(() => {
  let news = allNews.value

  // 按搜索关键词过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    news = news.filter(item => 
      item.title.toLowerCase().includes(query) ||
      (item.description && item.description.toLowerCase().includes(query)) ||
      (item.tags && getProcessedTags(item.tags).some(tag => tag.toLowerCase().includes(query)))
    )
  }

  // 按分类过滤
  if (selectedCategory.value) {
    news = news.filter(item => item.category === selectedCategory.value)
  }

  // 按标签过滤
  if (selectedTag.value) {
    news = news.filter(item => 
      item.tags && getProcessedTags(item.tags).includes(selectedTag.value)
    )
  }

  return news
})

// 排序资讯
const sortedNews = computed(() => {
  let news = [...filteredNews.value]
  
  switch (sortBy.value) {
    case 'date':
      news.sort((a, b) => new Date(b.published_at || '').getTime() - new Date(a.published_at || '').getTime())
      break
    case 'views':
      news.sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
      break
    case 'likes':
      news.sort((a, b) => (b.like_count || 0) - (a.like_count || 0))
      break
    case 'relevance':
    default:
      // 相关度排序 - 如果有搜索词，按匹配度排序
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        news.sort((a, b) => {
          const aScore = (a.title.toLowerCase().includes(query) ? 2 : 0) +
                         (a.description?.toLowerCase().includes(query) ? 1 : 0)
          const bScore = (b.title.toLowerCase().includes(query) ? 2 : 0) +
                         (b.description?.toLowerCase().includes(query) ? 1 : 0)
          return bScore - aScore
        })
      } else {
        // 没有搜索词时，按发布时间排序
        news.sort((a, b) => new Date(b.published_at || '').getTime() - new Date(a.published_at || '').getTime())
      }
      break
  }
  
  // 分页
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return news.slice(start, end)
})

// 分页计算
const totalPages = computed(() => Math.ceil(filteredNews.value.length / itemsPerPage))
const visiblePages = computed(() => {
  const current = currentPage.value
  const total = totalPages.value
  const range = 2

  let start = Math.max(1, current - range)
  let end = Math.min(total, current + range)

  if (end - start < range * 2) {
    if (start === 1) {
      end = Math.min(total, start + range * 2)
    } else {
      start = Math.max(1, end - range * 2)
    }
  }

  const pages = []
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

// 工具方法
const getProcessedTags = (tags?: string) => {
  if (!tags) return []
  
  // 处理JSON格式的tags，如 ["AI资讯","机器之心"]
  if (typeof tags === 'string' && tags.startsWith('[')) {
    try {
      return JSON.parse(tags).map((tag: string) => tag.trim()).filter((tag: string) => tag && tag.length > 0)
    } catch (e) {
      console.warn('Failed to parse tags JSON:', tags)
      return []
    }
  }
  
  // 处理字符串格式
  return tags
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag && tag !== '""' && tag !== '[]' && tag.length > 0)
}

const processedSummary = (summary?: string) => {
  if (!summary) return ''
  return summary.length > 200 ? summary.substring(0, 200) + '...' : summary
}

// 方法
const performSearch = () => {
  searchQuery.value = searchInput.value
  currentPage.value = 1
  updateURL()
}

const filterByCategory = (category: string) => {
  selectedCategory.value = category
  currentPage.value = 1
  updateURL()
}

const filterByTag = (tag: string) => {
  selectedTag.value = selectedTag.value === tag ? '' : tag
  currentPage.value = 1
  updateURL()
}

const changeSortOrder = (order: string) => {
  sortBy.value = order
  showSortDropdown.value = false
  currentPage.value = 1
  updateURL()
}

const goToPage = (page: number) => {
  currentPage.value = page
  updateURL()
}

const clearFilters = () => {
  searchQuery.value = ''
  searchInput.value = ''
  selectedCategory.value = ''
  selectedTag.value = ''
  sortBy.value = 'relevance'
  currentPage.value = 1
  updateURL()
}

const updateURL = () => {
  const query: any = {}
  if (searchQuery.value) query.q = searchQuery.value
  if (selectedCategory.value) query.category = selectedCategory.value
  if (selectedTag.value) query.tag = selectedTag.value
  if (sortBy.value !== 'relevance') query.sort = sortBy.value
  if (currentPage.value > 1) query.page = currentPage.value

  router.push({
    path: '/search/news',
    query
  })
}

const goToNews = (news: AINews) => {
  navigateTo(`/news/${news.id}`)
}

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

// SEO设置
useSeoMeta({
  title: searchQuery.value ? `"${searchQuery.value}" - AI资讯搜索结果` : 'AI资讯搜索',
  description: 'AI工具箱提供AI资讯搜索功能，帮您快速找到感兴趣的AI新闻和文章，支持按分类和标签筛选。',
  ogTitle: searchQuery.value ? `"${searchQuery.value}" - AI资讯搜索结果` : 'AI资讯搜索',
  ogDescription: 'AI工具箱提供AI资讯搜索功能，帮您快速找到感兴趣的AI新闻和文章，支持按分类和标签筛选。'
})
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