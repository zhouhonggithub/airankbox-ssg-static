<template>
  <div class="space-y-4">
    <div
      v-for="index in count"
      :key="index"
      :class="[
        'skeleton-card bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 animate-fade-in',
        className
      ]"
      :style="{ animationDelay: `${(index - 1) * 50}ms` }"
    >
      <!-- 模拟ToolCard的布局：左边logo，右边名称和描述 -->
      <div class="flex items-start space-x-3">
        <!-- 工具logo占位 -->
        <SkeletonLoader
          width="48"
          height="48"
          rounded-full
          class="flex-shrink-0"
        />

        <!-- 右侧：工具名称和简介占位 -->
        <div class="flex-1 min-w-0 space-y-2">
          <!-- 工具名称占位 -->
          <SkeletonLoader
            :width="getRandomWidth(60, 80)"
            height="16"
            rounded
          />

          <!-- 简介描述占位 -->
          <SkeletonLoader
            :width="getRandomWidth(80, 100)"
            height="12"
            rounded
          />
        </div>
      </div>

      <!-- 可选的评分和标签占位 -->
      <div v-if="showRating || showTags" class="mt-3 flex items-center justify-between">
        <!-- 评分占位 -->
        <div v-if="showRating" class="flex items-center space-x-1">
          <SkeletonLoader
            v-for="star in 5"
            :key="star"
            width="12"
            height="12"
            rounded
          />
          <SkeletonLoader
            width="24"
            height="12"
            rounded
            class="ml-2"
          />
        </div>

        <!-- 标签占位 -->
        <div v-if="showTags" class="flex space-x-2">
          <SkeletonLoader
            v-for="tag in 2"
            :key="tag"
            :width="getRandomWidth(40, 60)"
            height="20"
            rounded-lg
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  count?: number
  showRating?: boolean
  showTags?: boolean
  className?: string
}

const props = withDefaults(defineProps<Props>(), {
  count: 6,
  showRating: false,
  showTags: false,
  className: ''
})

// 生成随机宽度百分比，增加视觉变化
const getRandomWidth = (min: number, max: number): string => {
  const width = Math.floor(Math.random() * (max - min + 1)) + min
  return `${width}%`
}
</script>

<style scoped>
.skeleton-card {
  /* 可以添加额外的卡片样式 */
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
</style>