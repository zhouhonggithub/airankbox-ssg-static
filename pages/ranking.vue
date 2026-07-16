<template>
  <div class="ranking-page">
    <!-- 排行榜横幅区域 -->
    <div class="flex flex-col w-full max-w-2xl mx-auto items-center justify-center py-8 dark:bg-gray-900">
      <img
        src="/images/bg_rank.png"
        alt="AI排行榜"
        class="h-20 object-contain mb-4"
      />
      <div class="text-center">
        
        <p class="text-center text-gray-500 mb-4">
          权威排行榜，本次数据由以下AI模型提供支持。
        </p>
        <!-- AI模型展示 -->
        <div class="flex flex-wrap gap-3 justify-center">
          <div
            v-for="model in aiModels"
            :key="model.name"
            class="flex items-center gap-2 bg-gradient-to-r rounded-xl px-4 py-2 text-sm font-medium shadow-sm hover:shadow-md transition-all duration-200"
            :class="model.class"
          >
            <div class="w-2 h-2 rounded-full animate-pulse" :class="model.dotClass"></div>
            <span>{{ model.name }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 用户角色分类标签 -->
    <div class="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex flex-wrap gap-3 justify-center md:justify-start">
          <NuxtLink
            v-for="role in roles"
            :key="role.id"
            :to="role.id === 'all' ? '/ranking' : `/ranking/${role.id}`"
            class="inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 hover:scale-105"
            :class="
              activeRole === role.id
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            "
          >
            <span>{{ role.name }}</span>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- 左侧：侧边栏 -->
        <div class="lg:col-span-1 order-2 lg:order-1 space-y-6">
          <!-- 广告位 - 排行榜左上方 -->
          <AdDisplay position="ranking_left_top" />
          
          <!-- 广告位 - 排行榜左下方 -->
          <AdDisplay position="ranking_left_bottom" />

          <!-- 推荐工具 - 添加浮动效果 -->
          <ClientOnly>
            <FloatingScroll 
              :top-offset="10"
              :enabled="true"
            >
              <RecommendedTools :limit="8" />
            </FloatingScroll>
          </ClientOnly>
        </div>

        <!-- 右侧：排名列表 -->
        <div class="lg:col-span-3 order-1 lg:order-2">
          <!-- 角色痛点说明 -->
          <div class="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg">
            <p class="text-blue-800 dark:text-blue-200 text-sm font-medium leading-relaxed">
              {{ getRolePainPoint(activeRole) }}
            </p>
          </div>

          <!-- 排名列表 -->
          <div class="space-y-4">
            <div v-if="pending" class="space-y-4">
              <LoadingSpinner v-for="i in 10" :key="i" type="pulse" size="lg" />
            </div>

            <div v-else-if="displayedTools.length === 0" class="text-center py-12">
              <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
              </svg>
              <p class="text-gray-500 text-lg">该角色暂无排名数据</p>
            </div>

            <!-- 工具排名卡片 -->
            <FloatingTooltip
              v-for="(tool, index) in displayedTools"
              :key="tool.id"
              :content="tool.description || '暂无描述'"
              placement="top"
              :delay="300"
            >
              <article
                class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer group"
                @click="visitTool(tool)"
              >
              <div class="flex items-center space-x-6">
                <!-- 左侧：Logo -->
                <div class="flex-shrink-0">
                  <div class="w-20 h-20 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-600 shadow-lg">
                    <img
                      :src="tool.logoUrl || '/default-tool-icon.svg'"
                      :alt="tool.name"
                      class="w-full h-full object-cover"
                      @error="handleImageError"
                    />
                  </div>
                </div>

                <!-- 右侧：内容区域 -->
                <div class="flex-1 min-w-0">
                  <!-- 顶部：排名 + 工具名 + 评分 -->
                  <div class="mb-2 flex items-center">
                    <!-- 排名徽章 -->
                    <div class="flex-shrink-0 mr-3">
                      <!-- 前三名：奖杯 -->
                      <div v-if="index + 1 <= 3" class="w-8 h-8 flex items-center justify-center">
                        <div
                          class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                          :class="getRankBadgeClass(index + 1)"
                        >
                          {{ index + 1 }}
                        </div>
                      </div>
                      <!-- 其他排名：数字徽章 -->
                      <div v-else class="w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <span class="text-gray-600 dark:text-gray-300 font-semibold text-sm">{{ index + 1 }}</span>
                      </div>
                    </div>

                    <!-- 工具名称 -->
                    <h3 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mr-4 truncate" :title="tool.name">
                      {{ tool.name }}
                    </h3>

                    <!-- 评分 -->
                    <div v-if="tool.rating" class="flex items-center space-x-1">
                      <div class="flex">
                        <svg
                          v-for="i in 5"
                          :key="i"
                          class="w-4 h-4"
                          :class="i <= Math.floor(tool.rating) ? 'text-yellow-400' : 'text-gray-300'"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                      </div>
                      <span class="text-sm text-gray-600 dark:text-gray-400 ml-1">{{ tool.rating.toFixed(1) }}</span>
                    </div>
                  </div>

                  <!-- 描述 -->
                  <p class="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                    {{ tool.description }}
                  </p>

                  <!-- 标签和统计 -->
                  <div class="flex items-center justify-between">
                    <div class="flex flex-wrap gap-2">
                      <span
                        v-for="subcategory in getSubcategoryNames(tool.subcategory_names).slice(0, 3)"
                        :key="subcategory"
                        class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-md"
                      >
                        {{ subcategory }}
                      </span>
                    </div>
                    
                    <div class="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                      <span v-if="tool.view_count" class="flex items-center">
                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                        </svg>
                        {{ formatNumber(tool.view_count) }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- TOP20分割线 -->
              <div v-if="index === 19" class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div class="text-center">
                  <span class="bg-gray-100 dark:bg-gray-700 px-4 py-2 text-sm font-medium text-gray-500 dark:text-gray-400 rounded-lg">
                    TOP20 · 以下展示其他优质工具
                  </span>
                </div>
              </div>
            </article>
            </FloatingTooltip>
          </div>

          <!-- 分页 -->
          <div v-if="totalPages > 1" class="mt-8 flex justify-center">
            <nav class="flex items-center space-x-2">
              <button
                @click="currentPage > 1 && (currentPage--)"
                :disabled="currentPage <= 1"
                class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                上一页
              </button>
              
              <span class="px-4 py-2 text-sm text-gray-700">
                第 {{ currentPage }} 页，共 {{ totalPages }} 页
              </span>
              
              <button
                @click="currentPage < totalPages && (currentPage++)"
                :disabled="currentPage >= totalPages"
                class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                下一页
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Tool } from '~/types/tools'

// 导入Analytics服务
import { useAnalytics } from '~/utils/analyticsService'
const analytics = useAnalytics()

// 动态SEO数据
const seoTitle = ref('AI工具排行榜 - 权威AI工具评测排名')
const seoDescription = ref('基于用户评价和专业评测的AI工具权威排行榜，涵盖各个领域的优质AI工具推荐。')
const pageTitle = ref('AI工具排行榜')

// 更新SEO信息的函数
const updateSEO = () => {
  console.log('🏆 排行榜页面: 更新SEO信息:', {
    activeRole: activeRole.value,
    rolesCount: roles.value.length
  })
  
  const currentRoleData = roles.value.find(r => r.id === activeRole.value)
  if (currentRoleData && activeRole.value !== 'all') {
    pageTitle.value = `${currentRoleData.name}AI工具排行榜`
    seoTitle.value = `${currentRoleData.name}AI工具排行榜 - 专业${currentRoleData.name}AI工具推荐`
    seoDescription.value = `专为${currentRoleData.name}精选的AI工具排行榜。${currentRoleData.sceneText}`
  } else {
    pageTitle.value = 'AI工具排行榜'
    seoTitle.value = 'AI工具排行榜 - 权威AI工具评测排名'
    seoDescription.value = '基于用户评价和专业评测的AI工具权威排行榜，涵盖各个领域的优质AI工具推荐。'
  }
}

// SEO设置
useSeoMeta({
  title: seoTitle,
  ogTitle: seoTitle,
  description: seoDescription,
  ogDescription: seoDescription,
  ogImage: '/images/ranking-og-image.jpg',
})

// AI模型数据
const aiModels = [
  {
    name: 'DeepSeek-V3',
    class: 'from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300',
    dotClass: 'bg-blue-500'
  },
  {
    name: 'ChatGPT-4o',
    class: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-700 text-green-700 dark:text-green-300',
    dotClass: 'bg-green-500'
  },
  {
    name: 'Claude-4-Sonnet',
    class: 'from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 border border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-300',
    dotClass: 'bg-purple-500'
  },
  {
    name: 'Gemini-2.5-Pro',
    class: 'from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border border-orange-200 dark:border-orange-700 text-orange-700 dark:text-orange-300',
    dotClass: 'bg-orange-500'
  }
]

// 用户角色数据 - 从 useLazyAsyncData 结果中获取
const roles = computed(() => {
  const result = data.value?.roles || [{ id: 'all', name: '通用机器人', code: 'all' }]
  console.log('🎭 排行榜页面: computed roles 计算结果:', {
    resultLength: result.length,
    pending: pending.value,
    hasData: !!data.value,
    isClient: process.client,
    isServer: process.server,
    roleNames: result.map(r => r.name)
  })
  return result
})

// 导入 API 服务
import { staticRankingService } from '~/utils/staticDataService'

// 获取路由参数
const route = useRoute()
const router = useRouter()

// 响应式数据
const activeRole = ref('all')
const currentPage = ref(1)
const pageSize = 20
const totalPages = ref(1)
const displayedTools = ref<any[]>([])

// 加载排行榜数据的函数
const loadRankingData = async (role: string) => {
  try {
    const roleParam = role === 'all' ? 'overall' : role
    console.log('🏆 排行榜页面: 开始加载排行榜数据', {
      originalRole: role,
      roleParam,
      limit: 50
    })
    
    const rankingData = await staticRankingService.getRankingData(roleParam, 50)
    
    console.log('🏆 排行榜页面: 排行榜数据响应:', {
      hasRankingData: !!rankingData,
      success: rankingData?.success,
      dataLength: Array.isArray(rankingData?.data) ? rankingData.data.length : 0,
      category: rankingData?.category,
      categoryName: rankingData?.category_name
    })
    
    if (!rankingData || !rankingData.success) {
      console.warn('🏆 排行榜页面: 排行榜数据获取失败:', rankingData)
      return []
    }
    
    // 处理排行榜数据
    const rankingResults = rankingData?.data || []
    const processedTools = Array.isArray(rankingResults) ? 
      rankingResults.map((tool: any) => ({
        id: tool.id,
        name: tool.name || tool.title,
        description: tool.description || tool.summary,
        logoUrl: tool.logo_url || tool.logoUrl || tool.icon,
        category: tool.category,
        subcategory_names: tool.subcategory_names || tool.subcategoryNames,
        tags: tool.tags ? (Array.isArray(tool.tags) ? tool.tags : tool.tags.split(',').filter(Boolean)) : 
              tool.subcategory ? tool.subcategory.split(',').filter(Boolean) : [],
        rating: tool.score || tool.rating || tool.final_score || 4.5,
        view_count: tool.view_count || tool.viewCount || 0,
        created_at: tool.created_at || tool.createdAt
      })) : []

    console.log('🏆 排行榜页面: 数据处理完成:', {
      processedToolsCount: processedTools.length,
      firstTool: processedTools[0],
      sampleNames: processedTools.slice(0, 3).map(t => t.name)
    })
    
    return processedTools
  } catch (error) {
    console.error('🏆 排行榜页面: 获取排行榜数据失败:', error)
    return []
  }
}

// 静态数据加载 - 将角色数据也纳入 useLazyAsyncData 以确保内联
const { pending, data, refresh } = await useLazyAsyncData('ranking-initial', async () => {
  console.log('🏆 排行榜页面: useLazyAsyncData 开始执行')
  
  // 在 useLazyAsyncData 中获取角色数据，确保内联到HTML
  const rolesData = await staticRankingService.getAvailableRankingCategories()
  
  let rolesList = [{ id: 'all', name: '通用机器人', code: 'all' }]
  
  if (rolesData && rolesData.success && Array.isArray(rolesData.data)) {
    const roleCategories = rolesData.data.filter((cat: any) => cat.type === 'role')
    rolesList = [
      { id: 'all', name: '通用机器人', code: 'all' },
      ...roleCategories.map((role: any) => ({
        id: role.code,
        name: role.name,
        code: role.code,
        sceneText: role.description,
        roleIcon: role.roleIcon
      }))
    ]
  }
  
  console.log('🏆 排行榜页面: useLazyAsyncData 角色数据处理完成:', {
    rolesCount: rolesList.length,
    roleNames: rolesList.map(r => r.name)
  })
  
  const tools = await loadRankingData(activeRole.value)
  
  return { 
    tools, 
    roles: rolesList,
    role: activeRole.value 
  }
}, {
  server: true,
  lazy: true,  // 改为 lazy 避免阻塞
  default: () => ({ tools: [], roles: [{ id: 'all', name: '通用机器人', code: 'all' }], role: 'all' }),
  key: 'ranking-data',
  // 确保 SSR 和客户端一致性
  ssr: true,
  dedupe: 'defer'
})

// 更新显示的工具数据
const updateDisplayedTools = () => {
  console.log('🏆 排行榜页面: 更新显示工具数据:', {
    hasData: !!data.value,
    hasTools: !!(data.value?.tools),
    toolsCount: Array.isArray(data.value?.tools) ? data.value.tools.length : 0
  })
  
  if (data.value?.tools) {
    displayedTools.value = data.value.tools
    totalPages.value = 1
  }
}

// 监听数据变化并初始化
watch(data, updateDisplayedTools, { immediate: true })

// 监听角色变化
watch(activeRole, async (newRole) => {
  currentPage.value = 1
  const tools = await loadRankingData(newRole)
  displayedTools.value = tools
  totalPages.value = 1
  updateSEO()
})

// 初始化角色选择（根据URL路径）
const initializeRoleFromPath = () => {
  const pathSegments = route.path.split('/')
  console.log('当前路径分段:', pathSegments)
  
  if (pathSegments.length >= 3 && pathSegments[1] === 'ranking') {
    // 有角色参数的情况，如 /ranking/developer
    const roleFromPath = pathSegments[2]
    const roleExists = roles.value.find(r => r.id === roleFromPath || r.code === roleFromPath)
    if (roleExists) {
      activeRole.value = roleExists.id
      console.log('从路径初始化角色:', roleExists.name)
    }
  } else if (pathSegments.length === 2 && pathSegments[1] === 'ranking') {
    // 通用机器人的情况，如 /ranking
    activeRole.value = 'all'
    console.log('从路径初始化角色: 通用机器人 (all)')
  }
}

// 监听路由变化
watch(
  () => route.path,
  (newPath) => {
    console.log('Route changed to:', newPath)
    initializeRoleFromPath()
  },
  { immediate: true }
)

// 页面挂载后确保数据正确加载
onMounted(() => {
  console.log('🏆 排行榜页面: 组件已挂载，当前数据状态:', {
    pending: pending.value,
    hasData: !!data.value,
    hasRoles: !!(data.value?.roles),
    hasTools: !!(data.value?.tools),
    rolesCount: Array.isArray(data.value?.roles) ? data.value.roles.length : 0,
    toolsCount: Array.isArray(data.value?.tools) ? data.value.tools.length : 0,
    isClient: process.client,
    // 🔍 检查HTML中是否有内联数据
    hasInlineScript: typeof document !== 'undefined' && 
      document.querySelector('script[data-nuxt-data]') !== null,
    // 🔍 检查 window.__NUXT__ 对象
    hasNuxtData: typeof window !== 'undefined' && !!window.__NUXT__
  })
  
  // 🔍 如果没有数据但是应该有，手动触发刷新
  if (process.client && (!data.value || !data.value.roles || data.value.roles.length <= 1)) {
    console.log('🏆 排行榜页面: 客户端检测到角色数据缺失，尝试手动刷新')
    nextTick(() => {
      refresh()
    })
  }
  
  // 先初始化角色
  initializeRoleFromPath()
  updateDisplayedTools()
  updateSEO()
  
  // 🔧 Analytics页面访问跟踪
  const pageTracker = analytics.trackPageView('ranking', '/ranking', pageTitle.value)
  
  // 自动UTM跟踪
  analytics.autoTrackUTM()
  
  // 页面卸载时停止跟踪
  onUnmounted(() => {
    if (pageTracker && pageTracker.stop) {
      pageTracker.stop()
    }
  })
})

// 获取角色痛点描述
const getRolePainPoint = (roleId: string): string => {
  if (roleId === 'all') {
    return '基于综合评分的通用聊天机器人排行榜，涵盖各种对话场景的AI助手工具。'
  }
  
  // 从角色数据中获取场景描述
  const role = roles.value.find(r => r.id === roleId || r.code === roleId)
  return role?.sceneText || '专为该角色精选的AI工具，助力提升工作效率。'
}

// 获取排名徽章样式
const getRankBadgeClass = (rank: number): string => {
  switch (rank) {
    case 1:
      return 'bg-gradient-to-r from-yellow-400 to-yellow-600' // 金色
    case 2:
      return 'bg-gradient-to-r from-gray-300 to-gray-500' // 银色
    case 3:
      return 'bg-gradient-to-r from-amber-600 to-amber-800' // 铜色
    default:
      return 'bg-gray-200 dark:bg-gray-600'
  }
}

// 访问工具
const visitTool = (tool: Tool) => {
  navigateTo(`/tools/${tool.id}`)
}

// 处理图片错误
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/default-tool-icon.svg'
}

// 格式化数字
const formatNumber = (num: number): string => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}

// 获取子分类名称（中文）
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
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}
</style>
