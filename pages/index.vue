<template>
  <div class="px-4 pb-4 lg:px-4 lg:pb-4 pt-0">
    <!-- 搜索区域 -->
    <SearchHero
      background-image="/images/search_tools.png"
      title="发现最适合你的AI工具"
      description="汇聚5000+优质人工智能工具，涵盖AI写作、AI绘图、AI编程等全领域"
      placeholder="搜索AI工具、模型、应用..."
      v-model:search-query="searchQuery"
      @search="handleSearch"
      :show-ads="true"
      ad-title1="发现最好的AI工具"
      ad-description1="汇聚全球优质AI工具，助力您的工作效率"
      ad-title2="AI工具排行榜"
      ad-description2="基于用户评价和使用数据的权威排名"
    />

    <div class="flex flex-col lg:flex-row gap-4 mb-12">
      <!-- 左侧：最新收录和热门工具 -->
      <div class="flex-1 lg:p-4 lg:bg-gray-50/[0.62] lg:rounded-lg lg:shadow-lg">
        <!-- 最新收录 -->
        <div id="latest" class="mb-8">
          <h2 class="section-title mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6 mr-2 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            最新收录
          </h2>

          <!-- 加载状态显示占位元素 -->
          <div v-if="!isStageCompleted('core-data')" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div
              v-for="index in 8"
              :key="`latest-skeleton-${index}`"
              class="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-3"
            >
              <!-- 上部分：logo + 工具信息占位 -->
              <div class="flex items-start space-x-2 mb-2">
                <SkeletonLoader width="40" height="40" rounded-lg class="flex-shrink-0" />
                <div class="flex-1 space-y-1">
                  <SkeletonLoader width="80%" height="14" rounded />
                  <SkeletonLoader width="50" height="16" rounded-lg />
                </div>
              </div>
              <!-- 下部分：简介描述占位 -->
              <SkeletonLoader width="100%" height="12" rounded />
            </div>
          </div>

          <!-- 实际内容 -->
          <div
            v-if="isStageCompleted('core-data') && latestTools.length > 0"
            class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            <FloatingTooltip 
              v-for="tool in latestTools.slice(0, 8)"
              :key="tool.id"
              :content="tool.description || '暂无描述'"
              placement="top"
              :delay="300"
            >
              <div
                class="tool-card cursor-pointer relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:border-blue-500 dark:hover:border-blue-400"
                @click="handleToolClick(tool.id)"
              >
              <!-- 上部分：logo + 工具信息 -->
              <div class="flex items-start space-x-2 p-3 pb-2">
                <!-- 工具logo -->
                <div class="tool-icon-wrapper flex-shrink-0 w-10 h-10 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300 shadow-sm">
                  <img
                    :src="tool.logoUrl || '/default-tool-icon.svg'"
                    :alt="tool.name + ' logo'"
                    class="w-full h-full object-contain rounded-lg"
                    loading="lazy"
                    @error="handleImageError"
                  />
                </div>

                <!-- 右侧：工具名称和分类标签 -->
                <div class="flex-1 min-w-0 space-y-1">
                  <!-- 工具名称 -->
                  <h3 class="text-sm font-medium text-gray-900 dark:text-white truncate hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    {{ tool.name }}
                  </h3>

                  <!-- 分类标签 -->
                  <div class="flex flex-wrap gap-1">
                    <span
                      v-for="subcategory in getSubcategoryNames(tool.subcategory_names).slice(0, 1)"
                      :key="subcategory"
                      class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800"
                    >
                      {{ subcategory }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- 下部分：简介描述 -->
              <div class="px-3 pb-3">
                <p class="text-xs text-gray-600 dark:text-gray-300 line-clamp-1 leading-relaxed">
                  {{ tool.description || '暂无描述' }}
                </p>
              </div>
              </div>
            </FloatingTooltip>
          </div>
          <!-- 错误状态 -->
          <div v-else-if="isStageCompleted('core-data') && hasErrors && errorMessages.some(e => e.stage === 'core-data')" class="p-6 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <div class="flex items-center mb-3">
              <svg class="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <h3 class="text-red-800 dark:text-red-200 font-medium">数据加载失败</h3>
            </div>
            <p class="text-red-700 dark:text-red-300 text-sm mb-4">最新工具数据加载失败，请稍后重试</p>
            <button 
              @click="handleRetry"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
            >
              重试加载
            </button>
          </div>
          
          <!-- 空状态 -->
          <div v-else-if="isStageCompleted('core-data') && latestTools.length === 0" class="p-4 bg-gray-100 rounded-lg text-gray-500 text-center">
            暂无最新工具可显示
          </div>
        </div>

        <!-- 热门工具 -->
        <div id="hot">
          <h2 class="section-title mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6 mr-2 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
              />
            </svg>
            热门工具
          </h2>

          <!-- 加载状态显示占位元素 -->
          <div v-if="!isStageCompleted('core-data')" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div
              v-for="index in 8"
              :key="`hot-skeleton-${index}`"
              class="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-3"
            >
              <!-- 上部分：logo + 工具信息占位 -->
              <div class="flex items-start space-x-2 mb-2">
                <SkeletonLoader width="40" height="40" rounded-lg class="flex-shrink-0" />
                <div class="flex-1 space-y-1">
                  <SkeletonLoader width="80%" height="14" rounded />
                  <SkeletonLoader width="50" height="16" rounded-lg />
                </div>
              </div>
              <!-- 下部分：简介描述占位 -->
              <SkeletonLoader width="100%" height="12" rounded />
            </div>
          </div>

          <!-- 实际内容 -->
          <div
            v-if="isStageCompleted('core-data') && hotTools.length > 0"
            class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            <FloatingTooltip 
              v-for="tool in hotTools.slice(0, 8)"
              :key="tool.id"
              :content="tool.description || '暂无描述'"
              placement="top"
              :delay="300"
            >
              <div
                class="tool-card cursor-pointer relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:border-blue-500 dark:hover:border-blue-400"
                @click="handleToolClick(tool.id)"
              >
              <!-- 上部分：logo + 工具信息 -->
              <div class="flex items-start space-x-2 p-3 pb-2">
                <!-- 工具logo -->
                <div class="tool-icon-wrapper flex-shrink-0 w-10 h-10 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300 shadow-sm">
                  <img
                    :src="tool.logoUrl || '/default-tool-icon.svg'"
                    :alt="tool.name + ' logo'"
                    class="w-full h-full object-contain rounded-lg"
                    loading="lazy"
                    @error="handleImageError"
                  />
                </div>

                <!-- 右侧：工具名称和分类标签 -->
                <div class="flex-1 min-w-0 space-y-1">
                  <!-- 工具名称 -->
                  <h3 class="text-sm font-medium text-gray-900 dark:text-white truncate hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    {{ tool.name }}
                  </h3>

                  <!-- 分类标签 -->
                  <div class="flex flex-wrap gap-1">
                    <span
                      v-for="subcategory in getSubcategoryNames(tool.subcategory_names).slice(0, 1)"
                      :key="subcategory"
                      class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800"
                    >
                      {{ subcategory }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- 下部分：简介描述 -->
              <div class="px-3 pb-3">
                <p class="text-xs text-gray-600 dark:text-gray-300 line-clamp-1 leading-relaxed">
                  {{ tool.description || '暂无描述' }}
                </p>
              </div>
              </div>
            </FloatingTooltip>
          </div>
          <!-- 错误状态 -->
          <div v-else-if="isStageCompleted('core-data') && hasErrors && errorMessages.some(e => e.stage === 'core-data')" class="p-6 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <div class="flex items-center mb-3">
              <svg class="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <h3 class="text-red-800 dark:text-red-200 font-medium">数据加载失败</h3>
            </div>
            <p class="text-red-700 dark:text-red-300 text-sm mb-4">热门工具数据加载失败，请稍后重试</p>
            <button 
              @click="handleRetry"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
            >
              重试加载
            </button>
          </div>
          
          <!-- 空状态 -->
          <div v-else-if="isStageCompleted('core-data') && hotTools.length === 0" class="p-4 bg-gray-100 rounded-lg text-gray-500 text-center">
            暂无热门工具可显示
          </div>
          
        </div>
      </div>

      <!-- 右侧：本周AI热点 -->
      <div id="weekly-hotspots" class="w-full lg:w-80 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700">
        <h2 class="section-title mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6 mr-2 text-purple-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          本周AI热点
        </h2>

        <!-- 加载状态显示占位元素 -->
        <div v-if="!isStageCompleted('news')" class="space-y-4">
          <!-- 前三个图片新闻占位 -->
          <div class="space-y-3 mb-6">
            <div v-for="index in 3" :key="`news-image-skeleton-${index}`" class="relative h-24 rounded-lg overflow-hidden">
              <SkeletonLoader width="100%" height="100%" rounded-lg />
              <!-- 序号占位 -->
              <div class="absolute top-2 left-2">
                <SkeletonLoader width="20" height="20" rounded />
              </div>
              <!-- 标题占位 -->
              <div class="absolute bottom-3 left-3 right-3">
                <SkeletonLoader width="80%" height="14" rounded class="mb-1" />
                <SkeletonLoader width="60%" height="14" rounded />
              </div>
            </div>
          </div>

          <!-- 后面的文字新闻占位 -->
          <div class="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div class="space-y-2">
              <div v-for="index in 5" :key="`news-text-skeleton-${index}`" class="flex items-start space-x-3 py-2">
                <SkeletonLoader width="20" height="20" rounded-full />
                <SkeletonLoader width="85%" height="14" rounded />
              </div>
            </div>
          </div>
        </div>

        <!-- 实际内容 -->
        <div v-if="isStageCompleted('news') && weeklyNews.length > 0" class="space-y-4">
          <!-- 前三个图片新闻 -->
          <div class="space-y-3 mb-6">
            <div
              v-for="(news, index) in weeklyNews.slice(0, 3)"
              :key="news.id"
              class="news-image-card group cursor-pointer relative h-24 rounded-lg overflow-hidden transition-all duration-300 hover:transform hover:scale-[1.02]"
              @click="handleNewsClick(news.id)"
            >
              <!-- 背景图片 -->
              <div 
                class="absolute inset-0 bg-cover bg-center bg-gray-200 dark:bg-gray-700"
                :style="news.imageUrl ? { backgroundImage: `url(${news.imageUrl})` } : {}"
              >
                <!-- 默认图标（无图片时显示） -->
                <div v-if="!news.imageUrl" class="w-full h-full flex items-center justify-center text-gray-400">
                  <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              
              <!-- 渐变遮罩 -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              
              <!-- 序号标识 -->
              <div class="absolute top-2 left-2 flex items-center space-x-1">
                <div class="w-5 h-5  px-3 bg-blue-500 text-white rounded-lg flex items-center justify-center text-xs font-bold shadow-lg">
                  #{{ index + 1 }}
                </div>
               
              </div>
              
              <!-- 底部文字内容 -->
              <div class="absolute bottom-0 left-0 right-0 p-3">
                <h3 class="text-sm font-medium text-white line-clamp-2 leading-tight group-hover:text-blue-200 transition-colors">
                  {{ news.title }}
                </h3>
              </div>
            </div>
          </div>

          <!-- 后面的文字新闻 -->
          <div class="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div class="space-y-2">
              <div
                v-for="(news, index) in weeklyNews.slice(3, 8)"
                :key="news.id"
                class="group cursor-pointer transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 -mx-2 px-2 py-2 rounded-lg"
                @click="handleNewsClick(news.id)"
              >
                <div class="flex items-start space-x-3">
                  <!-- 序号 -->
                  <div class="flex-shrink-0 w-5 h-5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-full flex items-center justify-center text-xs font-semibold">
                    {{ index + 4 }}
                  </div>
                  
                  <!-- 内容 -->
                  <div class="flex-1 min-w-0">
                    <!-- 标题 -->
                    <h3 class="text-sm font-medium text-gray-900 dark:text-white line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-relaxed">
                      {{ news.title }}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else-if="isStageCompleted('news') && weeklyNews.length === 0" class="text-center text-gray-500 dark:text-gray-400 py-8">
          暂无热点资讯
        </div>
      </div>
    </div>

    <!-- 分类工具展示 - 只显示level=1的大分类 -->
    <div v-for="category in categories.filter(cat => cat.level === 1)" :key="category.code" :id="category.code" class="mb-12 lg:p-4 lg:bg-gray-50/[0.62] lg:rounded-lg lg:my-8 lg:shadow-lg">
      <h2 class="section-title mb-4">
        <span v-html="getCategoryIcon(category.code)" class="h-6 w-6 mr-2 text-blue-500"></span>
        {{ category.name }}
      </h2>

      <!-- 小类切换Tab -->
      <CategoryTabs 
        :tabs="getCategoryTabs(category.code)"
        :active-tab="activeTabs[category.code] || 'all'"
        :category-code="category.code"
        @tab-change="(tabKey) => handleTabChange(category.code, tabKey)"
      />

      <!-- 加载状态显示占位元素 -->
      <div v-if="!isStageCompleted('categories')" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        <SkeletonCard :count="24" />
      </div>
      
      <!-- 实际内容 -->
      <div
        v-if="isStageCompleted('categories') && getFilteredTools(category).length > 0"
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
      >
        <ToolCard
          v-for="tool in getFilteredTools(category).slice(0, 24)"
          :key="tool.id"
          :tool="tool"
        />
      </div>
      <div v-else-if="isStageCompleted('categories') && getFilteredTools(category).length === 0" class="p-4 bg-gray-100 rounded-lg text-gray-500 text-center">
        该分类暂无工具
      </div>
    </div>

    <!-- 底部卡片 -->
    <div class="mt-6 text-center">
            <button
              @click="handleMoreToolsClick"
              class="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
              </svg>
              更多分类工具
            </button>
          </div>
  </div>

  <!-- 性能监控组件（仅开发环境） -->
  <PerformanceMonitor :loading-stats="getLoadingStats()" />
</template>

<script setup lang="ts">
import type { Tool } from '~/types/tools'

// SEO设置
import { useHomepageSEO } from '~/utils/seoHelper'
useHomepageSEO()

// 导入静态数据服务和图标服务
import { staticCombinedService, staticNewsService } from '~/utils/staticDataService'
import { getIconComponent } from '~/utils/iconService'

// 导入Analytics服务
import { useAnalytics } from '~/utils/analyticsService'
const analytics = useAnalytics()

// 导入性能跟踪
import { performanceTracker } from '~/utils/performanceTracker'

// 页面访问跟踪
onMounted(() => {
  // 页面访问记录
  const pageTracker = analytics.trackPageView('homepage', '/', 'AI RankBox - 中国领先的AI工具排行榜平台')
  
  // 自动UTM跟踪
  analytics.autoTrackUTM()
  
  // 页面卸载时停止跟踪
  onUnmounted(() => {
    if (pageTracker && pageTracker.stop) {
      pageTracker.stop()
    }
  })
})

// 响应式数据
const searchQuery = ref('')
const hotTools = ref<any[]>([])
const latestTools = ref<any[]>([])
const categories = ref<any[]>([])
const weeklyNews = ref<any[]>([])

// Tab状态管理
const activeTabs = ref<Record<string, string>>({})

// 导入数据处理工具
import { createDataProcessor, sortTools } from '~/utils/dataProcessor'

// 创建数据处理器
const dataProcessor = createDataProcessor({
  batchSize: 50,
  useCache: true,
  cacheTTL: 5 * 60 * 1000 // 5分钟缓存
})

// 渐进式加载配置
const loadingStages = [
  {
    name: 'core-data',
    priority: 1,
    loader: async () => {
      const homepageData = await staticCombinedService.getHomepageData()
      return homepageData
    },
    onSuccess: async (homepageData: any) => {
      // 立即处理和显示核心数据
      const rawTools = Array.isArray(homepageData.tools) ? homepageData.tools : []
      const processedTools = await dataProcessor.processTools(rawTools)
      
      // 立即显示热门和最新工具
      hotTools.value = sortTools.byPopularity(processedTools).slice(0, 8)
      latestTools.value = sortTools.byDate(processedTools).slice(0, 8)
    }
  },
  {
    name: 'categories',
    priority: 2,
    loader: async () => {
      const homepageData = await staticCombinedService.getHomepageData()
      const rawTools = Array.isArray(homepageData.tools) ? homepageData.tools : []
      const processedTools = await dataProcessor.processTools(rawTools)
      const categoriesData = Array.isArray(homepageData.categories) ? homepageData.categories : []
      
      return { categoriesData, processedTools }
    },
    onSuccess: async ({ categoriesData, processedTools }: any) => {
      const processedCategories = await dataProcessor.processCategories(categoriesData, processedTools)
      categories.value = processedCategories
    }
  },
  {
    name: 'news',
    priority: 3,
    loader: async () => {
      try {
        const latestNewsData = await staticNewsService.getLatestNews(8)
        return latestNewsData
      } catch (error) {
        console.warn('📰 获取最新资讯失败:', error)
        return { success: false, data: [] }
      }
    },
    onSuccess: async (latestNewsData: any) => {
      const newsData = Array.isArray(latestNewsData.data) ? latestNewsData.data : []
      const processedNews = await dataProcessor.processNews(newsData)
      weeklyNews.value = processedNews
    }
  }
]

// 使用渐进式加载
const {
  isLoading: pending,
  startLoading,
  isStageCompleted,
  getLoadingStats,
  retryFailedStages,
  errors
} = useProgressiveLoading({
  stages: loadingStages,
  concurrency: 2,
  timeout: 15000,
  retryCount: 2
})

// 错误处理
const hasErrors = computed(() => Object.keys(errors.value).length > 0)
const errorMessages = computed(() => Object.entries(errors.value).map(([stage, error]) => ({
  stage,
  message: error.message
})))

// 重试失败的加载
const handleRetry = async () => {
  await retryFailedStages()
}

// 开始加载数据
onMounted(() => {
  // 开始性能跟踪
  performanceTracker.mark('homepage-load')
  performanceTracker.recordPageLoad()
  
  startLoading()
})

// 监听加载完成
watch(() => getLoadingStats(), (stats) => {
  if (stats.completed + stats.failed >= stats.total) {
    // 所有加载完成，记录性能
    const loadTime = performanceTracker.measure('homepage-load')
    console.log('📊 首页加载完成，耗时:', loadTime, 'ms')
    
    // 计算缓存命中率
    const cacheStats = dataProcessor.getCacheStats()
    performanceTracker.updateCacheHitRate(cacheStats.size, stats.total)
  }
})

// 监听加载进度（可选，用于调试）
if (process.dev) {
  watch(() => getLoadingStats(), (stats) => {
    console.log('📊 加载进度:', stats)
  })
}

// 搜索处理
const handleSearch = (query: string) => {
  if (query.trim()) {
    navigateTo(`/search/tools?q=${encodeURIComponent(query.trim())}`)
  }
}

// 格式化日期
const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays === 1) {
    return '昨天'
  } else if (diffDays === 2) {
    return '前天'
  } else if (diffDays <= 7) {
    return `${diffDays}天前`
  } else {
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
  }
}

