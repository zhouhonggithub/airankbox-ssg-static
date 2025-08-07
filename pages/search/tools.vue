<template>
  <div class="search-tools-page">
    <!-- 搜索栏区域 -->
    <div class="container mx-auto px-4">
      <SearchHero
        background-image="/images/search_tools.png"
        title="AI工具搜索"
        description="搜索和发现各种AI工具，快速找到适合您需求的AI工具"
        placeholder="搜索AI工具、应用..."
        v-model:search-query="searchInput"
        @search="performSearch"
        :show-ads="false"
      />
    </div>

    <!-- 主要内容区域 -->
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- 左侧：筛选面板 -->
        <div class="lg:col-span-1">
          <!-- 广告栏 -->
          <div class="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white mb-6">
            <h3 class="text-lg font-bold mb-2">发现最佳AI工具</h3>
            <p class="text-sm text-blue-100 mb-4">汇聚全球优质AI工具，助力您的工作效率</p>
            <button class="bg-white text-blue-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors">
              立即探索
            </button>
          </div>

          <!-- 一级分类下拉 -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">工具分类</h3>
            <div class="relative">
              <button
                @click="showDropdown = !showDropdown"
                class="w-full px-4 py-3 text-left border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white hover:border-blue-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-colors flex items-center justify-between"
              >
                <span>{{ selectedMainCategoryName || '全部分类' }}</span>
                <svg
                  :class="['w-5 h-5 text-gray-400 transition-transform', showDropdown ? 'transform rotate-180' : '']"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              
              <!-- 下拉菜单 -->
              <div
                v-show="showDropdown"
                class="absolute z-10 w-full mt-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto"
              >
                <button
                  @click="selectMainCategory('', '全部分类')"
                  :class="[
                    'w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors',
                    !selectedMainCategory ? 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
                  ]"
                >
                  全部分类
                </button>
                <button
                  v-for="category in mainCategories"
                  :key="category.id"
                  @click="selectMainCategory(category.id, category.name)"
                  :class="[
                    'w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors border-t border-gray-100 dark:border-gray-600',
                    selectedMainCategory === category.id ? 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
                  ]"
                >
                  {{ category.name }}
                </button>
              </div>
            </div>
          </div>

          <!-- 二级分类标签组 -->
          <div v-if="subCategories.length > 0" class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">子分类</h3>
            <div class="flex flex-wrap gap-2">
              <button
                @click="filterByCategory('')"
                :class="[
                  'flex items-center gap-2 px-3 py-1.5 text-sm rounded-xl border transition-all duration-200 hover:shadow-md',
                  !selectedCategory 
                    ? 'bg-blue-500 text-white border-blue-500 shadow-md transform scale-105' 
                    : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600'
                ]"
              >
                <span>全部子分类</span>
                <span class="px-1.5 py-0.5 text-xs rounded-full bg-white/20 text-current">
                  {{ getMainCategoryToolCount() }}
                </span>
              </button>
              <button
                v-for="category in subCategories"
                :key="category.id"
                @click="filterByCategory(category.code)"
                :class="[
                  'flex items-center gap-2 px-3 py-1.5 text-sm rounded-xl border transition-all duration-200 hover:shadow-md',
                  selectedCategory === category.code 
                    ? 'bg-blue-500 text-white border-blue-500 shadow-md transform scale-105' 
                    : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600'
                ]"
              >
                <span>{{ category.name }}</span>
                <span class="px-1.5 py-0.5 text-xs rounded-full bg-white/20 text-current">
                  {{ getSubCategoryToolCount(category) }}
                </span>
              </button>
            </div>
          </div>

          <!-- 推荐工具组件 -->
          <RecommendedTools :limit="8" />
        </div>

        <!-- 右侧：搜索结果 -->
        <div class="lg:col-span-3">
          <!-- 搜索结果头部 -->
          <div class="mb-6">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center gap-4">
                <h2 class="text-xl font-bold text-gray-900 dark:text-white">搜索结果</h2>
                <div class="text-sm text-gray-600 dark:text-gray-400">
                  找到 {{ filteredTools.length }} 个工具
                </div>
              </div>
              
              <!-- 简化的排序下拉菜单 -->
              <div class="relative">
                <button
                  @click="showSortDropdown = !showSortDropdown"
                  class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"/>
                  </svg>
                  {{ sortOptions.find(opt => opt.value === sortBy)?.label || '排序' }}
                  <svg
                    :class="['w-4 h-4 transition-transform', showSortDropdown ? 'transform rotate-180' : '']"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
                
                <!-- 排序下拉菜单 -->
                <div
                  v-show="showSortDropdown"
                  class="absolute right-0 z-10 mt-1 w-48 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg"
                >
                  <button
                    v-for="option in sortOptions"
                    :key="option.value"
                    @click="changeSortOrder(option.value)"
                    :class="[
                      'w-full px-4 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors border-b border-gray-100 dark:border-gray-600 last:border-b-0',
                      sortBy === option.value ? 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
                    ]"
                  >
                    {{ option.label }}
                  </button>
                </div>
              </div>
            </div>
            
            <!-- 搜索条件标签 -->
            <div v-if="searchQuery || selectedMainCategoryName || selectedCategory" class="flex flex-wrap gap-2">
              <!-- 搜索关键词标签 -->
              <div v-if="searchQuery" class="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-sm rounded-xl border border-blue-200 dark:border-blue-700">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                <span>关键词: {{ searchQuery }}</span>
                <button
                  @click="clearSearchQuery"
                  class="w-4 h-4 rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors flex items-center justify-center"
                >
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              
              <!-- 主分类标签 -->
              <div v-if="selectedMainCategoryName" class="inline-flex items-center gap-2 px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 text-sm rounded-xl border border-green-200 dark:border-green-700">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                </svg>
                <span>分类: {{ selectedMainCategoryName }}</span>
                <button
                  @click="clearMainCategory"
                  class="w-4 h-4 rounded-full hover:bg-green-200 dark:hover:bg-green-800 transition-colors flex items-center justify-center"
                >
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              
              <!-- 子分类标签 -->
              <div v-if="selectedCategory" class="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 text-sm rounded-xl border border-purple-200 dark:border-purple-700">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                </svg>
                <span>子分类: {{ getSelectedSubCategoryName() }}</span>
                <button
                  @click="clearSubCategory"
                  class="w-4 h-4 rounded-full hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors flex items-center justify-center"
                >
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              
              <!-- 清除所有条件 -->
              <button
                @click="clearAllFilters"
                class="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-xl border border-gray-200 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                清除所有
              </button>
            </div>
          </div>

          <!-- 加载状态 -->
          <div v-if="pending" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <LoadingSpinner v-for="i in 9" :key="i" type="pulse" size="lg" />
          </div>

          
          <!-- 无结果状态 -->
          <div v-if="!pending && filteredTools.length === 0" class="text-center py-16">
            <svg class="w-24 h-24 text-gray-300 mx-auto mb-6" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd"/>
            </svg>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">未找到相关工具</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6">
              换个关键词试试，或查看推荐工具
            </p>
            <button
              @click="clearFilters"
              class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              清除筛选条件
            </button>
          </div>

          <!-- 工具卡片列表 -->
          <div v-if="!pending && filteredTools.length > 0">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              <ToolCard
                v-for="tool in sortedTools"
                :key="tool.id"
                :tool="tool"
              />
            </div>

            <!-- 分页控制 -->
            <div v-if="totalPages > 1" class="flex justify-center mt-8">
              <div class="flex space-x-2">
                <button
                  v-for="page in visiblePages"
                  :key="page"
                  @click="goToPage(page)"
                  :class="[
                    'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                    currentPage === page
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  ]"
                >
                  {{ page }}
                </button>
              </div>
            </div>
          </div>

          <!-- 智能推荐区域 - 移到搜索结果下方 -->
          <div v-if="recommendedTools.length > 0 && searchQuery" class="mt-12">
            <div class="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
              <div class="flex items-center justify-between mb-6">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-xl font-bold text-gray-900 dark:text-white">智能推荐</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400">基于搜索关键词"{{ searchQuery }}"为您推荐相关工具</p>
                  </div>
                </div>
                <div class="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-sm font-medium pulse-blue dark:pulse-blue-dark">
                  {{ recommendedTools.length }}个推荐
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div
                  v-for="tool in recommendedTools"
                  :key="'rec-' + tool.id"
                  class="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 cursor-pointer recommended-tool-card group"
                  @click="goToTool(tool)"
                >
                  <div class="flex items-start gap-3">
                    <div class="w-12 h-12 rounded-lg bg-gray-50 dark:bg-gray-700 overflow-hidden flex-shrink-0">
                      <img
                        :src="tool.logoUrl || '/default-tool-icon.svg'"
                        :alt="tool.name"
                        class="w-full h-full object-contain"
                        @error="handleImageError"
                      />
                    </div>
                    <div class="flex-1 min-w-0">
                      <h4 class="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                        {{ tool.name }}
                      </h4>
                      <p class="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 mt-1">
                        {{ tool.description || '暂无描述' }}
                      </p>
                      <div class="flex items-center gap-2 mt-2">
                        <div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-2 py-0.5 rounded text-xs font-medium">
                          推荐 {{ Math.round(tool.relevanceScore) }}%
                        </div>
                        <div v-if="tool.rating || tool.score" class="flex items-center gap-1">
                          <svg class="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                          <span class="text-xs text-gray-500 dark:text-gray-400">{{ (tool.rating || tool.score || 0).toFixed(1) }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部推荐新闻 -->
    <div class="bg-gray-50 dark:bg-gray-900 py-16">
      <div class="container mx-auto px-4">
        <RelatedNewsRecommendation :limit="6" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { getCategoryName } from '~/utils/categoryHelper'
