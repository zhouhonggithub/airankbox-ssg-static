<template>
  <div class="similar-tools-section">
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
        <svg class="w-6 h-6 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.78 0-2.674-2.155-1.414-3.414l5-5A2 2 0 009 11.172V5L8 4z"/>
        </svg>
        相似工具推荐
      </h2>
      <p class="text-gray-600 dark:text-gray-400 mt-2">发现更多同类优质AI工具</p>
    </div>

    

    <div v-if="pending" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <LoadingSpinner v-for="i in limit" :key="i" type="pulse" size="lg" />
    </div>

    <div v-else-if="!tools || tools.length === 0" class="text-center py-12">
      <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
      </svg>
      <p class="text-gray-500 text-lg">暂无相似工具</p>
      
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      <FloatingTooltip
        v-for="tool in tools"
        :key="tool.id"
        :content="tool.description || '暂无描述'"
        placement="top"
        :delay="300"
      >
        <article
          class="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-lg hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 cursor-pointer group overflow-hidden h-[320px] flex flex-col relative"
          @click="goToTool(tool)"
        >
        <!-- 上部分：截图 -->
        <div class="relative h-40 bg-gray-100 dark:bg-gray-700 overflow-hidden">
          <img v-if="getToolScreenshot(tool)"
            :src="getToolScreenshot(tool)"
            :alt="tool.name + ' 截图'"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            @error="handleScreenshotError"
          />
          <!-- 如果没有截图显示logo -->
          <div v-if="!getToolScreenshot(tool)" class="absolute inset-0 flex items-center justify-center">
            <div class="w-16 h-16 bg-white dark:bg-gray-600 rounded-xl flex items-center justify-center shadow-lg">
              <img
                :src="tool.logoUrl || '/default-tool-icon.svg'"
                :alt="tool.name + ' logo'"
                class="w-12 h-12 object-contain"
                @error="handleImageError"
              />
            </div>
          </div>
        </div>

        <!-- 下部分：信息 -->
        <div class="p-4 flex-1 flex flex-col">
          <!-- 工具名称 -->
          <h3 class="font-bold text-gray-900 dark:text-white line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
            {{ tool.name }}
          </h3>

          <!-- 描述 -->
          <p class="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-3 flex-1">
            {{ tool.description }}
          </p>

          <!-- 分类标签 -->
          <div class="mb-3">
            <!-- 主要分类标签（来自subcategory_names） -->
            <div v-if="getCategoryTags(tool).length > 0" class="flex flex-wrap gap-1 mb-2">
              <span
                v-for="tag in getCategoryTags(tool)"
                :key="tag"
                class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-md"
              >
                {{ tag }}
              </span>
            </div>

            <!-- 角色标签 -->
            <div v-if="tool.rolenames" class="flex flex-wrap gap-1">
              <span
                v-for="role in tool.rolenames.split(',').slice(0, 1)"
                :key="role"
                class="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-md"
              >
                {{ role.trim() }}
              </span>
            </div>
          </div>

          <!-- 底部：默认显示访问次数和访问图标 -->
          <div class="mt-auto">
            <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <span class="flex items-center">
                <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                {{ formatNumber(tool.view_count || 0) }}
              </span>
              
              <!-- 访问图标 -->
              <div class="flex items-center">
                <svg class="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
        </article>
      </FloatingTooltip>
    </div>

    <!-- 查看更多 -->
    <div v-if="tools && tools.length > 0" class="text-center mt-8">
      <NuxtLink
        to="/ranking"
        class="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
      >
        查看更多工具
        <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
// 组件 props
interface Props {
  toolId?: string     // 当前工具ID，用于排除
  category?: string   // 工具分类，用于筛选相似工具
  limit?: number      // 显示数量限制
}

const props = withDefaults(defineProps<Props>(), {
  limit: 10,  // 🔧 提高默认显示数量为10个
  category: ''
})

// 导入服务
import { staticToolsService } from '~/utils/staticDataService'
import { getCategoryName } from '~/utils/categoryHelper'

console.log('🔧 SimilarTools: 组件初始化')

