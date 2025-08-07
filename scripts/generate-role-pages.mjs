#!/usr/bin/env node

import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')

/**
 * 为每个角色生成独立的排行榜页面
 */
async function generateRolePages() {
  console.log('🎭 开始生成角色排行榜页面...')
  
  try {
    // 读取角色数据
    const rolesPath = path.join(projectRoot, 'public/data/roles.json')
    const rolesData = JSON.parse(await fs.readFile(rolesPath, 'utf-8'))
    
    if (!rolesData.success || !Array.isArray(rolesData.data)) {
      throw new Error('角色数据格式不正确')
    }
    
    const roles = rolesData.data
    console.log(`📋 找到 ${roles.length} 个角色`)
    
    // 创建ranking目录
    const rankingDir = path.join(projectRoot, 'pages/ranking')
    await fs.mkdir(rankingDir, { recursive: true })
    
    // 角色页面模板
    const generateRolePageTemplate = (role) => `<template>
  <div class="ranking-role-page">
    <!-- 排行榜横幅区域 -->
    <div class="flex flex-col w-full max-w-2xl mx-auto items-center justify-center py-8 dark:bg-gray-900">
      <img
        src="/images/bg_rank.png"
        alt="AI排行榜"
        class="h-20 object-contain mb-4"
      />
      <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">${role.name}AI工具排行榜</h1>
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

    <!-- 面包屑导航 -->
    <div class="container mx-auto px-4 py-4">
      <nav class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
        <NuxtLink to="/" class="hover:text-blue-600 dark:hover:text-blue-400">首页</NuxtLink>
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
        </svg>
        <NuxtLink to="/ranking" class="hover:text-blue-600 dark:hover:text-blue-400">AI工具排行榜</NuxtLink>
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
        </svg>
        <span class="text-gray-900 dark:text-white">${role.name}</span>
      </nav>
    </div>

    <!-- 用户角色分类标签 -->
    <div class="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex flex-wrap gap-3 justify-center md:justify-start">
          <NuxtLink
            v-for="role in roles"
            :key="role.id"
            :to="role.id === 'all' ? '/ranking' : \`/ranking/\${role.id}\`"
            class="inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 hover:scale-105"
            :class="
              role.id === '${role.code}'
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
        <div class="lg:col-span-1 order-2 lg:order-1">
          <!-- 广告位 -->
          <div class="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg p-4 text-white mb-6">
            <div class="flex items-center">
              <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
              </div>
              <div>
                <div class="text-xs uppercase tracking-wider mb-1 opacity-80">广告</div>
                <h3 class="text-lg font-semibold">AI学习资源</h3>
                <p class="text-emerald-100 text-sm opacity-90 mt-1">
                  系统学习AI知识，掌握前沿技术
                </p>
              </div>
            </div>
          </div>

          <!-- 推荐工具 -->
          <RecommendedTools :limit="6" />
        </div>

        <!-- 右侧：排名列表 -->
        <div class="lg:col-span-3 order-1 lg:order-2">
          <!-- 角色痛点说明 -->
          <div class="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-r-lg">
            <p class="text-blue-800 dark:text-blue-200 text-sm font-medium leading-relaxed">
              ${role.sceneText}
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
            <article
              v-for="(tool, index) in displayedTools"
              :key="tool.id"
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
                        v-for="tag in tool.tags?.slice(0, 3)"
                        :key="tag"
                        class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-md"
                      >
                        {{ tag }}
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
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Tool } from '~/types/tools'

// SEO设置
useSeoMeta({
  title: '${role.name}AI工具排行榜 - 专业${role.name}AI工具推荐',
  ogTitle: '${role.name}AI工具排行榜 - 专业${role.name}AI工具推荐',
  description: '专为${role.name}精选的AI工具排行榜。${role.sceneText}',
  ogDescription: '专为${role.name}精选的AI工具排行榜。${role.sceneText}',
  ogImage: '/images/ranking-og-image.jpg',
})

// 导入 API 服务
import { staticRankingService } from '~/utils/staticDataService'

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

// 用户角色数据
const roles = ref([{ id: 'all', name: '通用机器人', code: 'all' }])

// 加载角色数据
const loadRoles = async () => {
  try {
    const rolesData = await $fetch('/api/data/roles.json') as any
    const roleList = rolesData.data || []
    roles.value = [
      { id: 'all', name: '通用机器人', code: 'all' },
      ...roleList.map((role: any) => ({
        id: role.code,
        name: role.name,
        code: role.code,
        sceneText: role.sceneText,
        roleIcon: role.roleIcon
      }))
    ]
  } catch (error) {
    console.error('加载角色数据失败:', error)
  }
}

// 在组件初始化时加载角色数据
await loadRoles()

// 响应式数据
const displayedTools = ref<any[]>([])

// 静态数据加载 - 固定加载该角色的数据
const { pending } = await useLazyAsyncData('ranking-${role.code}', async () => {
  try {
    // 获取排行榜数据
    const rankingData = await staticRankingService.getRankingData('${role.code}', 50)
    
    // 处理排行榜数据
    const rankingResults = rankingData?.data || []
    const processedTools = Array.isArray(rankingResults) ? 
      rankingResults.map((tool: any) => ({
        id: tool.id,
        name: tool.name || tool.title,
        description: tool.description || tool.summary,
        logoUrl: tool.logo_url || tool.logoUrl || tool.icon,
        category: tool.category,
        tags: tool.tags ? (Array.isArray(tool.tags) ? tool.tags : tool.tags.split(',').filter(Boolean)) : 
              tool.subcategory ? tool.subcategory.split(',').filter(Boolean) : [],
        rating: tool.score || tool.rating || tool.final_score || 4.5,
        view_count: tool.view_count || tool.viewCount || 0,
        created_at: tool.created_at || tool.createdAt
      })) : []

    // 更新响应式数据
    displayedTools.value = processedTools

    return {
      tools: displayedTools.value
    }
  } catch (error) {
    console.error('获取排行榜数据失败:', error)
    
    // 发生错误时返回空数据
    return {
      tools: []
    }
  }
})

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
  navigateTo(\`/tools/\${tool.id}\`)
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
`
    
    // 为每个角色生成页面
    for (const role of roles) {
      const pageContent = generateRolePageTemplate(role)
      const filePath = path.join(rankingDir, `${role.code}.vue`)
      
      await fs.writeFile(filePath, pageContent, 'utf-8')
      console.log(`✅ 生成角色页面: ${role.name} (${role.code}.vue)`)
    }
    
    console.log(`🎉 成功生成 ${roles.length} 个角色排行榜页面`)
    
  } catch (error) {
    console.error('❌ 生成角色页面失败:', error)
    throw error
  }
}

// 如果直接运行脚本
if (process.argv[1] && process.argv[1].endsWith('generate-role-pages.mjs')) {
  generateRolePages()
    .then(() => {
      console.log('✅ 角色页面生成完成!')
    })
    .catch(error => {
      console.error('❌ 角色页面生成失败:', error)
      process.exit(1)
    })
}

export { generateRolePages }