import { staticCombinedService } from '~/utils/staticDataService'

// 获取URL参数
const route = useRoute()
const router = useRouter()

// 响应式SEO数据
const seoTitle = ref('AI工具搜索')
const seoDescription = ref('搜索和发现各种AI工具，按分类筛选，快速找到适合您需求的AI工具。')
const seoKeywords = ref('AI工具, 人工智能, 搜索, 分类')

// 设置动态SEO
useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  keywords: seoKeywords,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogType: 'website',
  ogUrl: computed(() => route?.fullPath ? `https://airankbox.com${route.fullPath}` : 'https://airankbox.com/search/tools'),
  twitterCard: 'summary_large_image',
  twitterTitle: seoTitle,
  twitterDescription: seoDescription,
})

// 添加结构化数据
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SearchResultsPage',
        name: seoTitle.value,
        description: seoDescription.value,
        url: route?.fullPath ? `https://airankbox.com${route.fullPath}` : 'https://airankbox.com/search/tools',
        mainEntity: {
          '@type': 'WebSite',
          name: 'AI RankBox',
          url: 'https://airankbox.com',
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: 'https://airankbox.com/search/tools?q={search_term_string}'
            },
            'query-input': 'required name=search_term_string'
          }
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: '首页',
              item: 'https://airankbox.com'
            },
            {
              '@type': 'ListItem', 
              position: 2,
              name: 'AI工具搜索',
              item: 'https://airankbox.com/search/tools'
            }
          ]
        }
      }))
    }
  ]
})

