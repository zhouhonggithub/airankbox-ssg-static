<template>
  <aside
    class="hidden md:flex flex-col bg-white dark:bg-gray-900 shadow-lg transition-all duration-300 ease-in-out overflow-hidden"
    :class="finalCollapsed ? 'md:w-16' : 'md:w-[14rem]'"
  >
    <!-- Logo 区域 -->
    <div :class="finalCollapsed ? 'p-2 pl-4' : 'p-2 '">
      <div
        v-if="!finalCollapsed"
        class="flex items-center justify-center opacity-100 transition-opacity duration-300 delay-200"
      >
        <NuxtLink to="/" class="flex items-center space-x-2">
          <img
            src="/images/logo.png"
            alt="AI RankBox"
            class="bg-center bg-no-repeat rounded-lg transition-all duration-300 group-hover:drop-shadow-lg logo-bg w-16 h-16"
          />
          <div>
            <div class="text-xl font-bold text-gray-900 dark:text-white">
              AI RankBox
            </div>
            <div class="text-sm text-gray-600 dark:text-gray-400">
              AI工具排行榜
            </div>
          </div>
        </NuxtLink>
      </div>

      <div
        v-else
        class="flex flex-col items-center space-y-3 opacity-100 transition-opacity duration-300 delay-200"
      >
        <NuxtLink to="/" class="h-8 w-8 flex items-center justify-center">
          <img
            src="/images/logo.png"
            alt="AI RankBox"
            class="h-8 w-8 object-contain"
          />
        </NuxtLink>
      </div>
    </div>

    <!-- 导航菜单 -->
    <nav
      class="flex-1 overflow-y-auto sidebar-nav transition-all duration-300"
      :class="finalCollapsed ? 'px-2 py-4 pt-0' : 'px-0 py-4 pt-0'"
    >
      <div class="space-y-1">
        <!-- 热门工具 -->
        <div class="category-group">
          <div
            class="sidebar-menu-item flex items-center justify-between mx-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            :class="{ 'bg-blue-500 text-white hover:bg-blue-600': isActiveCategory('hot') }"
            @click="scrollToCategory('hot')"
            @mouseenter="showTooltip('hot', $event)"
            @mouseleave="hideTooltip"
          >
            <div
              class="flex items-center"
              :class="finalCollapsed ? 'justify-center w-full' : ''"
            >
              <span v-html="getIconComponent('fire')" class="w-5 h-5 flex-shrink-0 transition-all duration-200" :class="finalCollapsed ? '' : 'mr-3'"></span>
              <span v-if="!finalCollapsed" class="transition-all duration-200">
                热门工具
              </span>
            </div>
          </div>
        </div>

        <!-- 最新收录 -->
        <div class="category-group">
          <div
            class="sidebar-menu-item flex items-center justify-between mx-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            :class="{ 'bg-blue-500 text-white hover:bg-blue-600': isActiveCategory('latest') }"
            @click="scrollToCategory('latest')"
            @mouseenter="showTooltip('latest', $event)"
            @mouseleave="hideTooltip"
          >
            <div
              class="flex items-center"
              :class="finalCollapsed ? 'justify-center w-full' : ''"
            >
              <span v-html="getIconComponent('plus')" class="w-5 h-5 flex-shrink-0 transition-all duration-200" :class="finalCollapsed ? '' : 'mr-3'"></span>
              <span v-if="!finalCollapsed" class="transition-all duration-200">
                最新收录
              </span>
            </div>
          </div>
        </div>

        <!-- 动态分类 - 来自API的level=1分类 -->
        <div v-for="category in mainCategories" :key="category.id" class="category-group">
          <div
            class="sidebar-menu-item flex items-center justify-between mx-3 px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            :class="{ 'bg-blue-500 text-white hover:bg-blue-600': isActiveCategory(category.code) }"
            @click="scrollToCategory(category.code)"
            @mouseenter="showTooltip(category.code, $event)"
            @mouseleave="hideTooltip"
          >
            <div
              class="flex items-center"
              :class="finalCollapsed ? 'justify-center w-full' : ''"
            >
              <span v-html="getCategoryIcon(category)" class="w-5 h-5 flex-shrink-0 transition-all duration-200" :class="finalCollapsed ? '' : 'mr-3'"></span>
              <span v-if="!finalCollapsed" class="transition-all duration-200">
                {{ category.name }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- 悬浮提示 -->
    <div
      v-if="finalCollapsed && hoveredCategory"
      class="fixed z-[99999] pointer-events-none"
      :style="tooltipStyle"
    >
      <div
        class="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-3 py-2 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 text-sm whitespace-nowrap"
      >
        {{ getTooltipText(hoveredCategory) }}
        <div
          class="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-white dark:border-r-gray-800"
        ></div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">

import { staticDataService } from '~/utils/staticDataService'
import { getIconComponent } from '~/utils/iconService'

interface Props {
  collapsed?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  collapsed: false
})

const route = useRoute()
const hoveredCategory = ref<string | null>(null)
const tooltipStyle = ref<Record<string, string>>({})
const mainCategories = ref<any[]>([])

// 🔧 侧边栏收缩状态管理
const sidebarCollapsed = ref(false)

