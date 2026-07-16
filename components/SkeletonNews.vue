<template>
  <div class="space-y-4">
    <!-- 卡片变体 -->
    <div
      v-if="variant === 'card'"
      v-for="index in count"
      :key="`card-${index}`"
      :class="[
        'skeleton-news-card bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden animate-fade-in',
        className
      ]"
      :style="{ animationDelay: `${(index - 1) * 100}ms` }"
    >
      <div class="flex min-h-[160px]">
        <!-- 左侧内容区域 -->
        <div class="flex-1 p-5 pr-3">
          <!-- 顶部标签区域 -->
          <div class="flex items-center gap-2 mb-3">
            <SkeletonLoader width="60" height="20" rounded-lg />
            <SkeletonLoader v-if="Math.random() > 0.7" width="40" height="20" rounded-lg />
          </div>

          <!-- 标题 -->
          <div class="mb-3">
            <SkeletonLoader :width="getRandomWidth(80, 95)" height="20" rounded class="mb-2" />
            <SkeletonLoader :width="getRandomWidth(60, 85)" height="20" rounded />
          </div>

          <!-- 摘要 -->
          <div class="mb-4">
            <SkeletonLoader :width="getRandomWidth(90, 100)" height="14" rounded class="mb-1" />
            <SkeletonLoader :width="getRandomWidth(85, 95)" height="14" rounded class="mb-1" />
            <SkeletonLoader :width="getRandomWidth(70, 90)" height="14" rounded />
          </div>

          <!-- 标签 -->
          <div class="flex flex-wrap gap-1 mt-auto">
            <SkeletonLoader
              v-for="tag in Math.floor(Math.random() * 3) + 1"
              :key="tag"
              :width="getRandomWidth(40, 60)"
              height="24"
              rounded
            />
          </div>
        </div>

        <!-- 右侧信息区域 -->
        <div class="w-48 p-5 pl-3 border-l border-gray-100 dark:border-gray-700 flex flex-col justify-between">
          <!-- 统计信息 -->
          <div class="space-y-3 mb-4">
            <div v-for="stat in 3" :key="stat" class="flex items-center gap-2">
              <SkeletonLoader width="16" height="16" rounded />
              <SkeletonLoader width="30" height="12" rounded />
              <SkeletonLoader width="20" height="12" rounded />
            </div>
          </div>

          <!-- 发布信息 -->
          <div class="space-y-2">
            <div v-for="meta in 3" :key="meta" class="flex items-center gap-2">
              <SkeletonLoader width="16" height="16" rounded />
              <SkeletonLoader :width="getRandomWidth(60, 80)" height="12" rounded />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 列表变体 -->
    <div
      v-else
      v-for="index in count"
      :key="`list-${index}`"
      :class="[
        'skeleton-news-list py-4 border-b border-gray-100 dark:border-gray-700 last:border-b-0 animate-fade-in',
        className
      ]"
      :style="{ animationDelay: `${(index - 1) * 80}ms` }"
    >
      <div class="flex items-start space-x-4">
        <!-- 左侧内容 -->
        <div class="flex-1 min-w-0">
          <!-- 分类和精选标识 -->
          <div class="flex items-center gap-2 mb-2">
            <SkeletonLoader width="60" height="20" rounded-lg />
            <SkeletonLoader v-if="Math.random() > 0.8" width="40" height="20" rounded-lg />
          </div>

          <!-- 标题 -->
          <div class="mb-2">
            <SkeletonLoader :width="getRandomWidth(85, 100)" height="18" rounded class="mb-1" />
            <SkeletonLoader :width="getRandomWidth(60, 80)" height="18" rounded />
          </div>

          <!-- 摘要 -->
          <div class="mb-3">
            <SkeletonLoader :width="getRandomWidth(90, 100)" height="14" rounded class="mb-1" />
            <SkeletonLoader :width="getRandomWidth(70, 85)" height="14" rounded />
          </div>

          <!-- 底部元信息 -->
          <div class="flex items-center gap-4 mb-2">
            <div v-for="meta in 3" :key="meta" class="flex items-center gap-1">
              <SkeletonLoader width="12" height="12" rounded />
              <SkeletonLoader :width="getRandomWidth(30, 50)" height="12" rounded />
            </div>
          </div>

          <!-- 标签 -->
          <div class="flex flex-wrap gap-1">
            <SkeletonLoader
              v-for="tag in Math.floor(Math.random() * 3) + 1"
              :key="tag"
              :width="getRandomWidth(40, 60)"
              height="20"
              rounded
            />
          </div>
        </div>

        <!-- 右侧缩略图 -->
        <div v-if="showImage && Math.random() > 0.3" class="flex-shrink-0">
          <SkeletonLoader width="80" height="80" rounded-lg />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  variant: 'card' | 'list'
  count?: number
  showImage?: boolean
  className?: string
}

const props = withDefaults(defineProps<Props>(), {
  count: 6,
  showImage: true,
  className: ''
})

// 生成随机宽度百分比，增加视觉变化
const getRandomWidth = (min: number, max: number): string => {
  const width = Math.floor(Math.random() * (max - min + 1)) + min
  return `${width}%`
}
</script>

<style scoped>
.skeleton-news-card {
  /* 可以添加额外的卡片样式 */
}

.skeleton-news-list {
  /* 可以添加额外的列表样式 */
}

/* 渐入动画 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.4s ease-out forwards;
  opacity: 0;
}

/* 减少动画偏好设置 */
@media (prefers-reduced-motion: reduce) {
  .animate-fade-in {
    animation: none;
    opacity: 1;
    transform: none;
  }
}

/* 响应式调整 */
@media (max-width: 768px) {
  .skeleton-news-card .flex {
    @apply flex-col;
    min-height: auto;
  }

  .skeleton-news-card .w-48 {
    @apply w-full border-l-0 border-t border-gray-100 dark:border-gray-700 pt-4 pb-0;
  }

  .skeleton-news-card .pr-3 {
    @apply pr-5;
  }
}

@media (max-width: 640px) {
  .skeleton-news-list .flex {
    @apply flex-col gap-3;
  }
  
  .skeleton-news-list .w-20 {
    @apply w-full;
  }
  
  .skeleton-news-list .h-20 {
    @apply h-32;
  }
}
</style>