<template>
  <div class="category-tabs">
    <div class="flex flex-wrap gap-2 mb-4">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        @click="$emit('tab-change', tab.key)"
        :class="[
          'tab-button px-3 py-1.5 text-sm font-medium rounded-lg border transition-all duration-200',
          activeTab === tab.key
            ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800'
            : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
        ]"
      >
        {{ tab.label }}
        <span 
          v-if="tab.count" 
          :class="[
            'ml-1.5 px-1.5 py-0.5 text-xs rounded-full',
            activeTab === tab.key
              ? 'bg-blue-100 dark:bg-blue-800/50 text-blue-600 dark:text-blue-300'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
          ]"
        >
          {{ tab.count }}
        </span>
      </button>
      
      <!-- 更多按钮 -->
      <button
        v-if="categoryCode"
        @click="handleMoreClick"
        class="more-button inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-lg border border-dashed border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200"
      >
        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
        </svg>
        更多
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Tab {
  key: string
  label: string
  count?: number
}

interface Props {
  tabs: Tab[]
  activeTab: string
  categoryCode?: string
}

const props = defineProps<Props>()
defineEmits<{
  'tab-change': [key: string]
}>()

// 检测是否为移动端
const isMobile = () => {
  if (process.client) {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  }
  return false
}

// 处理更多按钮点击
const handleMoreClick = () => {
  const url = `/search/tools?category=${props.categoryCode}`
  
  if (isMobile()) {
    // 移动端：当前标签页跳转
    navigateTo(url)
  } else {
    // PC端：新标签页打开
    window.open(url, '_blank')
  }
}
</script>

<style scoped>
.tab-button {
  position: relative;
  overflow: hidden;
}

.tab-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.4),
    transparent
  );
  transition: left 0.5s;
}

.tab-button:hover::before {
  left: 100%;
}

/* 移动端优化 */
@media (max-width: 640px) {
  .category-tabs {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  
  .category-tabs .flex {
    flex-wrap: nowrap;
    min-width: max-content;
    padding-bottom: 2px;
  }
  
  .tab-button {
    white-space: nowrap;
    flex-shrink: 0;
  }
}
</style>