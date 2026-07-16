<template>
  <div :class="['skeleton-detail', className]">
    <div class="container mx-auto px-4 py-8">
      <!-- 面包屑导航占位 -->
      <div class="flex items-center space-x-2 mb-6">
        <SkeletonLoader width="40" height="14" rounded />
        <SkeletonLoader width="4" height="14" rounded />
        <SkeletonLoader width="60" height="14" rounded />
        <SkeletonLoader width="4" height="14" rounded />
        <SkeletonLoader width="80" height="14" rounded />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- 主要内容区域 -->
        <div class="lg:col-span-3">
          <!-- 工具/资讯基本信息 -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 mb-8">
            <div v-if="type === 'tool'" class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <!-- 左侧：截图轮播占位 -->
              <div class="h-80">
                <SkeletonLoader width="100%" height="100%" rounded-lg />
              </div>

              <!-- 右侧：工具信息占位 -->
              <div class="space-y-4">
                <!-- Logo 和标题 -->
                <div class="flex items-start space-x-4 mb-4">
                  <SkeletonLoader width="64" height="64" rounded-lg />
                  <div class="flex-1 space-y-2">
                    <SkeletonLoader width="80%" height="24" rounded />
                    <div class="flex flex-wrap gap-1">
                      <SkeletonLoader v-for="tag in 3" :key="tag" width="60" height="20" rounded-lg />
                    </div>
                  </div>
                </div>
                
                <!-- 评分和浏览次数 -->
                <div class="flex items-center space-x-6">
                  <div class="flex items-center space-x-2">
                    <div class="flex space-x-1">
                      <SkeletonLoader v-for="star in 5" :key="star" width="20" height="20" rounded />
                    </div>
                    <SkeletonLoader width="30" height="16" rounded />
                  </div>
                  <div class="flex items-center space-x-1">
                    <SkeletonLoader width="16" height="16" rounded />
                    <SkeletonLoader width="60" height="16" rounded />
                  </div>
                </div>

                <!-- 简介 -->
                <div class="space-y-2">
                  <SkeletonLoader width="100%" height="16" rounded />
                  <SkeletonLoader width="90%" height="16" rounded />
                  <SkeletonLoader width="75%" height="16" rounded />
                </div>

                <!-- 适用角色 -->
                <div class="flex flex-wrap gap-2">
                  <SkeletonLoader v-for="role in 3" :key="role" width="80" height="20" rounded />
                </div>

                <!-- 操作按钮 -->
                <div class="flex items-center space-x-4">
                  <SkeletonLoader width="120" height="44" rounded-lg />
                  <SkeletonLoader width="80" height="44" rounded-lg />
                </div>
              </div>
            </div>

            <!-- 资讯详情页布局 -->
            <div v-else class="space-y-6">
              <!-- 标题 -->
              <div class="space-y-3">
                <SkeletonLoader width="95%" height="32" rounded />
                <SkeletonLoader width="80%" height="32" rounded />
              </div>

              <!-- 元信息 -->
              <div class="flex items-center gap-4">
                <SkeletonLoader width="60" height="16" rounded />
                <SkeletonLoader width="80" height="16" rounded />
                <SkeletonLoader width="100" height="16" rounded />
              </div>

              <!-- 封面图片 -->
              <SkeletonLoader width="100%" height="300" rounded-lg />

              <!-- 摘要 -->
              <div class="space-y-2">
                <SkeletonLoader width="100%" height="16" rounded />
                <SkeletonLoader width="95%" height="16" rounded />
                <SkeletonLoader width="85%" height="16" rounded />
              </div>
            </div>
          </div>

          <!-- 详细内容占位 -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
            <SkeletonLoader width="150" height="24" rounded class="mb-6" />
            
            <!-- 内容段落 -->
            <div class="space-y-6">
              <div v-for="section in 4" :key="section" class="space-y-4">
                <!-- 小标题 -->
                <SkeletonLoader :width="getRandomWidth(40, 60)" height="20" rounded />
                
                <!-- 段落内容 -->
                <div class="space-y-2">
                  <SkeletonLoader v-for="line in Math.floor(Math.random() * 3) + 2" :key="line" :width="getRandomWidth(85, 100)" height="16" rounded />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 侧边栏占位 -->
        <div v-if="showSidebar" class="lg:col-span-1 space-y-6">
          <!-- 广告位占位 -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
            <SkeletonLoader width="100%" height="200" rounded-lg />
          </div>

          <!-- 最新资讯占位 -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
            <SkeletonLoader width="80" height="20" rounded class="mb-4" />
            <div class="space-y-3">
              <div v-for="news in 5" :key="news" class="flex space-x-3">
                <SkeletonLoader width="60" height="60" rounded-lg />
                <div class="flex-1 space-y-2">
                  <SkeletonLoader width="100%" height="14" rounded />
                  <SkeletonLoader width="80%" height="12" rounded />
                </div>
              </div>
            </div>
          </div>

          <!-- 推荐工具占位 -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
            <SkeletonLoader width="80" height="20" rounded class="mb-4" />
            <div class="space-y-3">
              <div v-for="tool in 6" :key="tool" class="flex space-x-3">
                <SkeletonLoader width="48" height="48" rounded-full />
                <div class="flex-1 space-y-2">
                  <SkeletonLoader width="100%" height="14" rounded />
                  <SkeletonLoader width="70%" height="12" rounded />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部相关内容占位 -->
      <div class="mt-12 space-y-12">
        <!-- 相关资讯 -->
        <div>
          <SkeletonLoader width="120" height="24" rounded class="mb-6" />
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="item in 6" :key="item" class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4">
              <SkeletonLoader width="100%" height="150" rounded-lg class="mb-4" />
              <SkeletonLoader width="100%" height="16" rounded class="mb-2" />
              <SkeletonLoader width="80%" height="14" rounded />
            </div>
          </div>
        </div>
        
        <!-- 相似工具推荐 -->
        <div v-if="type === 'tool'">
          <SkeletonLoader width="120" height="24" rounded class="mb-6" />
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div v-for="tool in 8" :key="tool" class="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4">
              <div class="flex items-start space-x-3">
                <SkeletonLoader width="48" height="48" rounded-full />
                <div class="flex-1 space-y-2">
                  <SkeletonLoader width="100%" height="14" rounded />
                  <SkeletonLoader width="80%" height="12" rounded />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  type: 'tool' | 'news'
  showSidebar?: boolean
  className?: string
}

const props = withDefaults(defineProps<Props>(), {
  showSidebar: true,
  className: ''
})

// 生成随机宽度百分比，增加视觉变化
const getRandomWidth = (min: number, max: number): string => {
  const width = Math.floor(Math.random() * (max - min + 1)) + min
  return `${width}%`
}
</script>

<style scoped>
.skeleton-detail {
  /* 可以添加额外的详情页样式 */
}

/* 渐入动画 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.skeleton-detail {
  animation: fadeIn 0.5s ease-out forwards;
  opacity: 0;
}

/* 减少动画偏好设置 */
@media (prefers-reduced-motion: reduce) {
  .skeleton-detail {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
</style>