// 检测是否为移动端
const isMobile = () => {
  if (process.client) {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  }
  return false
}

// 处理工具点击 - 智能跳转
const handleToolClick = (toolId: string) => {
  // 查找工具信息
  const allTools = [...hotTools.value, ...latestTools.value, ...categories.value.flatMap(cat => cat.tools || [])]
  const tool = allTools.find(t => t.id === toolId)
  
  // 记录工具访问
  if (tool) {
    analytics.trackToolView(toolId, tool.name || toolId, 'click')
  }
  
  const url = `/tools/${toolId}`
  
  if (isMobile()) {
    // 移动端：当前标签页跳转
    navigateTo(url)
  } else {
    // PC端：新标签页打开
    window.open(url, '_blank')
  }
}

// 处理新闻点击 - 智能跳转
const handleNewsClick = (newsId: string) => {
  // 记录资讯访问
  analytics.trackNewsView(newsId)
  
  const url = `/news/${newsId}`
  
  if (isMobile()) {
    // 移动端：当前标签页跳转
    navigateTo(url)
  } else {
    // PC端：新标签页打开
    window.open(url, '_blank')
  }
}

// 处理更多工具按钮点击
const handleMoreToolsClick = () => {
  const url = '/search/tools'
  
  if (isMobile()) {
    // 移动端：当前标签页跳转
    navigateTo(url)
  } else {
    // PC端：新标签页打开
    window.open(url, '_blank')
  }
}

