<template>
  <div :class="['skeleton-search', className]">
    <!-- 搜索统计信息占位 -->
    <div class="mb-6">
      <SkeletonLoader width="200" height="20" rounded />
    </div>

    <!-- 搜索结果列表 -->
    <div class="space-y-6">
      <div
        v-for="index in count"
        :key="index"
        class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 animate-fade-in"
        :style="{ animationDelay: `${(index - 1) * 100}ms` }"
      >
        <!-- 工具搜索结果 -->
        <div v-if="resultType === 'tools' || (resultType === 'mixed' && index % 2 === 0)" class="flex items-start space-x-4">
          <!-- 工具图标 -->
          <SkeletonLoader width="64" height="64" rounded-lg class="flex-shrink-0" />
          
          <!-- 工具信息 -->
          <div class="flex-1 space-y-3">
            <!-- 标题和分类 -->
            <div class="flex items-start justify-between">
              <div class="flex-1 space-y-2">
                <SkeletonLoader :width="getRandomWidth(60, 80)" height="20" rounded />
                <div class="flex items-center space-x-2">
                  <SkeletonLoader width="60" height="16" rounded-lg />
                  <SkeletonLoader width="40" height="16" rounded-lg />
                </div>
              </div>
              <!-- 评分 -->
              <div class="flex items-center space-x-1">
                <SkeletonLoader v-for="star in 5" :key="star" width="16" height="16" rounded />
                <SkeletonLoader width="30" height="16" rounded class="ml-2" />
              </div>
            </div>

            <!-- 描述 -->
            <div class="space-y-2">
              <SkeletonLoader width="100%" height="14" rounded />
              <SkeletonLoader :width="getRandomWidth(80, 95)" height="14" rounded />
            </div>

            <!-- 标签和统计 -->
            <div class="flex items-center justify-between">
              <div class="flex space-x-2">
                <SkeletonLoader v-for="tag in 3" :key="tag" :width="getRandomWidth(40, 60)" height="20" rounded-lg />
              </div>
              <div class="flex items-center space-x-4 text-sm">
                <div class="flex items-center space-x-1">
                  <SkeletonLoader width="16" height="16" rounded />
                  <SkeletonLoader width="40" height="14" rounded />
                </div>
                <SkeletonLoader width="60" height="32" rounded-lg />
              </div>
            </div>
          </div>
        </div>

        <!-- 资讯搜索结果 -->
        <div v-else class="flex items-start space-x-4">
          <!-- 资讯缩略图 -->
          <SkeletonLoader v-if="Math.random() > 0.3" width="120" height="80" rounded-lg class="flex-shrink-0" />
          
          <!-- 资讯信息 -->
          <div class="flex-1 space-y-3">
            <!-- 分类和标题 -->
            <div class="space-y-2">
              <div class="flex items-center space-x-2">
                <SkeletonLoader width="60" height="18" rounded-lg />
                <SkeletonLoader v-if="Math.random() > 0.7" width="40" height="18" rounded-lg />
              </div>
              <div class="space-y-1">
                <SkeletonLoader :width="getRandomWidth(85, 100)" height="18" rounded />
                <SkeletonLoader :width="getRandomWidth(60, 80)" height="18" rounded />
              </div>
            </div>

            <!-- 摘要 -->
            <div class="space-y-1">
              <SkeletonLoader width="100%" height="14" rounded />
              <SkeletonLoader :width="getRandomWidth(90, 100)" height="14" rounded />
              <SkeletonLoader :width="getRandomWidth(70, 85)" height="14" rounded />
            </div>

            <!-- 元信息 -->
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="flex items-center space-x-1">
                  <SkeletonLoader width="14" height="14" rounded />
                  <SkeletonLoader width="60" height="12" rounded />
                </div>
                <div class="flex items-center space-x-1">
                  <SkeletonLoader width="14" height="14" rounded />
                  <SkeletonLoader width="40" height="12" rounded />
                </div>
                <div class="flex items-center space-x-1">
                  <SkeletonLoader width="14" height="14" rounded />
                  <SkeletonLoader width="50" height="12" rounded />
                </div>
              </div>
              
              <!-- 统计信息 -->
              <div class="flex items-center space-x-3">
                <div class="flex items-center space-x-1">
                  <SkeletonLoader width="14" height="14" rounded />
                  <SkeletonLoader width="30" height="12" rounded />
                </div>
                <div class="flex items-center space-x-1">
                  <SkeletonLoader width="14" height="14" rounded />
                  <SkeletonLoader width="20" height="12" rounded />
                </div>
              </div>
            </div>

            <!-- 标签 -->
            <div class="flex flex-wrap gap-1">
              <SkeletonLoader
                v-for="tag in Math.floor(Math.random() * 4) + 1"
                :key="tag"
                :width="getRandomWidth(40, 60)"
                height="20"
                rounded
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 分页占位 -->
    <div class="flex justify-center mt-8">
      <div class="flex items-center space-x-2">
        <SkeletonLoader width="80" height="36" rounded />
        <SkeletonLoader v-for="page in 5" :key="page" width="36" height="36" rounded />
        <SkeletonLoader width="80" height="36" rounded />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  resultType: 'tools' | 'news' | 'mixed'
  count?: number
  className?: string
}

const props = withDefaults(defineProps<Props>(), {
  count: 10,
  className: ''
})

// 生成随机宽度百分比，增加视觉变化
const getRandomWidth = (min: number, max: number): string => {
  const width = Math.floor(Math.random() * (max - min + 1)) + min
  return `${width}%`
}
</script>

<style scoped>
.skeleton-search {
  /* 可以添加额外的搜索结果样式 */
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
  .skeleton-search .flex {
    @apply flex-col space-x-0 space-y-3;
  }
  
  .skeleton-search .w-64 {
    @apply w-full;
  }
  
  .skeleton-search .w-120 {
    @apply w-full h-32;
  }
}
</style>