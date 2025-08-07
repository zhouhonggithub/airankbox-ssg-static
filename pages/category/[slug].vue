<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 面包屑导航 -->
    <nav class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center space-x-2 py-3 text-sm text-gray-500">
          <NuxtLink to="/" class="hover:text-blue-600">首页</NuxtLink>
          <Icon name="heroicons:chevron-right" class="w-4 h-4" />
          <span class="text-gray-900">{{ categoryName }}</span>
        </div>
      </div>
    </nav>

    <!-- 页面标题 -->
    <div class="bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900">{{ categoryName }}</h1>
        <p class="mt-2 text-gray-600">
          探索{{ categoryName }}相关的AI工具
        </p>
      </div>
    </div>

    <!-- 工具列表 -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div v-if="pending" class="text-center py-12">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p class="mt-2 text-gray-600">加载中...</p>
      </div>

      <div v-else-if="categoryTools && categoryTools.length > 0" 
           class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ToolCard 
          v-for="tool in categoryTools" 
          :key="tool.id" 
          :tool="mapToolData(tool)" 
        />
      </div>

      <div v-else class="text-center py-12">
        <div class="text-gray-400 mb-4">
          <Icon name="heroicons:folder-open" class="w-16 h-16 mx-auto" />
        </div>
        <h3 class="text-lg font-medium text-gray-900 mb-2">暂无工具</h3>
        <p class="text-gray-600">
          该分类下暂时没有工具，请查看其他分类或
          <NuxtLink to="/" class="text-blue-600 hover:text-blue-500">返回首页</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

// 分类名称映射
const categoryNames: Record<string, string> = {
  'ai-writing': 'AI写作工具',
  'ai-image': 'AI图像工具',
  'ai-chat': 'AI聊天对话',
  'ai-coding': 'AI开发编程',
  'ai-video': 'AI视频工具',
  'ai-design': 'AI设计工具',
  'productivity': '效率工具',
  'learning': '学习教育',
  'audio': '音频工具',
  'video': '视频工具',
  'analytics': '数据分析',
  'business': '商业工具',
  'development': '开发工具',
  'marketing': '营销工具',
  'design': '设计工具',
  'finance': '金融工具',
  'health': '健康医疗',
  'travel': '旅行出行',
  'entertainment': '娱乐休闲',
  'social': '社交媒体',
  'security': '安全工具',
  'utilities': '实用工具'
}

const categoryName = computed(() => categoryNames[slug] || slug)

// 映射工具数据以匹配ToolCard组件接口
function mapToolData(tool: any) {
  return {
    id: tool.id,
    name: tool.name,
    description: tool.description,
    category: tool.category,
    logoUrl: tool.logo_url,
    websiteUrl: tool.website_url,
    score: tool.score,
    viewCount: tool.view_count,
    price: tool.price,
    currency: tool.currency,
    company: tool.company,
    tags: tool.tags
  }
}

// 获取分类工具数据
const { data: categoryTools, pending } = await useLazyAsyncData(
  `category-${slug}`,
  async () => {
    try {
      // 从首页数据中筛选对应分类的工具  
      const homepageData = await $fetch('/data/homepage.json')
      
      if (!homepageData?.data?.tools) {
        return []
      }

      // 根据slug筛选工具
      const filteredTools = homepageData.data.tools.filter((tool: any) => {
        if (!tool.category) return false
        
        // 处理分类映射
        const categoryMapping: Record<string, string> = {
          'ai-writing': 'ai_writing',
          'ai-image': 'ai_image', 
          'ai-chat': 'ai_chat',
          'ai-coding': 'ai_coding',
          'ai-video': 'ai_video',
          'ai-design': 'ai_design'
        }
        
        const targetCategory = categoryMapping[slug] || slug
        return tool.category === targetCategory
      })

      return filteredTools.slice(0, 50) // 限制数量
    } catch (error) {
      console.error('获取分类工具失败:', error)
      return []
    }
  }
)

// SEO配置
useHead({
  title: `${categoryName.value} - AI RankBox`,
  meta: [
    {
      name: 'description',
      content: `发现最佳的${categoryName.value}，专业评测和详细使用指南`
    },
    {
      name: 'keywords',
      content: `${categoryName.value},AI工具,人工智能,排行榜`
    }
  ]
})
</script>