// 处理图片加载错误
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/default-tool-icon.svg'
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

// 获取子分类名称数组
const getSubcategoryNames = (subcategoryNames: string | null | undefined): string[] => {
  if (!subcategoryNames || subcategoryNames === null || subcategoryNames === 'null') return []
  
  // 确保是字符串类型
  const subcategoryNamesStr = String(subcategoryNames)
  if (!subcategoryNamesStr || subcategoryNamesStr.trim() === '') return []
  
  return subcategoryNamesStr
    .split(',')
    .map(name => name.trim())
    .filter(name => name && name.length > 0 && name !== 'null' && name !== 'undefined')
}

// 获取分类图标 - 基于AIRankBox项目映射，与侧边栏保持一致
const getCategoryIcon = (categoryCode: string) => {
  // 查找对应的分类数据
  const category = categories.value.find(cat => cat.code === categoryCode)
  
  if (category && category.icon_class) {
    // icon_class 到图标名称的映射，与侧边栏保持一致
    const iconMapping: Record<string, string> = {
      'i-heroicons-pencil-square': 'pencil-square',      // AI写作工具
      'i-heroicons-photo': 'photo',                      // AI图像工具  
      'i-heroicons-code-bracket': 'code-bracket',        // AI编程工具
      'i-heroicons-academic-cap': 'academic-cap',        // AI学习工具
      'i-heroicons-musical-note': 'musical-note',        // AI音乐工具
      'i-heroicons-film': 'film',                        // AI视频工具
      'i-heroicons-chat-bubble-left-right': 'chat-bubble', // AI聊天工具
      'i-heroicons-paint-brush': 'paint-brush',          // AI设计工具
      'i-heroicons-clipboard-document-check': 'clipboard-document-check', // AI办公工具
      'i-heroicons-cpu-chip': 'server',                  // AI技术工具
      'i-heroicons-shield-check': 'shield-check',        // AI安全工具
      'i-heroicons-magnifying-glass': 'beaker',          // AI搜索工具
      'i-heroicons-language': 'beaker',                  // AI语言工具
      'i-heroicons-rectangle-group': 'server',           // AI组合工具
    }
    
    const iconName = iconMapping[category.icon_class] || 'fire'
    return getIconComponent(iconName)
  }
  
  // 后备图标映射
  const iconMap: Record<string, string> = {
    ai_writing: 'pencil-square',
    ai_image: 'photo',
    ai_coding: 'code-bracket',
    ai_learning: 'academic-cap',
    ai_music: 'musical-note',
    ai_video: 'film',
    ai_chat: 'chat-bubble',
    ai_design: 'paint-brush',
    ai_office: 'clipboard-document-check',
  }
  
  const iconName = iconMap[categoryCode] || 'fire'
  return getIconComponent(iconName)
}

