<template>
  <article class="news-card group cursor-pointer" @click="handleNewsClick">
    <div class="news-card-inner">
      <!-- 左侧内容区域 -->
      <div class="news-content">
        <!-- 顶部标签区域 -->
        <div class="news-header">
          <!-- 分类标签 -->
          <div class="category-badge">
            {{ getCategoryName(news.category || '') }}
          </div>
          
          <!-- 精选标识 -->
          <div v-if="news.is_featured" class="featured-badge">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
              />
            </svg>
            精选
          </div>
        </div>

        <!-- 标题 -->
        <h3 class="news-title">{{ news.title }}</h3>

        <!-- 摘要 -->
        <div class="news-summary" v-html="processedSummary"></div>

        <!-- 标签 -->
        <div v-if="processedTags.length > 0" class="news-tags">
          <span v-for="tag in processedTags" :key="tag" class="news-tag">
            {{ tag }}
          </span>
        </div>
      </div>

      <!-- 右侧信息区域 -->
      <div class="news-sidebar">
        <!-- 统计信息 -->
        <div class="news-stats">
          <div class="stat-item">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
            <span class="stat-label">浏览</span>
            <span class="stat-value">{{ formatNumber(news.view_count || 0) }}</span>
          </div>

          <div class="stat-item">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <span class="stat-label">点赞</span>
            <span class="stat-value">{{ formatNumber(news.like_count || 0) }}</span>
          </div>

          <div class="stat-item">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <span class="stat-label">评论</span>
            <span class="stat-value">{{ formatNumber(news.comment_count || 0) }}</span>
          </div>
        </div>

        <!-- 发布信息 -->
        <div class="news-meta">
          <!-- 来源信息 -->
          <div v-if="news.source_name" class="meta-item">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
            <span class="meta-text">{{ news.source_name }}</span>
          </div>

          <!-- 作者 -->
          <div v-if="news.author" class="meta-item">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span class="meta-text">{{ news.author }}</span>
          </div>

          <!-- 发布时间 -->
          <div class="meta-item">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span class="meta-text">{{ formatDate(news.published_at) }}</span>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { AINews } from '~/types/news'

interface Props {
  news: AINews
}

const props = defineProps<Props>()

// 处理摘要中的内容格式化
const processedSummary = computed(() => {
  return formatSummary(props.news.description)
})

// 处理标签，过滤空值和特殊字符
const processedTags = computed(() => {
  if (!props.news.tags) return []
  //"[\"AI资讯\",\"机器之心\"]"
  if(props.news.tags.startsWith('[')){
    return JSON.parse(props.news.tags).map(tag => tag.trim());
  }
  if (Array.isArray(props.news.tags)) {
    return props.news.tags.filter(tag => tag && tag.trim().length > 0)
  }
  if (typeof props.news.tags === 'string') {
    return props.news.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag && tag !== '""' && tag !== '[]' && tag.length > 0)
      .slice(0, 5) // 限制显示标签数量
  }
  
  return []
})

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

const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/images/default-news.jpg'
}

const handleNewsClick = () => {
  navigateTo(`/news/${props.news.id}`)
}

// 格式化摘要
const formatSummary = (summary: string | undefined) => {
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

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}
</script>

<style scoped>
.news-card {
  @apply bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 transition-all duration-300;
}

.news-card:hover {
  @apply shadow-lg border-blue-200 dark:border-blue-700 transform -translate-y-1;
}

.news-card-inner {
  @apply flex min-h-[160px];
}

.news-content {
  @apply flex-1 p-5 pr-3;
}

.news-sidebar {
  @apply w-48 p-5 pl-3 border-l border-gray-100 dark:border-gray-700 flex flex-col justify-between;
}

.news-header {
  @apply flex items-center gap-2 mb-3;
}

.category-badge {
  @apply px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded-full;
}

.featured-badge {
  @apply px-2 py-1 bg-yellow-500 text-white text-xs font-medium rounded-full flex items-center gap-1;
}

.news-title {
  @apply text-lg font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2 leading-tight;
  transition: color 0.2s ease;
  
  border-image: linear-gradient(135deg, #3bd2ad, #3f90ec) 1;
  padding-left: 0.75rem;
}

.news-card:hover .news-title {
  @apply text-blue-600 dark:text-blue-400;
}

.news-summary {
  @apply text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3 leading-relaxed;
}

.news-tags {
  @apply flex flex-wrap gap-1 mt-auto;
}

.news-tag {
  @apply px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-md;
}

.news-stats {
  @apply space-y-3 mb-4;
}

.stat-item {
  @apply flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400;
}

.stat-label {
  @apply text-gray-400 dark:text-gray-500 min-w-[2.5rem];
}

.stat-value {
  @apply font-medium text-gray-600 dark:text-gray-300;
}

.news-meta {
  @apply space-y-2;
}

.meta-item {
  @apply flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400;
}

.meta-text {
  @apply truncate;
}

/* 文本截断样式 */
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

/* 响应式调整 */
@media (max-width: 768px) {
  .news-card-inner {
    @apply flex-col;
    min-height: auto;
  }

  .news-sidebar {
    @apply w-full border-l-0 border-t border-gray-100 dark:border-gray-700 pt-4 pb-0;
  }

  .news-content {
    @apply pr-5;
  }

  .news-stats {
    @apply flex flex-row justify-between mb-3 space-y-0;
  }

  .news-meta {
    @apply flex flex-row justify-between items-center space-y-0;
  }

  .news-title {
    @apply text-base;
  }
}

@media (max-width: 640px) {
  .news-sidebar {
    @apply w-full p-4;
  }
  
  .news-content {
    @apply p-4;
  }

  .news-stats {
    @apply flex-col space-y-2;
  }

  .news-meta {
    @apply flex-col items-start space-y-1;
  }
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
</style>