// SEO更新函数
const updateSEO = () => {
  const categoryParam = route?.query?.category as string
  const searchParam = route?.query?.q as string
  
  let title = 'AI工具搜索'
  let description = '搜索和发现各种AI工具，按分类筛选，快速找到适合您需求的AI工具。'
  let keywords = ['AI工具', '人工智能', '搜索', '分类']
  
  // 根据分类参数优化SEO
  if (categoryParam && selectedMainCategoryName.value) {
    title = `${selectedMainCategoryName.value}AI工具搜索 - 专业${selectedMainCategoryName.value}工具推荐`
    description = `发现最佳${selectedMainCategoryName.value}AI工具，${selectedMainCategoryName.value}相关人工智能应用推荐，提升您的${selectedMainCategoryName.value}工作效率。`
    keywords.push(selectedMainCategoryName.value, `${selectedMainCategoryName.value}AI工具`, `${selectedMainCategoryName.value}人工智能`)
  }
  
  // 根据搜索关键词优化SEO
  if (searchParam) {
    title = `"${searchParam}"AI工具搜索结果 - 相关AI工具推荐`
    description = `搜索"${searchParam}"相关的AI工具，为您推荐最相关的人工智能应用和解决方案。`
    keywords.push(searchParam, `${searchParam}AI工具`, `${searchParam}人工智能`)
  }
  
  // 组合分类和搜索
  if (categoryParam && searchParam && selectedMainCategoryName.value) {
    title = `"${searchParam}"${selectedMainCategoryName.value}AI工具 - 专业搜索结果`
    description = `在${selectedMainCategoryName.value}分类中搜索"${searchParam}"相关AI工具，精准匹配您的需求。`
  }
  
  seoTitle.value = title
  seoDescription.value = description
  seoKeywords.value = keywords.join(', ')
}

