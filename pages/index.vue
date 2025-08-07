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

          <div
            v-if="latestTools.length > 0"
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
          <div v-else class="p-4 bg-gray-100 rounded-lg text-gray-500 text-center">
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

          <div
            v-if="hotTools.length > 0"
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
          <div v-else class="p-4 bg-gray-100 rounded-lg text-gray-500 text-center">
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

        <div v-if="weeklyNews.length > 0" class="space-y-4">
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
        <div v-else class="text-center text-gray-500 dark:text-gray-400 py-8">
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

      <div
        v-if="getFilteredTools(category).length > 0"
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
      >
        <ToolCard
          v-for="tool in getFilteredTools(category).slice(0, 12)"
          :key="tool.id"
          :tool="tool"
        />
      </div>
      <div v-else class="p-4 bg-gray-100 rounded-lg text-gray-500 text-center">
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
</template>

<script setup lang="ts">
import type { Tool } from '~/types/tools'

// SEO设置
import { useHomepageSEO } from '~/utils/seoHelper'
useHomepageSEO()

// 导入静态数据服务和图标服务
import { staticCombinedService, staticNewsService } from '~/utils/staticDataService'
import { getIconComponent } from '~/utils/iconService'

// 响应式数据
const searchQuery = ref('')
const hotTools = ref<any[]>([])
const latestTools = ref<any[]>([])
const categories = ref<any[]>([])
const weeklyNews = ref<any[]>([])

// Tab状态管理
const activeTabs = ref<Record<string, string>>({})

// 静态数据加载
const { data: homepageDataResult, pending } = await useLazyAsyncData('homepage-data', async () => {
  try {
    // 获取首页数据（静态数据）
    const homepageData = await staticCombinedService.getHomepageData()
    
    // 获取最新资讯作为本周热点（静态数据）- 增加更强的错误处理
    let latestNewsData = { data: [] }
    try {
      latestNewsData = await staticNewsService.getLatestNews(8)
    } catch (newsError) {
      latestNewsData = { success: false, data: [], total: 0 }
    }
    
    // 处理工具数据 - 首页数据格式为 {success, tools: [], categories: [], news: []}
    const rawTools = Array.isArray(homepageData.tools) ? homepageData.tools : []
    
    // 标准化工具数据字段映射
    const allTools = rawTools.map((tool: any) => ({
      ...tool,
      logoUrl: tool.logo_url || tool.logoUrl || '/default-tool-icon.svg',
      websiteUrl: tool.website_url || tool.websiteUrl,
      viewCount: tool.view_count || tool.viewCount || 0,
      createdAt: tool.created_at || tool.createdAt,
      rating: tool.score || tool.rating || 0
    }))
    
    // 按创建时间排序获取最新工具
    const sortedByDate = [...allTools].sort((a: any, b: any) => 
      new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime()
    )
    
    // 按浏览量或评分排序获取热门工具
    const sortedByPopularity = [...allTools].sort((a: any, b: any) => 
      (b.viewCount || b.rating || 0) - (a.viewCount || a.rating || 0)
    )
    
    // 分类处理 - 将工具按分类分组，使用subcategory匹配  
    const categoriesData = Array.isArray(homepageData.categories) ? homepageData.categories : []
    
    const processedCategories = Array.isArray(categoriesData) ? categoriesData.map((category: any) => {
      let categoryTools = []
      
      if (category.level === 1) {
        // 主分类：匹配所有该分类下的二级分类的工具
        // 先找到该主分类下所有的二级分类codes
        const subCategoryCodes = categoriesData
          .filter((cat: any) => cat.level === 2 && cat.parent_id === category.id)
          .map((cat: any) => cat.code)
        
        categoryTools = allTools.filter((tool: any) => {
          // 直接category匹配
          if (tool.category === category.code) {
            return true
          }
          
          // subcategory匹配 - 匹配该主分类下的任意子分类
          if (tool.subcategory && subCategoryCodes.length > 0) {
            const toolSubCategories = tool.subcategory.split(',').map((s: string) => s.trim())
            return toolSubCategories.some(toolSubCat => subCategoryCodes.includes(toolSubCat))
          }
          
          return false
        })
      } else if (category.level === 2) {
        // 子分类：匹配工具subcategory中包含的code
        categoryTools = allTools.filter((tool: any) => {
          if (tool.subcategory) {
            const subCategories = tool.subcategory.split(',').map((s: string) => s.trim())
            return subCategories.includes(category.code)
          }
          return false
        })
      }
      
      return {
        ...category,
        tools: categoryTools
      }
    }) : []
    
    // 处理资讯数据 - 增强错误处理
    const newsData = Array.isArray(latestNewsData.data) ? latestNewsData.data : []
    const processedNews = Array.isArray(newsData) ? newsData.map((news: any) => ({
      id: news.id || `news-${Date.now()}-${Math.random()}`,
      title: news.title || '暂无标题',
      publishedAt: news.published_at || news.publishedAt || news.created_at || new Date().toISOString(),
      imageUrl: news.cover_image || news.coverImage || news.image_url || null
    })).filter(news => news.title !== '暂无标题') : []

    // 更新响应式数据
    hotTools.value = sortedByPopularity.slice(0, 8)
    latestTools.value = sortedByDate.slice(0, 8)
    categories.value = processedCategories
    weeklyNews.value = processedNews


    return {
      hotTools: hotTools.value,
      latestTools: latestTools.value,
      categories: categories.value,
      weeklyNews: weeklyNews.value
    }
  } catch (error) {
    // 发生错误时返回空数据，避免页面崩溃
    return {
      hotTools: [],
      latestTools: [],
      categories: [],
      weeklyNews: []
    }
  }
})

// 监听数据加载结果的变化
watch(homepageDataResult, (newData) => {
  if (newData) {
    hotTools.value = newData.hotTools || []
    latestTools.value = newData.latestTools || []
    categories.value = newData.categories || []
    weeklyNews.value = newData.weeklyNews || []
  }
}, { immediate: true })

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
