<template>
  <section class="recommended-news-section">
    <!-- 推荐新闻标题 -->
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
        <svg class="w-6 h-6 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
          <path
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
          />
        </svg>
        推荐资讯
      </h2>
    </div>

    <!-- 推荐新闻九宫格布局（固定3行3列，显示9条资讯） -->
    <div class="grid grid-cols-3 gap-3 md:gap-4">
      <div
        v-for="(news, index) in displayNews"
        :key="news.id"
        class="relative bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden cursor-pointer group transition-all duration-300 hover:shadow-lg"
        @click="goToDetail(news.id)"
      >
        <!-- 背景图片 -->
        <img
          :src="news.coverImage || news.cover_image || '/images/placeholder-news.jpg'"
          :alt="news.title"
          class="w-full h-32 md:h-28 lg:h-32 object-cover transition-transform duration-300 group-hover:scale-105"
          @error="handleImageError"
          loading="lazy"
        />

        <!-- 透明遮罩层 -->
        <div
          class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
        ></div>

        <!-- 标题内容层 -->
        <div class="absolute bottom-0 left-0 right-0 p-2 md:p-3">
          <h3
            class="text-white text-xs md:text-sm font-semibold leading-tight mb-1 line-clamp-2"
          >
            {{ news.title }}
          </h3>
          <div class="flex items-center justify-between text-white/80 text-xs">
            <span class="truncate">{{ news.sourceName || news.source_name || '未知来源' }}</span>
            <span>{{ formatDate(news.publishedAt || news.published_at) }}</span>
          </div>
        </div>

        <!-- 来源标签 -->
        <div class="absolute top-2 left-2">
          <span
            class="px-1.5 py-0.5 bg-blue-600/80 text-white text-xs rounded backdrop-blur-sm"
          >
            {{ news.sourceName || news.source_name || '资讯' }}
          </span>
        </div>
      </div>
    </div>

    <!-- 加载状态 -->
    <div v-if="loading" class="grid grid-cols-3 gap-3 md:gap-4">
      <div
        v-for="i in 9"
        :key="i"
        class="relative bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden"
      >
        <SkeletonLoader width="100%" height="128" rounded-lg />
        <div class="absolute bottom-0 left-0 right-0 p-2 md:p-3">
          <SkeletonLoader width="100%" height="12" rounded class="mb-2" />
          <SkeletonLoader width="75%" height="8" rounded />
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-else-if="!loading && displayNews.length === 0" class="text-center py-12">
      <div class="text-gray-400 text-4xl mb-4">📰</div>
      <p class="text-gray-500 dark:text-gray-400">暂无推荐资讯</p>
    </div>
  </section>
</template>

<script setup lang="ts">
interface NewsItem {
  id: string | number
  title: string
  coverImage?: string
  cover_image?: string
  sourceName?: string
  source_name?: string
  publishedAt?: string
  published_at?: string
  slug?: string
}

interface Props {
  news?: NewsItem[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  news: () => [],
  loading: false
})

// 🔧 计算属性：显示的新闻（固定9个，九宫格布局）
const displayNews = computed(() => {
  const newsArray = props.news || []
  // 固定显示9条资讯，九宫格布局（3行3列）
  if (newsArray.length < 9) {
    console.warn(`🔧 推荐资讯数量不足：${newsArray.length} < 9，建议增加推荐资讯数量`)
    return newsArray
  }
  return newsArray.slice(0, 9) // 🔧 固定显示9条推荐资讯（九宫格）
})

// 格式化日期
const formatDate = (dateString: string | undefined) => {
  if (!dateString) return ''
  
  try {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) {
      return '今天'
    } else if (diffDays === 2) {
      return '昨天'
    } else if (diffDays <= 7) {
      return `${diffDays}天前`
    } else {
      return date.toLocaleDateString('zh-CN', {
        month: 'short',
        day: 'numeric'
      })
    }
  } catch (error) {
    return ''
  }
}

// 处理图片加载错误
const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = '/images/placeholder-news.jpg'
}

// 跳转到详情页
const goToDetail = (newsId: string | number) => {
  navigateTo(`/news/${newsId}`)
}
</script>

<style scoped>
/* 文本截断样式 */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 悬停效果 */
.group:hover .group-hover\:scale-105 {
  transform: scale(1.05);
}

/* 响应式调整 */
@media (max-width: 768px) {
  .grid {
    gap: 0.75rem;
  }
}

/* 加载动画 */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