// 响应式数据
const allTools = ref<any[]>([])
const allCategories = ref<any[]>([])
const searchQuery = ref('')
const searchInput = ref('')
const selectedCategory = ref('')
const selectedMainCategory = ref('')
const selectedMainCategoryName = ref('')
const showDropdown = ref(false)
const showSortDropdown = ref(false)
const sortBy = ref('relevance')
const currentPage = ref(1)
const itemsPerPage = 30

// 排序选项
const sortOptions = [
  { value: 'relevance', label: '相关度' },
  { value: 'rating', label: '评分高到低' },
  { value: 'views', label: '浏览量高到低' },
  { value: 'name', label: '名称A-Z' }
]


// 导入数据一致性工具
import { ensureArray, normalizeToolData, useSafeAsyncData } from '~/utils/dataConsistency'

// 获取所有工具数据和分类数据
const { pending, data: searchData } = await useSafeAsyncData('search-tools-data', async () => {
  try {
    console.log('开始获取数据...')
    
    // 使用与首页相同的数据服务
    const [homepageData, categoriesResponse] = await Promise.all([
      staticCombinedService.getHomepageData(),
      $fetch('/api/data/categories.json').catch(err => {
        console.error('获取categories.json失败:', err)
        return null
      })
    ])
    
    console.log('homepage data:', homepageData)
    console.log('categories response:', categoriesResponse)
    
    // 处理分类数据
    if (categoriesResponse && categoriesResponse.data) {
      allCategories.value = categoriesResponse.data
    }
    
    // 处理工具数据 - 使用与首页相同的数据结构
    let allToolsData = []
    if (homepageData && Array.isArray(homepageData.tools)) {
      allToolsData = homepageData.tools
      console.log('从 staticCombinedService 获取到工具数据:', allToolsData.length)
    } else {
      console.error('首页数据结构不正确:', homepageData)
    }
    
    // 使用数据一致性工具处理工具数据
    console.log('原始工具数据数量:', allToolsData.length)
    const validTools = ensureArray(allToolsData).filter((tool: any) => {
      return tool && tool.id && tool.id.trim() !== '' && tool.name && tool.name.trim() !== ''
    })
    console.log('有效工具数量:', validTools.length)
    
    const processedTools = validTools.map((item: any) => normalizeToolData({
      ...item,
      // 保留搜索页面特有的字段
      logoUrl: item.logo_url || item.logoUrl || '',
      websiteUrl: item.website_url || item.websiteUrl || '',
      price: item.price || 0,
      company: item.company || '',
      is_trending: item.is_trending || false,
      ranknum: item.ranknum || 0
    })).filter(Boolean)
    
    console.log('=== 数据加载完成 ===')
    console.log('最终处理的工具数据:', processedTools.length)
    
    // 检查前几个工具的示例
    if (processedTools.length > 0) {
      console.log('前3个工具示例:', processedTools.slice(0, 3).map(t => ({ name: t.name, id: t.id })))
    }
    
    // 检查cursor是否存在
    const cursorTool = processedTools.find(tool => tool.name && tool.name.toLowerCase().includes('cursor'))
    console.log('Cursor工具:', cursorTool ? { name: cursorTool.name, id: cursorTool.id } : '未找到')
    console.log('=== 结束 ===')
    
    return {
      allTools: processedTools,
      allCategories: allCategories.value || []
    }
  } catch (error) {
    console.error('=== 数据加载失败 ===')
    console.error('获取工具数据失败:', error)
    console.error('Error details:', error.message || error)
    console.error('=== 结束 ===')
    return {
      allTools: [],
      allCategories: []
    }
  }
}, {
  default: () => ({ allTools: [], allCategories: [] })
})