// 🔧 监听侧边栏切换事件
onMounted(() => {
  if (process.client) {
    const handleSidebarToggle = (event: CustomEvent) => {
      sidebarCollapsed.value = event.detail.collapsed
      console.log('📍 Sidebar: 接收到切换事件', sidebarCollapsed.value)
    }
    
    window.addEventListener('sidebar-toggle', handleSidebarToggle)
    
    // 组件卸载时移除事件监听器
    onUnmounted(() => {
      window.removeEventListener('sidebar-toggle', handleSidebarToggle)
    })
  }
})

// 🔧 计算最终的收缩状态
const finalCollapsed = computed(() => {
  return props.collapsed || sidebarCollapsed.value
})

// 获取静态分类数据
const { data: categoriesData } = await useLazyAsyncData('sidebar-categories', async () => {
  try {
    return await staticDataService.getCategories()
  } catch (error) {
    console.error('获取静态分类数据失败:', error)
    return { success: false, data: [], total: 0 }
  }
})

// 初始化分类数据
const updateCategories = () => {
  if (categoriesData.value && categoriesData.value.success && categoriesData.value.data) {
    const allCategories = categoriesData.value.data
    const level1Categories = allCategories
      .filter((cat: any) => cat.level === 1)
      .sort((a: any, b: any) => (a.sort_order || 0) - (b.sort_order || 0))
    
    mainCategories.value = level1Categories
  }
}

// 初始更新
updateCategories()

// 监听数据变化
watch(categoriesData, updateCategories, { deep: true })

// 动态分类名称映射
const getCategoryName = (categoryCode: string): string => {
  // 固定分类
  const fixedCategories: Record<string, string> = {
    hot: '热门工具',
    latest: '最新收录'
  }
  
  if (fixedCategories[categoryCode]) {
    return fixedCategories[categoryCode]
  }
  
  // 从API分类中查找
  const category = mainCategories.value.find(cat => cat.code === categoryCode)
  return category ? category.name : categoryCode
}

// 判断当前活动的分类
const isActiveCategory = (categoryId: string) => {
  if (route.path === '/') {
    return false // 首页暂时不高亮任何分类
  }
  return false
}

// 滚动到指定分类
const scrollToCategory = (categoryId: string) => {
  if (route.path !== '/') {
    navigateTo('/')
    nextTick(() => {
      setTimeout(() => {
        const element = document.getElementById(categoryId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 200)
    })
  } else {
    setTimeout(() => {
      const element = document.getElementById(categoryId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
  }
}

// 显示悬浮提示
const showTooltip = (categoryId: string, event?: MouseEvent) => {
  if (finalCollapsed.value) {
    hoveredCategory.value = categoryId
    
    // 计算实际的悬停菜单项位置
    const target = event?.currentTarget as HTMLElement
    if (target) {
      const rect = target.getBoundingClientRect()
      const sidebarWidth = 4 * 16 // 4rem = 64px (侧边栏收缩后的宽度)
      
      tooltipStyle.value = {
        left: `${sidebarWidth + 8}px`, // 侧边栏宽度 + 8px间距
        top: `${rect.top + rect.height / 2}px`, // 菜单项中心位置
        transform: 'translateY(-50%)',
      }
    } else {
      // 降级方案：使用固定位置
      tooltipStyle.value = {
        left: '4.5rem',
        top: '50%',
        transform: 'translateY(-50%)',
      }
    }
  }
}

// 隐藏悬浮提示
const hideTooltip = () => {
  hoveredCategory.value = null
}

// 获取提示文本
const getTooltipText = (categoryId: string | null): string => {
  if (!categoryId) return ''
  return getCategoryName(categoryId)
}

// 获取分类图标 - 基于AIRankBox项目映射
const getCategoryIcon = (category: any): string => {
  // icon_class 到图标名称的映射，基于AIRankBox项目的完整映射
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
    'i-heroicons-folder': 'folder',                    // 其他分类
    // 默认图标
    'default': 'fire'
  }
  
  const iconClass = category?.icon_class || 'default'
  const iconName = iconMapping[iconClass] || iconMapping['default']
  
  return getIconComponent(iconName)
}
</script>

<style scoped>
/* 侧边栏菜单项样式 */
.sidebar-menu-item {
  color: #6b7280;
  font-size: 16px;
}

.sidebar-menu-item:hover {
  color: #374151;
}

.sidebar-menu-item.bg-blue-500 {
  color: white !important;
}

/* 图标样式 */
.sidebar-menu-item span :deep(svg) {
  width: 1.25rem;
  height: 1.25rem;
  flex-shrink: 0;
  transition: all 0.2s;
  color: inherit;
}

.sidebar-menu-item:hover span :deep(svg) {
  color: inherit;
}

/* 让侧边栏的滚动条在悬停时显示 */
.sidebar-nav:hover::-webkit-scrollbar {
  display: block;
}

.sidebar-nav::-webkit-scrollbar {
  width: 4px;
  height: 4px;
  display: none;
}

.sidebar-nav::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar-nav::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 2px;
}

.dark .sidebar-nav::-webkit-scrollbar-thumb {
  background: #4b5563;
}

.sidebar-nav::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}

.dark .sidebar-nav::-webkit-scrollbar-thumb:hover {
  background: #6b7280;
}
</style>
