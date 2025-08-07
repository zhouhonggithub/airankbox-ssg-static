<template>
  <FloatingTooltip 
    :content="tool.description || '暂无描述'"
    placement="top"
    :delay="300"
  >
    <div
      class="tool-card cursor-pointer relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:border-blue-500 dark:hover:border-blue-400"
      @click="handleToolClick"
    >
    <!-- 默认样式：左边圆角logo，右边上名称下简介 -->
    <div class="flex items-start space-x-3 p-4">
      <!-- 工具logo -->
      <div class="tool-icon-wrapper flex-shrink-0 w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300 shadow-sm overflow-hidden">
        <img
          :src="tool.logoUrl || '/default-tool-icon.svg'"
          :alt="tool.name + ' logo'"
          class="w-full h-full object-contain"
          loading="lazy"
          @error="handleImageError"
        />
      </div>

      <!-- 右侧：工具名称和简介 -->
      <div class="flex-1 min-w-0 space-y-1">
        <!-- 工具名称 -->
        <h3 class="text-sm font-semibold text-gray-900 dark:text-white truncate hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          {{ tool.name }}
        </h3>

        <!-- 简介描述 -->
        <p class="text-xs text-gray-600 dark:text-gray-300 line-clamp-1 leading-relaxed">
          {{ tool.description || '暂无描述' }}
        </p>
      </div>
    </div>
    </div>
  </FloatingTooltip>
</template>

<script setup lang="ts">
import type { Tool } from '~/types/tools'

interface Props {
  tool: Tool
  showRank?: boolean
  rankNumber?: number
}

const props = withDefaults(defineProps<Props>(), {
  showRank: false,
  rankNumber: 0
})

// 处理图片加载错误
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/default-tool-icon.svg'
}

// 检测是否为移动端
const isMobile = () => {
  if (process.client) {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  }
  return false
}

// 处理工具卡片点击
const handleToolClick = () => {
  const url = `/tools/${props.tool.id}`
  
  if (isMobile()) {
    // 移动端：当前标签页跳转
    navigateTo(url)
  } else {
    // PC端：新标签页打开
    window.open(url, '_blank')
  }
}

// 格式化数字显示
const formatNumber = (num: number): string => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}

// 获取分类显示名称
const getCategoryDisplayName = (category: string): string => {
  const categoryMap: Record<string, string> = {
    'writing': '写作工具',
    'image': '图像处理',
    'coding': '编程开发',
    'learning': '学习教育',
    'audio': '音频处理',
    'video': '视频处理',
    'analytics': '数据分析',
    'productivity': '生产力',
    'design': '设计工具',
    'development': '开发工具',
    'automation': '自动化',
    'testing': '测试工具',
    'operations': '运维工具',
    'security': '安全工具',
    'research': '研究工具',
    'marketing': '营销工具',
    'chat': '聊天工具',
    'office': '办公工具',
    'other': '其他'
  }
  return categoryMap[category] || category
}
</script>

<style scoped>
.tool-card {
}

/* 文本截断样式 */
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

</style>