// 监听搜索数据变化并更新响应式变量
watch(searchData, (newData) => {
  if (newData) {
    allTools.value = newData.allTools || []
    allCategories.value = newData.allCategories || []
  }
}, { immediate: true })

// 页面挂载后确保数据正确加载
onMounted(() => {
  if (searchData.value) {
    allTools.value = searchData.value.allTools || []
    allCategories.value = searchData.value.allCategories || []
  }
})

// 计算一级分类
const mainCategories = computed(() => {
  return allCategories.value.filter(cat => cat.level === 1).sort((a, b) => a.sort_order - b.sort_order)
})

// 计算二级分类（基于选中的一级分类）
const subCategories = computed(() => {
  if (!selectedMainCategory.value) return []
  return allCategories.value
    .filter(cat => cat.level === 2 && cat.parent_id === selectedMainCategory.value)
    .sort((a, b) => a.sort_order - b.sort_order)
})

// 智能推荐工具（基于搜索关键词）
const recommendedTools = computed(() => {
  if (!searchQuery.value || searchQuery.value.length < 2) return []
  
  const query = searchQuery.value.toLowerCase()
  const recommendations = []
  
  // 获取所有工具
  const allToolsList = allTools.value
  
  // 智能推荐算法
  for (const tool of allToolsList) {
    let score = 0
    
    // 名称完全匹配 +100分
    if (tool.name.toLowerCase() === query) {
      score += 100
    }
    // 名称包含关键词 +50分
    else if (tool.name.toLowerCase().includes(query)) {
      score += 50
    }
    
    // 描述包含关键词 +30分
    if (tool.description && tool.description.toLowerCase().includes(query)) {
      score += 30
    }
    
    // 标签匹配 +20分
    if (tool.tags && tool.tags.some((tag: string) => tag.toLowerCase().includes(query))) {
      score += 20
    }
    
    // 分类名称匹配 +15分
    if (tool.subcategory_names && tool.subcategory_names.toLowerCase().includes(query)) {
      score += 15
    }
    
    // 评分加权 (高评分工具优先推荐)
    if (tool.rating || tool.score) {
      score += (tool.rating || tool.score) * 2
    }
    
    // 浏览量加权 (热门工具优先推荐)
    if (tool.view_count) {
      score += Math.min(tool.view_count / 1000, 10) // 最多加10分
    }
    
    // 只推荐有一定相关性的工具
    if (score >= 15) {
      recommendations.push({
        ...tool,
        relevanceScore: score
      })
    }
  }
  
  // 按相关性得分排序，返回前12个
  return recommendations
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 12)
})

// 选择主分类
const selectMainCategory = (categoryId: string, categoryName: string) => {
  selectedMainCategory.value = categoryId
  selectedMainCategoryName.value = categoryName
  selectedCategory.value = ''
  showDropdown.value = false
  currentPage.value = 1
  updateURL()
  updateSEO()
}

// 点击外部关闭下拉菜单
const closeDropdown = (event: Event) => {
  const target = event.target as HTMLElement
  if (!target.closest('.relative')) {
    showDropdown.value = false
    showSortDropdown.value = false
  }
}

onMounted(() => {
  // 页面加载时滚动到顶部
  window.scrollTo({ top: 0, behavior: 'smooth' })
  
  searchQuery.value = (route.query.q as string) || ''
  searchInput.value = searchQuery.value
  
  // 调试信息 - 等待数据加载完成
  nextTick(() => {
    console.log('=== onMounted 调试信息 ===')
    console.log('Pending status:', pending.value)
    console.log('Search query:', searchQuery.value)
    console.log('Total tools loaded:', allTools.value.length)
    console.log('Filtered tools:', filteredTools.value.length)
    console.log('=== 结束 ===')
  })
  
  // 添加一个时间延迟的检查
  setTimeout(() => {
    console.log('=== 5秒后状态检查 ===')
    console.log('Pending status:', pending.value)
    console.log('Total tools loaded:', allTools.value.length)
    console.log('Filtered tools:', filteredTools.value.length)
    console.log('=== 结束 ===')
  }, 5000)
  
  // 处理分类参数 - 从首页分类跳转过来的category参数应该设置为主分类
  const categoryParam = (route.query.category as string) || ''
  if (categoryParam) {
    console.log('检测到分类参数:', categoryParam)
    // 等待分类数据加载完成
    const initializeCategory = () => {
      if (allCategories.value.length > 0) {
        // 通过分类code找到对应的分类ID
        const category = allCategories.value.find(cat => cat.code === categoryParam && cat.level === 1)
        if (category) {
          selectedMainCategory.value = category.id.toString()
          selectedMainCategoryName.value = category.name
          console.log('初始化设置主分类:', category.name)
          updateSEO()
        } else {
          console.log('未找到匹配的分类:', categoryParam)
        }
      } else {
        // 如果数据还没加载完，稍后重试
        setTimeout(initializeCategory, 100)
      }
    }
    initializeCategory()
  }
  
  selectedCategory.value = (route.query.subCategory as string) || ''
  selectedMainCategory.value = selectedMainCategory.value || (route.query.mainCategory as string) || ''
  sortBy.value = (route.query.sort as string) || 'relevance'
  
  // 初始SEO更新
  updateSEO()
  
  // 添加全局点击事件监听
  document.addEventListener('click', closeDropdown)
})

