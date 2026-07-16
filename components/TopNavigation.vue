<template>
  <div class="top-navigation md:bg-transparent md:static md:border-0 fixed md:relative top-0 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 z-50 block">
    <div class="container mx-auto px-4">
      <div class="flex items-center h-10 md:h-14">
        <!-- 移动端：Logo + 菜单按钮 -->
        <div class="md:hidden flex items-center justify-between w-full">
          <NuxtLink to="/" class="flex items-center space-x-2" @click="closeMobileMenu">
            <img
              src="/images/logo.png"
              alt="AI RankBox"
              class="h-8 w-8 object-contain"
            />
            <div>
              <div class="text-lg font-bold text-gray-900 dark:text-white">
                AI RankBox
              </div>
            </div>
          </NuxtLink>
          
          <!-- 移动端菜单按钮 -->
          <button
            @click="toggleMobileMenu"
            class="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-gray-700 sidebar-toggle-btn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
        
        <!-- 左侧：导航收缩按钮和主导航菜单 -->
        <div class="hidden md:flex items-center space-x-6">
          <!-- 桌面端导航收缩按钮 -->
          <button
            @click="toggleSidebar"
            class="hidden md:block p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-gray-700 transition-colors sidebar-toggle-btn"
          >
            <!-- 动画图标：横三线变中间缩短 -->
            <div class="w-5 h-5 flex flex-col justify-center items-center space-y-1">
              <div class="hamburger-line" :class="{ collapsed: sidebarCollapsed }"></div>
              <div
                class="hamburger-line middle-line"
                :class="{ collapsed: sidebarCollapsed }"
              ></div>
              <div class="hamburger-line" :class="{ collapsed: sidebarCollapsed }"></div>
            </div>
          </button>


          <!-- 主导航菜单 -->
          <nav class="hidden md:flex items-center space-x-6">
            <NuxtLink to="/" class="nav-link">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z"
                />
              </svg>
              AI工具首页
            </NuxtLink>

            <button
              @click="handleNavClick('/news')"
              class="nav-link"
              :class="{ active: $route.path.startsWith('/news') }"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              AI资讯
            </button>

            <button
              @click="handleNavClick('/ranking')"
              class="nav-link"
              :class="{ active: $route.path === '/ranking' }"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                />
              </svg>
              AI排行榜
            </button>

            <NuxtLink to="/submit-tool" class="nav-link">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              提交AI工具
            </NuxtLink>

            <div class="relative group">
              <button class="nav-link flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4 mr-1"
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
                关于我们
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-3 w-3 ml-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <!-- 下拉菜单 -->
              <div
                class="dropdown-menu absolute top-full left-0 mt-1 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
              >
                <div class="py-1">
                  <button @click="handleNavClick('/about')" class="dropdown-link w-full text-left">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-4 w-4 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h2M7 3h10M7 7h3m0 0h3m-3 0v8m0-8H7m6 0h3"
                      />
                    </svg>
                    关于我们
                  </button>
                  <button @click="handleNavClick('/advertising')" class="dropdown-link w-full text-left">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-4 w-4 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                      />
                    </svg>
                    广告合作
                  </button>
                  <button @click="handleNavClick('/privacy')" class="dropdown-link w-full text-left">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="h-4 w-4 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                    隐私政策
                  </button>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>

      <!-- 移动端菜单 -->
      <div
        v-show="mobileMenuOpen"
        class="md:hidden border-t border-gray-200 dark:border-gray-700 py-2 bg-white dark:bg-gray-800 shadow-lg relative z-50"
      >
        <div class="space-y-1">
          <!-- 首页 -->
          <NuxtLink to="/" class="mobile-nav-link" @click="closeMobileMenu">
            <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v6H8V5z"/>
            </svg>
            首页
          </NuxtLink>
          
          <!-- 所有工具 -->
          <div>
            <button 
              @click="toggleToolsSubmenu" 
              class="mobile-nav-link w-full flex items-center justify-between"
            >
              <div class="flex items-center">
                <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 00-2 2v2a2 2 0 002 2m0 0h14m-14 0v4a2 2 0 002 2h10a2 2 0 002-2v-4"/>
                </svg>
                所有工具
              </div>
              <svg 
                class="h-4 w-4 transition-transform duration-200" 
                :class="{ 'rotate-180': showToolsSubmenu }"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            
            <!-- 工具子菜单 -->
            <div v-show="showToolsSubmenu" class="ml-4 mt-1 space-y-1 bg-gray-50 dark:bg-gray-700 rounded-md p-2">
              <!-- 热门工具 -->
              <button @click="scrollToMobileCategory('hot')" class="mobile-submenu-link">
                <span v-html="getIconComponent('fire')" class="w-4 h-4 mr-2 flex-shrink-0"></span>
                热门工具
              </button>
              
              <!-- 最新收录 -->
              <button @click="scrollToMobileCategory('latest')" class="mobile-submenu-link">
                <span v-html="getIconComponent('plus')" class="w-4 h-4 mr-2 flex-shrink-0"></span>
                最新收录
              </button>
              
              <!-- 动态分类 -->
              <button 
                v-for="category in mainCategories" 
                :key="category.id" 
                @click="scrollToMobileCategory(category.code)" 
                class="mobile-submenu-link"
              >
                <span v-html="getCategoryIcon(category)" class="w-4 h-4 mr-2 flex-shrink-0"></span>
                {{ category.name }}
              </button>
            </div>
          </div>
          
          <!-- 排行榜 -->
          <NuxtLink to="/ranking" class="mobile-nav-link" @click="closeMobileMenu">
            <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"/>
            </svg>
            排行榜
          </NuxtLink>
          
          <!-- 广告合作 -->
          <button @click="handleNavClick('/advertising')" class="mobile-nav-link w-full flex items-center">
            <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>
            </svg>
            广告合作
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { brandConfig } from '~/utils/brandConfig'
import { staticDataService } from '~/utils/staticDataService'
import { getIconComponent } from '~/utils/iconService'