// Tab相关功能 - 使用API的level=2分类数据
const getCategoryTabs = (categoryCode: string) => {
  // 查找当前分类
  const parentCategory = categories.value.find(cat => cat.code === categoryCode && cat.level === 1)
  if (!parentCategory) {
    return [{ key: 'all', label: '全部', count: 0 }]
  }
  
  // 查找所有子分类 (level=2, parent_id匹配)
  const subCategories = categories.value.filter(cat => 
    cat.level === 2 && cat.parent_id === parentCategory.id
  ).sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
  
  // 构建tabs数组
  const tabs = [
    { key: 'all', label: '全部', count: parentCategory.tools ? parentCategory.tools.length : 0 }
  ]
  
  // 添加子分类tabs并计算数量
  subCategories.forEach(subCat => {
    // 计算该子分类下的工具数量
    const toolCount = parentCategory.tools ? parentCategory.tools.filter((tool: any) => {
      if (tool.subcategory) {
        const subCategories = tool.subcategory.split(',').map((s: string) => s.trim())
        return subCategories.includes(subCat.code)
      }
      return false
    }).length : 0
    
    tabs.push({
      key: subCat.code,
      label: subCat.name,
      count: toolCount
    })
  })
  
  return tabs
}

const handleTabChange = (categoryCode: string, tabKey: string) => {
  activeTabs.value[categoryCode] = tabKey
}