// 监听分类数据变化，处理URL参数
watch([allCategories, route], () => {
  const categoryParam = (route.query.category as string) || ''
  if (categoryParam && allCategories.value.length > 0) {
    // 通过分类code找到对应的分类ID
    const category = allCategories.value.find(cat => cat.code === categoryParam && cat.level === 1)
    if (category && selectedMainCategory.value !== category.id.toString()) {
      selectedMainCategory.value = category.id.toString()
      selectedMainCategoryName.value = category.name
      // 清空子分类选择，因为主分类变了
      selectedCategory.value = ''
      updateSEO()
      console.log('设置主分类:', category.name, '子分类数量:', subCategories.value.length)
    }
  }
  
  // 更新主分类名称
  if (selectedMainCategory.value && allCategories.value.length > 0) {
    const category = allCategories.value.find(cat => cat.id.toString() === selectedMainCategory.value)
    if (category) {
      selectedMainCategoryName.value = category.name
      updateSEO()
    }
  }
})

// 监听搜索关键词变化，更新SEO
watch(searchQuery, () => {
  updateSEO()
})

// 监听数据加载状态
watch([allTools, pending], () => {
  console.log('=== 数据状态变化 ===')
  console.log('Tools count:', allTools.value.length)
  console.log('Pending status:', pending.value)
  console.log('Filtered tools:', filteredTools.value.length)
  console.log('=== 结束 ===')
})

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown)
})

// 过滤工具
const filteredTools = computed(() => {
  let tools = [...allTools.value] // 创建副本避免修改原数组
  
  console.log('=== 开始过滤 ===')
  console.log('Original tools count:', tools.length)
  console.log('Search query:', searchQuery.value)
  console.log('Selected main category:', selectedMainCategory.value, selectedMainCategoryName.value)
  console.log('Selected sub category:', selectedCategory.value)
  
  // 如果没有任何筛选条件，直接返回所有工具
  if (!searchQuery.value && !selectedMainCategory.value && !selectedCategory.value) {
    console.log('没有筛选条件，返回所有工具:', tools.length)
    console.log('=== 过滤完成 ===')
    return tools
  }
  
  // 按搜索关键词过滤
  if (searchQuery.value && searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase().trim()
    tools = tools.filter(tool => {
      if (!tool) {
        console.log('Empty tool found')
        return false
      }
      
      const matches = {
        name: tool.name && tool.name.toLowerCase().includes(query),
        description: tool.description && tool.description.toLowerCase().includes(query),
        tags: tool.tags && Array.isArray(tool.tags) && tool.tags.some((tag: string) => tag && tag.toLowerCase().includes(query)),
        subcategory: tool.subcategory_names && tool.subcategory_names.toLowerCase().includes(query),
        roles: tool.rolenames && tool.rolenames.toLowerCase().includes(query)
      }
      
      const hasMatch = matches.name || matches.description || matches.tags || matches.subcategory || matches.roles
      
      // 对于cursor的特殊调试
      if (query === 'cursor' && (tool.name && tool.name.toLowerCase().includes('cursor'))) {
        console.log('Found cursor tool:', {
          name: tool.name,
          description: tool.description,
          matches,
          hasMatch
        })
      }
      
      return hasMatch
    })
    
    console.log('After search filter:', tools.length)
  }

  // 按一级分类过滤
  if (selectedMainCategory.value) {
    // 获取选中主分类下的所有子分类
    const selectedMainCat = allCategories.value.find(cat => cat.id.toString() === selectedMainCategory.value)
    if (selectedMainCat) {
      const mainCategoryCode = selectedMainCat.code
      tools = tools.filter(tool => {
        // 检查工具的分类是否属于选中的主分类
        if (tool.subcategory_names) {
          const toolCategories = tool.subcategory_names.split(',').map((cat: string) => cat.trim())
          // 查找工具分类对应的分类对象
          return toolCategories.some((toolCat: string) => {
            const category = allCategories.value.find(cat => cat.name === toolCat)
            if (category) {
              // 如果是二级分类，检查其父级
              if (category.level === 2) {
                const parentCategory = allCategories.value.find(cat => cat.id === category.parent_id)
                return parentCategory?.code === mainCategoryCode
              }
              // 如果是一级分类，直接比较
              return category.code === mainCategoryCode
            }
            return false
          })
        }
        return false
      })
    }
  }

  // 按二级分类过滤
  if (selectedCategory.value) {
    const selectedSubCat = allCategories.value.find(cat => cat.code === selectedCategory.value)
    if (selectedSubCat) {
      tools = tools.filter(tool => {
        if (tool.subcategory_names) {
          const toolCategories = tool.subcategory_names.split(',').map((cat: string) => cat.trim())
          return toolCategories.includes(selectedSubCat.name)
        }
        return false
      })
    }
  }

  console.log('=== 过滤完成 ===')
  console.log('Final filtered tools:', tools.length)
  console.log('=== 结束 ===')
  return tools
})