// 🔧 修复：使用工具静态数据中的similar_tools字段
const { data, pending } = await useLazyAsyncData('similar-tools', async () => {
  console.log('🔧 SimilarTools: 开始获取静态similar_tools数据...', {
    toolId: props.toolId,
    limit: props.limit
  })
  
  try {
    if (!props.toolId) {
      console.warn('🔧 SimilarTools: 没有toolId，无法获取相似工具')
      return []
    }

    // 🔧 使用智能数据获取服务（已包含环境检测）
    console.log('🔧 SimilarTools: 准备获取工具详情数据...', {
      toolId: props.toolId,
      currentEnv: process.env.NODE_ENV,
      isDev: process.dev,
      isClient: process.client,
      isServer: process.server,
      currentURL: typeof window !== 'undefined' ? window.location.href : 'server-side'
    })
    
    const toolResponse = await staticToolsService.getToolDetail(props.toolId)
    
    console.log('🔧 SimilarTools: 工具详情API响应检查:', {
      hasResponse: !!toolResponse,
      hasData: !!(toolResponse && toolResponse.data),
      hasSimilarTools: !!(toolResponse?.data?.similar_tools),
      similarToolsCount: toolResponse?.data?.similar_tools?.length || 0,
      responseKeys: toolResponse ? Object.keys(toolResponse) : [],
      dataKeys: toolResponse?.data ? Object.keys(toolResponse.data) : []
    })
    
    // 🔍 详细数据源追踪 - 尝试手动验证数据文件存在性
    try {
      const testPaths = [
        `/data/tools/${props.toolId}.json`,
        `/api/data/tools/${props.toolId}.json`
      ]
      
      for (const testPath of testPaths) {
        try {
          const testResponse = await $fetch(testPath)
          console.log(`✅ SimilarTools: 数据源验证成功 - ${testPath}`, {
            hasData: !!testResponse,
            hasToolData: !!(testResponse?.data),
            hasSimilarTools: !!(testResponse?.data?.similar_tools),
            similarToolsCount: testResponse?.data?.similar_tools?.length || 0,
            fileStructure: {
              topLevel: testResponse ? Object.keys(testResponse) : [],
              dataLevel: testResponse?.data ? Object.keys(testResponse.data) : []
            }
          })
          break
        } catch (pathError) {
          console.warn(`❌ SimilarTools: 数据源验证失败 - ${testPath}:`, pathError.message)
        }
      }
    } catch (verifyError) {
      console.error('🔧 SimilarTools: 数据源验证过程失败:', verifyError)
    }
    
    if (toolResponse && toolResponse.data && Array.isArray(toolResponse.data.similar_tools)) {
      console.log('🔧 SimilarTools: 使用静态similar_tools数据')
      
      const similarTools = toolResponse.data.similar_tools
      console.log('🔧 SimilarTools: 静态相似工具数据:', {
        count: similarTools.length,
        firstTool: similarTools[0]
      })

      // 处理静态相似工具数据，确保格式统一
      const processedTools = similarTools.slice(0, props.limit).map((item: any) => ({
        id: String(item.id),
        name: String(item.name || item.title || ''),
        description: String(item.description || item.summary || ''),
        logoUrl: String(item.logo_url || item.logoUrl || item.icon || '/default-tool-icon.svg'),
        websiteUrl: String(item.website_url || item.websiteUrl || item.url || ''),
        category: String(item.category || ''),
        subcategory_names: String(item.subcategory_names || ''),
        rolenames: String(item.rolenames || ''),
        tags: Array.isArray(item.tags) ? item.tags : 
              (item.tags ? String(item.tags).split(',').filter(Boolean) : []),
        rating: Number(item.rating || item.score || 0),
        score: Number(item.score || item.rating || 0),
        view_count: Number(item.view_count || item.viewCount || 0),
        screenshots: Array.isArray(item.screenshots) ? item.screenshots : [],
        screenshot_url: String(item.screenshot_url || '')
      }))

      console.log('🔧 SimilarTools: 数据处理完成，返回', processedTools.length, '个相似工具')
      return processedTools
    } else {
      console.warn('🔧 SimilarTools: 当前工具没有similar_tools数据或数据格式不正确')
      return []
    }
  } catch (error) {
    console.error('🔧 SimilarTools: 获取静态similar_tools数据失败:', {
      error: error,
      message: error.message,
      toolId: props.toolId
    })
    return []
  }
}, {
  server: true,
  lazy: true,  // 🔧 改为 lazy 模式避免阻塞
  default: () => [],
  key: `similar-tools-static-${props.toolId}-${props.limit}`,
  transform: (data) => {
    return data || []
  },
  // 🔧 添加静态模式优化
  ssr: true,
  dedupe: 'defer'
})

// 🔧 从 useLazyAsyncData 获取数据
const tools = computed(() => {
  const result = data.value || []
  console.log('🔧 SimilarTools: computed tools 计算结果:', {
    resultLength: result.length,
    pending: pending.value,
    hasData: !!data.value,
    isClient: process.client,
    isServer: process.server,
    // 🔍 检查是否是内联数据（静态预渲染）
    isInlineData: process.client && !!data.value && result.length > 0
  })
  return result
})

// 获取分类标签数组（与工具详情页保持一致）
const getCategoryTags = (tool: any) => {
  if (!tool?.subcategory_names || tool.subcategory_names === null) return []
  
  // 确保是字符串类型
  const subcategoryNames = String(tool.subcategory_names)
  if (!subcategoryNames || subcategoryNames.trim() === '') return []
  
  return subcategoryNames
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag && tag.length > 0 && tag !== 'null' && tag !== 'undefined')
      .slice(0, 3) // 限制显示3个
}

// 🔍 组件挂载日志
onMounted(() => {
  console.log('🔧 SimilarTools: 组件已挂载，当前数据状态:', {
    pending: pending.value,
    toolsCount: tools.value?.length || 0,
    hasTools: !!(tools.value && tools.value.length > 0),
    rawDataValue: data.value,
    isClient: process.client,
    // 🔍 检查HTML中是否有内联数据
    hasInlineScript: typeof document !== 'undefined' && 
      document.querySelector('script[data-nuxt-data]') !== null,
    // 🔍 检查 window.__NUXT__ 对象
    hasNuxtData: typeof window !== 'undefined' && !!window.__NUXT__
  })
  
  // 🔍 如果没有数据但是应该有，手动触发刷新
  if (process.client && (!data.value || !tools.value.length) && props.toolId) {
    console.log('🔧 SimilarTools: 客户端检测到数据缺失，尝试手动刷新')
    nextTick(() => {
      refresh()
    })
  }
})

// 跳转到工具详情
const goToTool = (tool: any) => {
  navigateTo(`/tools/${tool.id}`)
}

// 处理图片错误
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = '/default-tool-icon.svg'
}

// 处理截图错误
const handleScreenshotError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.style.display = 'none'
}

// 获取工具截图
const getToolScreenshot = (tool: any): string | null => {
  // 优先使用screenshots数组的第一张图
  if (tool.screenshots && Array.isArray(tool.screenshots) && tool.screenshots.length > 0) {
    return tool.screenshots[0]
  }
  
  // 其次使用screenshot_url
  if (tool.screenshot_url) {
    return tool.screenshot_url
  }
  
  // 如果都没有则返回null，显示logo
  return null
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
</style>