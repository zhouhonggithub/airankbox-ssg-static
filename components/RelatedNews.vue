<template>
  <div class="related-news-section">
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
        <svg class="w-6 h-6 mr-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/>
        </svg>
        相关资讯
      </h2>
      <p class="text-gray-600 dark:text-gray-400 mt-2">了解更多AI行业动态和技术资讯</p>
    </div>

  

    <div v-if="pending" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <LoadingSpinner v-for="i in limit" :key="i" type="pulse" size="lg" />
    </div>

    <div v-else-if="!news || news.length === 0" class="text-center py-12">
      <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
      </svg>
      <p class="text-gray-500 text-lg">暂无相关资讯</p>
      <!-- 🔍 调试信息 -->
      <div class="mt-4 text-xs text-gray-400 bg-red-50 dark:bg-red-900 p-2 rounded">
        📰 RelatedNews: 数据为空或加载失败<br>
        news.length: {{ news?.length || 0 }}<br>
        pending: {{ pending }}
      </div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <article
        v-for="article in news"
        :key="article.id"
        class="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-200 overflow-hidden cursor-pointer group"
        @click="goToNews(article)"
      >
        <!-- 缩略图 -->
        <div class="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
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
          
          <!-- 阅读量和时间标签 -->
          <div class="absolute bottom-2 left-2 flex items-center space-x-2">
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
        <div class="p-4">
          <h3 class="font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
            {{ article.title }}
          </h3>
          
          <p v-if="article.summary" class="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-3">
            {{ article.summary }}
          </p>

          <!-- 标签 -->
          <div v-if="article.tags && article.tags.length > 0" class="flex flex-wrap gap-1 mb-3">
            <span
              v-for="tag in article.tags.slice(0, 3)"
              :key="tag"
              class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-md"
            >
              {{ tag }}
            </span>
          </div>

          <!-- 发布时间 -->
          <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>{{ formatDate(article.published_at || article.createdAt) }}</span>
            <svg class="w-4 h-4 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </div>
        </div>
      </article>
    </div>

    <!-- 查看更多 -->
    <div v-if="news && news.length > 0" class="text-center mt-8">
      <NuxtLink
        to="/news"
        class="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
      >
        查看更多资讯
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
  toolId?: string  // 工具ID，用于筛选相关资讯
  limit?: number   // 显示数量限制
  category?: string // 分类筛选
}

const props = withDefaults(defineProps<Props>(), {
  limit: 6,
  category: ''
})

// 导入服务
import { staticNewsService } from '~/utils/staticDataService'

// 🔧 修复：使用 useLazyAsyncData 返回的数据，不再手动管理 ref
// const news = ref<any[]>([])

// 🔧 从 useLazyAsyncData 获取数据
const news = computed(() => {
  const result = data.value || []
  console.log('📰 RelatedNews: computed news 计算结果:', {
    resultLength: result.length,
    pending: pending.value,
    hasData: !!data.value,
    isClient: process.client,
    isServer: process.server,
    // 🔍 检查是否是内联数据（静态预渲染）
    isInlineData: process.client && !!data.value && result.length > 0
  })
  return result
})

console.log('📰 RelatedNews: 组件初始化')