// 排序工具
const sortedTools = computed(() => {
  let tools = [...filteredTools.value]
  
  switch (sortBy.value) {
    case 'rating':
      tools.sort((a, b) => (b.rating || b.score || 0) - (a.rating || a.score || 0))
      break
    case 'views':
      tools.sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
      break
    case 'name':
      tools.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'relevance':
    default:
      // 相关度排序 - 如果有搜索词，按匹配度排序
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        tools.sort((a, b) => {
          const aScore = (a.name.toLowerCase().includes(query) ? 2 : 0) +
                         (a.description.toLowerCase().includes(query) ? 1 : 0)
          const bScore = (b.name.toLowerCase().includes(query) ? 2 : 0) +
                         (b.description.toLowerCase().includes(query) ? 1 : 0)
          return bScore - aScore
        })
      }
      break
  }
  
  // 分页
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return tools.slice(start, end)
})

// 分页计算
const totalPages = computed(() => Math.ceil(filteredTools.value.length / itemsPerPage))
const visiblePages = computed(() => {
  const current = currentPage.value
  const total = totalPages.value
  const range = 2

  let start = Math.max(1, current - range)
  let end = Math.min(total, current + range)

  if (end - start < range * 2) {
    if (start === 1) {
      end = Math.min(total, start + range * 2)
    } else {
      start = Math.max(1, end - range * 2)
    }
  }

  const pages = []
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

// 方法
const performSearch = () => {
  searchQuery.value = searchInput.value
  currentPage.value = 1
  updateURL()
}

const filterByCategory = (category: string) => {
  selectedCategory.value = category
  currentPage.value = 1
  updateURL()
}

const changeSortOrder = (order: string) => {
  sortBy.value = order
  showSortDropdown.value = false
  currentPage.value = 1
  updateURL()
}

const goToPage = (page: number) => {
  currentPage.value = page
  updateURL()
}

const clearFilters = () => {
  searchQuery.value = ''
  searchInput.value = ''
  selectedCategory.value = ''
  selectedMainCategory.value = ''
  selectedMainCategoryName.value = ''
  showDropdown.value = false
  sortBy.value = 'relevance'
  currentPage.value = 1
  updateURL()
}

// 清除搜索关键词
const clearSearchQuery = () => {
  searchQuery.value = ''
  searchInput.value = ''
  currentPage.value = 1
  updateURL()
}

// 清除主分类
const clearMainCategory = () => {
  selectedMainCategory.value = ''
  selectedMainCategoryName.value = ''
  selectedCategory.value = '' // 也清除子分类
  currentPage.value = 1
  updateURL()
}

// 清除子分类
const clearSubCategory = () => {
  selectedCategory.value = ''
  currentPage.value = 1
  updateURL()
}

// 清除所有条件
const clearAllFilters = () => {
  clearFilters()
}

// 获取选中的子分类名称
const getSelectedSubCategoryName = () => {
  if (!selectedCategory.value) return ''
  const subCat = allCategories.value.find(cat => cat.code === selectedCategory.value)
  return subCat?.name || selectedCategory.value
}

const updateURL = () => {
  const query: any = {}
  if (searchQuery.value) query.q = searchQuery.value
  
  // 如果选择了主分类，使用分类的code而不是ID
  if (selectedMainCategory.value) {
    const category = allCategories.value.find(cat => cat.id.toString() === selectedMainCategory.value)
    if (category) {
      query.category = category.code
    }
  }
  
  if (selectedCategory.value) query.subCategory = selectedCategory.value
  if (sortBy.value !== 'relevance') query.sort = sortBy.value
  if (currentPage.value > 1) query.page = currentPage.value

  router.push({
    path: '/search/tools',
    query
  })
}

// 跳转到工具详情页
// 检测是否为移动端
const isMobile = () => {
  if (process.client) {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  }
  return false
}

const goToTool = (tool: any) => {
  const url = `/tools/${tool.id}`
  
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

// 获取主分类的工具数量
const getMainCategoryToolCount = () => {
  if (!selectedMainCategory.value) return allTools.value.length
  
  const selectedMainCat = allCategories.value.find(cat => cat.id.toString() === selectedMainCategory.value)
  if (!selectedMainCat) return 0
  
  const mainCategoryCode = selectedMainCat.code
  return allTools.value.filter(tool => {
    if (tool.subcategory_names) {
      const toolCategories = tool.subcategory_names.split(',').map((cat: string) => cat.trim())
      return toolCategories.some((toolCat: string) => {
        const category = allCategories.value.find(cat => cat.name === toolCat)
        if (category) {
          if (category.level === 2) {
            const parentCategory = allCategories.value.find(cat => cat.id === category.parent_id)
            return parentCategory?.code === mainCategoryCode
          }
          return category.code === mainCategoryCode
        }
        return false
      })
    }
    return false
  }).length
}

// 获取子分类的工具数量
const getSubCategoryToolCount = (category: any) => {
  return allTools.value.filter(tool => {
    if (tool.subcategory_names) {
      const toolCategories = tool.subcategory_names.split(',').map((cat: string) => cat.trim())
      return toolCategories.includes(category.name)
    }
    return false
  }).length
}

// SEO设置
useSeoMeta({
  title: searchQuery.value ? `"${searchQuery.value}" - AI工具搜索结果` : 'AI工具搜索',
  description: 'AI工具箱提供AI工具搜索功能，帮您快速找到合适的AI工具，支持按分类筛选和关键词搜索。',
  ogTitle: searchQuery.value ? `"${searchQuery.value}" - AI工具搜索结果` : 'AI工具搜索',
  ogDescription: 'AI工具箱提供AI工具搜索功能，帮您快速找到合适的AI工具，支持按分类筛选和关键词搜索。'
})
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 推荐区域动画效果 */
.recommended-enter-active {
  transition: all 0.3s ease-in-out;
}

.recommended-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.recommended-enter-to {
  opacity: 1;
  transform: translateY(0);
}

/* 推荐工具卡片悬停效果增强 */
.recommended-tool-card {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.recommended-tool-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* 推荐标签闪烁效果 */
@keyframes pulse-blue {
  0%, 100% {
    background-color: rgb(219, 234, 254);
    color: rgb(29, 78, 216);
  }
  50% {
    background-color: rgb(147, 197, 253);
    color: rgb(30, 64, 175);
  }
}

.dark .pulse-blue-dark {
  animation: pulse-blue-dark 2s infinite;
}

@keyframes pulse-blue-dark {
  0%, 100% {
    background-color: rgb(30, 58, 138);
    color: rgb(147, 197, 253);
  }
  50% {
    background-color: rgb(59, 130, 246);
    color: rgb(219, 234, 254);
  }
}
</style>