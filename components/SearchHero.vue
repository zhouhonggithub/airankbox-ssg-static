<template>
  <div class="py-6 text-center">
    <!-- 主标题和图片 -->
    <div class="w-full max-w-2xl mx-auto">
      <img
        :src="backgroundImage"
        :alt="title"
        class="h-20 object-contain mx-auto mb-4"
      />
    </div>
    
    <!-- 描述文字 -->
    <div class="text-center text-gray-500 mb-4">
      <p>{{ description }}</p>
    </div>

    <!-- 搜索框 -->
    <div class="flex justify-center mb-4">
      <SearchBar
        :model-value="searchQuery"
        @update:model-value="$emit('update:searchQuery', $event)"
        @search="$emit('search', $event)"
        :placeholder="placeholder"
        class="search-bar-enhanced w-full max-w-3xl mx-auto"
      />
    </div>

    <!-- 广告区域 - 可选 -->
    <div v-if="showAds" class="grid grid-cols-1 md:grid-cols-2 gap-4 mx-auto max-w-4xl">
      <slot name="ads">
        <!-- 使用AdDisplay组件替代硬编码广告 -->
        <AdDisplay position="homepage_left" ad-class="rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ad-container" />
        <AdDisplay position="homepage_right" ad-class="rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ad-container" />
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  backgroundImage: string
  title: string
  description: string
  placeholder: string
  searchQuery?: string
  showAds?: boolean
  adTitle1?: string
  adDescription1?: string
  adTitle2?: string
  adDescription2?: string
}

defineProps<Props>()

defineEmits<{
  'update:searchQuery': [value: string]
  'search': [query: string]
}>()
</script>

<style scoped>
/* 搜索框增强样式 */
.search-bar-enhanced {
  /* 移除阴影 */
}

.search-bar-enhanced :deep(.search-container) {
  @apply bg-white dark:bg-gray-800 p-1.5 border border-gray-200 dark:border-gray-700;
  transform: translateY(0);
  transition: all 0.3s ease;
  box-shadow: none;
}

.search-bar-enhanced :deep(.search-container:hover) {
  @apply border-gray-300 dark:border-gray-500;
  /* 移除阴影和位移效果 */
  box-shadow: none;
}

.search-bar-enhanced :deep(.search-container:focus-within) {
  @apply border-blue-500 dark:border-blue-400;
  box-shadow: none;
}

.search-bar-enhanced :deep(.search-input) {
  @apply py-3 text-base font-medium;
}


.search-bar-enhanced :deep(.search-icon) {
  @apply h-5 w-5;
}

/* 广告容器样式 */
.ad-container {
  position: relative;
  overflow: hidden;
  transform: translateY(0);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  margin-top: 12px;
  opacity: 0.9;
}

.ad-container:hover {
  transform: translateY(-2px);
  opacity: 1;
  box-shadow: 0 8px 15px -5px rgba(0, 0, 0, 0.1);
}

.ad-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0),
    rgba(255, 255, 255, 0.07),
    rgba(255, 255, 255, 0)
  );
  background-size: 200% 200%;
  animation: shimmer 3s ease-in-out infinite;
  pointer-events: none;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

/* 移动端广告容器优化 */
@media (max-width: 768px) {
  .ad-container {
    margin-top: 8px;
  }
}
</style>