const getFilteredTools = (category: any) => {
  if (!category.tools) return []
  
  const activeTab = activeTabs.value[category.code] || 'all'
  if (activeTab === 'all') {
    return category.tools
  }
  
  // 根据选中的tab过滤工具 - 使用subcategory匹配
  return category.tools.filter((tool: any) => {
    if (tool.subcategory) {
      const subCategories = tool.subcategory.split(',').map((s: string) => s.trim())
      return subCategories.includes(activeTab)
    }
    return false
  })
}

// 结构化数据
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'AI RankBox - 中国领先的AI工具排行榜平台',
        description: '汇聚5000+优质人工智能工具，涵盖AI写作、AI绘图、AI编程等全领域，提供专业评测和详细使用指南',
        url: 'https://airankbox.com',
      })
    }
  ]
})
</script>

<style scoped>

/* 标题样式 */
.section-title {
  @apply text-2xl font-bold text-gray-900 dark:text-white flex items-center;
}

/* 分类图标样式 */
.section-title span :deep(svg) {
  width: 1.5rem;
  height: 1.5rem;
  flex-shrink: 0;
  color: inherit;
}

/* 文本截断 */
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

/* 图片新闻卡片样式 */
.news-image-card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.news-image-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

/* 确保背景图片居中显示 */
.news-image-card .absolute.inset-0 {
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

/* 响应式设计优化 */
@media (max-width: 768px) {
  .news-image-card {
    height: 5rem; /* h-20 */
  }
  
  .news-image-card .absolute.bottom-0 h3 {
    font-size: 0.75rem; /* text-xs */
    line-height: 1rem;
  }
}

</style>
