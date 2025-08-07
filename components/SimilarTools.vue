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
      <!-- 🔍 调试信息 -->
      <div class="mt-4 text-xs text-gray-400 bg-red-50 dark:bg-red-900 p-2 rounded">
        🔧 SimilarTools: 数据为空或加载失败<br>
        tools.length: {{ tools?.length || 0 }}<br>
        pending: {{ pending }}
      </div>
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
  limit: 6,
  category: ''
})

// 导入服务
import { staticToolsService } from '~/utils/staticDataService'
import { getCategoryName } from '~/utils/categoryHelper'

console.log('🔧 SimilarTools: 组件初始化')

// 获取相似工具数据 - 使用homepage数据源
const { data, pending } = await useLazyAsyncData('similar-tools', async () => {
  console.log('🔧 SimilarTools: 开始获取数据...', {
    toolId: props.toolId,
    category: props.category,
    limit: props.limit
  })
  
  try {
    console.log('🔧 SimilarTools: 尝试从 /api/data/hot-tools.json 获取数据')
    
    // 🔧 使用热门工具数据源
    const response = await $fetch('/api/data/hot-tools.json')
    
    console.log('🔧 SimilarTools: API响应数据检查:', {
      hasResponse: !!response,
      responseKeys: response ? Object.keys(response) : [],
      hasData: !!(response && response.data),
      isDataArray: Array.isArray(response?.data),
      dataLength: response?.data?.length || 0
    })
    
    if (response && Array.isArray(response.data)) {
      console.log('🔧 SimilarTools: 原始数据第一个元素:', response.data[0])
      
      // 获取所有工具数据
      const allToolsData = response.data
      
      // 过滤掉无效的工具（没有id或name的）
      const validTools = allToolsData.filter((tool: any) => 
        tool && tool.id && String(tool.id).trim() !== '' && tool.name && String(tool.name).trim() !== ''
      )
      
      console.log('🔧 SimilarTools: 有效工具过滤结果:', {
        originalCount: allToolsData.length,
        validCount: validTools.length,
        filteredOut: allToolsData.length - validTools.length
      })

      let processedTools = validTools.map((item: any) => ({
        id: String(item.id),
        name: String(item.name || item.title || ''),
        description: String(item.description || item.summary || ''),
        logoUrl: String(item.logo_url || item.logoUrl || item.icon || '/default-tool-icon.svg'),
        websiteUrl: String(item.website_url || item.websiteUrl || item.url || ''),
        category: String(item.category || ''),
        subcategory_names: String(item.subcategory_names || ''),
        rolenames: String(item.rolenames || ''),
        tags: Array.isArray(item.tags) ? item.tags : 
              (item.tags ? String(item.tags).split(',').filter(Boolean) : 
              (item.subcategory ? String(item.subcategory).split(',').filter(Boolean) : [])),
        rating: Number(item.rating || item.score || 0),
        score: Number(item.score || item.rating || 0),
        view_count: Number(item.view_count || item.viewCount || 0),
        screenshots: Array.isArray(item.screenshots) ? item.screenshots : [],
        screenshot_url: String(item.screenshot_url || '')
      }))
      
      console.log('🔧 SimilarTools: 数据处理完成:', {
        processedCount: processedTools.length,
        firstProcessed: processedTools[0]
      })

      // 如果有当前工具ID，则排除当前工具
      if (props.toolId) {
        const beforeFilter = processedTools.length
        processedTools = processedTools.filter((tool: any) => tool.id !== props.toolId)
        console.log('🔧 SimilarTools: 排除当前工具:', {
          currentToolId: props.toolId,
          beforeFilter,
          afterFilter: processedTools.length,
          excluded: beforeFilter - processedTools.length
        })
      }

      // 如果有分类筛选，优先显示同分类工具
      if (props.category) {
        const sameCategory = processedTools.filter((tool: any) => tool.category === props.category)
        const otherCategory = processedTools.filter((tool: any) => tool.category !== props.category)
        processedTools = [...sameCategory, ...otherCategory]
        console.log('🔧 SimilarTools: 分类筛选结果:', {
          category: props.category,
          sameCategoryCount: sameCategory.length,
          otherCategoryCount: otherCategory.length
        })
      }

      // 限制数量
      const finalTools = processedTools.slice(0, props.limit)

      console.log('🔧 SimilarTools: 最终结果:', {
        finalCount: finalTools.length,
        limit: props.limit,
        sampleTitles: finalTools.slice(0, 3).map(tool => tool.name)
      })

      console.log('🔧 SimilarTools: 数据处理完成，即将返回', finalTools.length, '个工具')
      return finalTools
    } else {
      console.warn('🔧 SimilarTools: 数据格式不正确或为空')
      return []
    }
  } catch (error) {
    console.error('🔧 SimilarTools: 获取数据失败:', {
      error: error,
      message: error.message,
      statusCode: error.statusCode,
      statusMessage: error.statusMessage
    })
    return []
  }
}, {
  server: true,
  lazy: false,
  default: () => [],
  // 🔧 关键修复：确保服务端客户端数据一致性
  key: `similar-tools-${props.toolId}-${props.category}-${props.limit}`,
  transform: (data) => {
    // 确保返回的数据格式一致
    return data || []
  }
})

// 🔧 从 useLazyAsyncData 获取数据
const tools = computed(() => {
  const result = data.value || []
  console.log('🔧 SimilarTools: computed tools 计算结果:', result.length)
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
    data: data.value
  })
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