// 🔧 修复：使用工具静态数据中的related_news字段
const { data, pending } = await useLazyAsyncData('related-news', async () => {
  console.log('📰 RelatedNews: 开始获取静态related_news数据...', {
    toolId: props.toolId,
    limit: props.limit
  })
  
  try {
    if (!props.toolId) {
      console.warn('📰 RelatedNews: 没有toolId，使用推荐资讯作为后备')
      
      // 如果没有toolId，使用推荐资讯作为后备
      const response = await staticNewsService.getFeaturedNews()
      if (response && Array.isArray(response.data)) {
        return response.data.slice(0, props.limit).map((item: any) => ({
          id: Number(item.id),
          title: String(item.title || ''),
          summary: String(item.summary || item.description || ''),
          imageUrl: String(item.image_url || item.imageUrl || item.cover || ''),
          published_at: String(item.published_at || item.publishedAt || item.created_at || ''),
          createdAt: String(item.created_at || item.createdAt || ''),
          view_count: Number(item.view_count || item.viewCount || 0),
          tags: []
        }))
      }
      return []
    }

    // 🔧 使用智能数据获取服务（已包含环境检测）
    console.log('📰 RelatedNews: 准备获取工具详情数据...', {
      toolId: props.toolId,
      currentEnv: process.env.NODE_ENV,
      isDev: process.dev,
      isClient: process.client,
      isServer: process.server,
      currentURL: typeof window !== 'undefined' ? window.location.href : 'server-side'
    })
    
    const toolResponse = await staticToolsService.getToolDetail(props.toolId)
    
    console.log('📰 RelatedNews: 工具详情API响应检查:', {
      hasResponse: !!toolResponse,
      hasData: !!(toolResponse && toolResponse.data),
      hasRelatedNews: !!(toolResponse?.data?.related_news),
      relatedNewsCount: toolResponse?.data?.related_news?.length || 0,
      responseKeys: toolResponse ? Object.keys(toolResponse) : [],
      dataKeys: toolResponse?.data ? Object.keys(toolResponse.data) : []
    })
    
    // 🔍 详细数据源追踪 - 尝试手动验证数据文件存在性
    try {
      const testPaths = [
        `/data/tools/${props.toolId}.json`,
        `/api/data/tools/${props.toolId}.json`
      ]
      
      for (const testPath of testPaths) {
        try {
          const testResponse = await $fetch(testPath)
          console.log(`✅ RelatedNews: 数据源验证成功 - ${testPath}`, {
            hasData: !!testResponse,
            hasToolData: !!(testResponse?.data),
            hasRelatedNews: !!(testResponse?.data?.related_news),
            relatedNewsCount: testResponse?.data?.related_news?.length || 0,
            fileStructure: {
              topLevel: testResponse ? Object.keys(testResponse) : [],
              dataLevel: testResponse?.data ? Object.keys(testResponse.data) : []
            }
          })
          break
        } catch (pathError) {
          console.warn(`❌ RelatedNews: 数据源验证失败 - ${testPath}:`, pathError.message)
        }
      }
    } catch (verifyError) {
      console.error('📰 RelatedNews: 数据源验证过程失败:', verifyError)
    }
    
    if (toolResponse && toolResponse.data && Array.isArray(toolResponse.data.related_news)) {
      console.log('📰 RelatedNews: 使用静态related_news数据')
      
      const relatedNews = toolResponse.data.related_news
      console.log('📰 RelatedNews: 静态相关资讯数据:', {
        count: relatedNews.length,
        firstNews: relatedNews[0]
      })

      // 处理静态相关资讯数据，确保格式统一
      const processedNews = relatedNews.slice(0, props.limit).map((item: any) => ({
        id: Number(item.id),
        title: String(item.title || ''),
        summary: String(item.summary || item.description || ''),
        imageUrl: String(item.image_url || item.imageUrl || item.cover_image || ''),
        published_at: String(item.published_at || item.publishedAt || item.created_at || ''),
        createdAt: String(item.created_at || item.createdAt || ''),
        view_count: Number(item.view_count || item.viewCount || 0),
        tags: (() => {
          if (!item.tags) return []
          
          // 处理JSON格式的tags
          if (typeof item.tags === 'string' && item.tags.startsWith('[')) {
            try {
              return JSON.parse(item.tags)
                .map((tag: string) => String(tag).trim())
                .filter((tag: string) => tag && tag.length > 0)
            } catch (e) {
              return []
            }
          }
          
          // 处理数组格式
          if (Array.isArray(item.tags)) {
            return item.tags
              .map((tag: any) => String(tag).trim())
              .filter(t => t && t !== '""' && t !== '[]')
          }
          
          // 处理字符串格式
          if (typeof item.tags === 'string') {
            return item.tags
              .split(',')
              .map(t => String(t).trim())
              .filter(t => t && t !== '""' && t !== '[]')
          }
          
          return []
        })()
      }))

      console.log('📰 RelatedNews: 数据处理完成，返回', processedNews.length, '条相关资讯')
      return processedNews
    } else {
      console.warn('📰 RelatedNews: 当前工具没有related_news数据，使用推荐资讯作为后备')
      
      // 如果没有相关资讯，使用推荐资讯作为后备
      const response = await staticNewsService.getFeaturedNews()
      if (response && Array.isArray(response.data)) {
        return response.data.slice(0, props.limit).map((item: any) => ({
          id: Number(item.id),
          title: String(item.title || ''),
          summary: String(item.summary || item.description || ''),
          imageUrl: String(item.image_url || item.imageUrl || item.cover || ''),
          published_at: String(item.published_at || item.publishedAt || item.created_at || ''),
          createdAt: String(item.created_at || item.createdAt || ''),
          view_count: Number(item.view_count || item.viewCount || 0),
          tags: []
        }))
      }
      return []
    }
  } catch (error) {
    console.error('📰 RelatedNews: 获取静态related_news数据失败:', {
      error: error,
      message: error.message,
      toolId: props.toolId
    })
    return []
  }
}, {
  server: true,
  lazy: true,  // 🔧 改为 lazy 模式避免阻塞
  default: () => [],
  key: `related-news-static-${props.toolId}-${props.limit}`,
  transform: (data) => {
    return data || []
  },
  // 🔧 添加静态模式优化
  ssr: true,
  dedupe: 'defer'
})

// 🔍 组件挂载日志
onMounted(() => {
  console.log('📰 RelatedNews: 组件已挂载，当前数据状态:', {
    pending: pending.value,
    newsCount: news.value?.length || 0,
    hasNews: !!(news.value && news.value.length > 0),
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
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>