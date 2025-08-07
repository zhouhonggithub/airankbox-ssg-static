<template>
  <article class="news-list-item group cursor-pointer py-4 border-b border-gray-100 dark:border-gray-700 last:border-b-0" @click="handleNewsClick">
    <div class="flex items-start space-x-4">
      <!-- 左侧内容 -->
      <div class="flex-1 min-w-0">
        <!-- 分类和精选标识 -->
        <div class="flex items-center gap-2 mb-2">
          <span class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium rounded-full">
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
        <h3 class="news-list-title text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {{ news.title }}
        </h3>

        <!-- 摘要 -->
        <div class="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2 leading-relaxed" v-html="processedSummary"></div>

        <!-- 底部元信息 -->
        <div class="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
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
        </div>

        <!-- 标签 -->
        <div v-if="processedTags.length > 0" class="flex flex-wrap gap-1 mt-2">
          <span v-for="tag in processedTags" :key="tag" class="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded">
            {{ tag }}
          </span>
        </div>
      </div>

      <!-- 右侧缩略图（如果有的话） -->
      <div v-if="news.cover_image" class="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img
          :src="news.cover_image"
          :alt="news.title"
          class="w-full h-full object-cover"
          @error="handleImageError"
        />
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
  
  // 处理JSON格式的tags，如 ["AI资讯","机器之心"]
  if (typeof props.news.tags === 'string' && props.news.tags.startsWith('[')) {
    try {
      return JSON.parse(props.news.tags)
        .map((tag: string) => tag.trim())
        .filter((tag: string) => tag && tag.length > 0)
        .slice(0, 3) // 限制显示标签数量
    } catch (e) {
      console.warn('Failed to parse tags JSON:', props.news.tags)
      return []
    }
  }
  
  // 处理数组格式
  if (Array.isArray(props.news.tags)) {
    return props.news.tags
      .filter(tag => tag && tag.trim().length > 0)
      .slice(0, 3)
  }
  
  // 处理字符串格式
  if (typeof props.news.tags === 'string') {
    return props.news.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag && tag !== '""' && tag !== '[]' && tag.length > 0)
      .slice(0, 3) // 限制显示标签数量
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
</script>

<style scoped>
/* 文本截断样式 */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 资讯标题渐变边框效果 */
.news-list-title {
  border-left: 4px solid;
  border-image: linear-gradient(135deg, #3bd2ad, #3f90ec) 1;
  padding-left: 0.75rem;
}

/* 响应式调整 */
@media (max-width: 640px) {
  .news-list-item .flex {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .news-list-item img {
    width: 100%;
    height: 120px;
    border-radius: 0.5rem;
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