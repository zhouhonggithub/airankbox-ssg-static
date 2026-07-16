<template>
  <div class="flex h-screen relative">
    <!-- 侧边栏 -->
    <Sidebar :collapsed="sidebarCollapsed" />

    <!-- 主内容区域 -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- 页面内容 -->
      <main class="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 ">
        <!-- 顶部导航栏（固定在顶部） -->
        <TopNavigation @toggle-sidebar="toggleSidebar" />
        
        <div class="min-h-full flex flex-col pt-10 md:pt-0">
          <div class="flex-1 page-content">
            <slot />
          </div>
          <!-- 底部 -->
          <Footer />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
// 侧边栏状态
const sidebarCollapsed = ref(false)

// 切换侧边栏
const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

// 设置页面头部信息
useHead({
  htmlAttrs: {
    lang: 'zh-CN'
  },
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'format-detection', content: 'telephone=no' }
  ]
});

// 添加结构化数据
useSeoMeta({
  title: 'AI RankBox - 中国领先的AI工具排行榜平台',
  description: '汇聚5000+优质人工智能工具，涵盖AI写作、AI绘图、AI编程等全领域，提供专业评测和详细使用指南',
  ogTitle: 'AI RankBox - 中国领先的AI工具排行榜平台',
  ogDescription: '汇聚5000+优质人工智能工具，涵盖AI写作、AI绘图、AI编程等全领域，提供专业评测和详细使用指南',
  ogType: 'website',
  ogUrl: 'https://airankbox.com',
  twitterCard: 'summary_large_image'
});
</script>

<style scoped>
/* 布局特定样式 */
.home-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #3b82f608, #9333ea08, #ec489908 70%, #3b82f605);
    position: relative;
}
</style>