// 移动端菜单状态
const mobileMenuOpen = ref(false)
const showToolsSubmenu = ref(false)

// 侧边栏收缩状态 - 使用全局状态管理
const sidebarCollapsed = ref(false)

// 主分类数据
const mainCategories = ref<any[]>([])

// 获取静态分类数据
const { data: categoriesData } = await useLazyAsyncData('mobile-nav-categories', async () => {
  try {
    return await staticDataService.getCategories()
  } catch (error) {
    console.error('获取移动端导航分类数据失败:', error)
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

// 获取当前路由
const route = useRoute()

// 切换移动端菜单
const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
  if (!mobileMenuOpen.value) {
    showToolsSubmenu.value = false
  }
}

// 关闭移动端菜单
const closeMobileMenu = () => {
  mobileMenuOpen.value = false
  showToolsSubmenu.value = false
}

// 切换工具子菜单
const toggleToolsSubmenu = () => {
  showToolsSubmenu.value = !showToolsSubmenu.value
}

// 移动端分类导航
const scrollToMobileCategory = (categoryId: string) => {
  closeMobileMenu()
  
  if (route.path !== '/') {
    navigateTo('/')
    nextTick(() => {
      setTimeout(() => {
        const element = document.getElementById(categoryId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 300)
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

// 获取分类图标 - 与侧边栏保持一致
const getCategoryIcon = (category: any): string => {
  const iconMapping: Record<string, string> = {
    'i-heroicons-pencil-square': 'pencil-square',
    'i-heroicons-photo': 'photo',
    'i-heroicons-code-bracket': 'code-bracket',
    'i-heroicons-academic-cap': 'academic-cap',
    'i-heroicons-musical-note': 'musical-note',
    'i-heroicons-film': 'film',
    'i-heroicons-chat-bubble-left-right': 'chat-bubble',
    'i-heroicons-paint-brush': 'paint-brush',
    'i-heroicons-clipboard-document-check': 'clipboard-document-check',
    'i-heroicons-cpu-chip': 'server',
    'i-heroicons-shield-check': 'shield-check',
    'i-heroicons-magnifying-glass': 'beaker',
    'i-heroicons-language': 'beaker',
    'i-heroicons-rectangle-group': 'server',
    'i-heroicons-folder': 'folder',
    'default': 'fire'
  }
  
  const iconClass = category?.icon_class || 'default'
  const iconName = iconMapping[iconClass] || iconMapping['default']
  
  return getIconComponent(iconName)
}

// 切换侧边栏收缩状态
const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
  // 发送自定义事件通知其他组件
  if (process.client) {
    window.dispatchEvent(
      new CustomEvent('sidebar-toggle', {
        detail: { collapsed: sidebarCollapsed.value },
      }),
    )
  }
}

// 检测是否为移动端
const isMobile = () => {
  if (process.client) {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  }
  return false
}

// 处理导航点击
const handleNavClick = (url: string) => {
  if (isMobile()) {
    // 移动端：当前标签页跳转
    navigateTo(url)
  } else {
    // PC端：新标签页打开
    window.open(url, '_blank')
  }
}

// 暴露侧边栏状态给父组件使用
defineExpose({
  sidebarCollapsed,
})
</script>

<style scoped>
/* 收缩按钮背景色 */
.sidebar-toggle-btn {
  background-color: #ffffff;
}

.dark .sidebar-toggle-btn {
  background-color: #374151;
}

.nav-link {
  @apply flex items-center px-3 py-2 font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-gray-700 rounded-md transition-colors;
  font-size: 14px;
  font-weight: 400;
}

/* 移除首页链接的特殊样式 */
.nav-link:not(.active) {
  @apply text-gray-600 dark:text-gray-300;
}

.nav-link.active {
  @apply text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20;
}

.dropdown-link {
  @apply flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors;
}

.mobile-nav-link {
  @apply flex items-center px-4 py-1.5 md:py-2 font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors;
  font-size: 0.89rem;
  font-weight: 500;
}

.mobile-nav-link.router-link-active {
  @apply text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20;
}

.mobile-submenu-link {
  @apply w-full flex items-center px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md transition-colors;
  font-weight: 500;
}

.mobile-submenu-link:deep(svg) {
  color: inherit;
}

/* 下拉菜单z-index */
.dropdown-menu {
  z-index: 999999 !important;
  background-color: rgba(255, 255, 255, 1) !important;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  position: absolute !important;
}

.dark .dropdown-menu {
  background-color: rgba(31, 41, 55, 1) !important;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

/* 汉堡菜单动画样式 */
.hamburger-line {
  @apply w-4 h-0.5 bg-current transition-all duration-300 ease-in-out;
  border-radius: 1px;
}

/* 收缩状态：中间线缩短一半 */
.hamburger-line.collapsed:nth-child(1) {
  transform: none;
}

.hamburger-line.middle-line.collapsed {
  width: 50%;
  margin-left: 0;
}

.hamburger-line.collapsed:nth-child(3) {
  transform: none;
}
</style>