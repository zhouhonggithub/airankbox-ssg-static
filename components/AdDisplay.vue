<template>
  <div v-if="currentAd" class="ad-container" :class="adClass">
    <div 
      class="ad-content cursor-pointer transition-all duration-300 hover:shadow-lg"
      @click="handleAdClick"
    >
      <!-- 图片显示 -->
      <div class="ad-image-wrapper relative overflow-hidden">
        <img 
          :src="adImageUrl" 
          :alt="currentAd.title || '广告'"
          class="ad-image w-full h-auto object-cover"
          :style="imageStyles"
          loading="lazy"
          @error="handleImageError"
        />
        
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  position: string              // 广告位置ID
  type?: 'banner' | 'sidebar'   // 广告类型
  maxWidth?: string             // 最大宽度
  maxHeight?: string            // 最大高度
}

const props = withDefaults(defineProps<Props>(), {
  type: 'sidebar',
  maxWidth: '100%',
  maxHeight: 'auto'
})

// 广告数据
const currentAd = ref<any>(null)
const imageError = ref(false)

// 获取广告数据
const { data: adsData } = await useLazyAsyncData(`ads-${props.position}`, async () => {
  try {
    // 从静态数据中获取广告
    const response = await $fetch('/api/data/advertisements.json')
    if (response && response.success && response.data) {
      // 根据位置筛选active状态的广告
      const ads = response.data.filter((ad: any) => 
        ad.position === props.position && 
        ad.status === 'active'
      )
      
      // 按优先级排序，取第一个
      if (ads.length > 0) {
        return ads.sort((a: any, b: any) => (b.priority || 0) - (a.priority || 0))[0]
      }
    }
    return null
  } catch (error) {
    console.warn(`获取广告位 ${props.position} 数据失败:`, error)
    return null
  }
})

// 更新当前广告
watch(adsData, (newData) => {
  currentAd.value = newData
}, { immediate: true })

// 计算广告图片URL (响应式)
const adImageUrl = computed(() => {
  if (!currentAd.value) return ''
  
  // 根据设备类型选择图片
  const isMobile = process.client && window.innerWidth <= 768
  
  if (isMobile && currentAd.value.mobile_image_url) {
    return currentAd.value.mobile_image_url
  }
  
  return currentAd.value.image_url || ''
})

// 图片样式
const imageStyles = computed(() => {
  const styles: Record<string, string> = {
    maxWidth: props.maxWidth,
    maxHeight: props.maxHeight
  }
  
  if (currentAd.value) {
    const isMobile = process.client && window.innerWidth <= 768
    
    if (isMobile && currentAd.value.mobile_width) {
      styles.width = `${currentAd.value.mobile_width}px`
    } else if (currentAd.value.width) {
      styles.width = `${currentAd.value.width}px`
    }
    
    if (isMobile && currentAd.value.mobile_height) {
      styles.height = `${currentAd.value.mobile_height}px`
    } else if (currentAd.value.height) {
      styles.height = `${currentAd.value.height}px`
    }
  }
  
  return styles
})

// 广告容器样式
const adClass = computed(() => {
  return [
    `ad-${props.type}`,
    `ad-position-${props.position.replace(/_/g, '-')}`,
    'ad-image-only'
  ]
})

// 处理广告点击
const handleAdClick = () => {
  if (currentAd.value && currentAd.value.target_url) {
    // 记录点击统计（可选）
    trackAdClick()
    
    // 打开链接
    window.open(currentAd.value.target_url, '_blank', 'noopener,noreferrer')
  }
}

// 导入Analytics服务
import { useAnalytics } from '~/utils/analyticsService'
const analytics = useAnalytics()

// 记录广告点击统计
const trackAdClick = async () => {
  if (!currentAd.value) return
  
  try {
    // 使用Analytics服务记录广告点击
    await analytics.trackAdClick(
      String(currentAd.value.id),
      currentAd.value.title || '广告',
      props.position,
      currentAd.value.target_url || ''
    )
  } catch (error) {
    console.warn('广告点击统计失败:', error)
  }
}

// 处理图片加载错误
const handleImageError = () => {
  imageError.value = true
  console.warn(`广告图片加载失败: ${adImageUrl.value}`)
}

// 在客户端记录广告展示统计
onMounted(() => {
  if (currentAd.value) {
    // 记录展示统计（可选）
    trackAdView()
  }
})

// 记录广告展示统计
const trackAdView = async () => {
  if (!currentAd.value) return
  
  try {
    // 使用Analytics服务记录广告展示
    await analytics.trackAdView(
      String(currentAd.value.id),
      props.position
    )
  } catch (error) {
    console.warn('广告展示统计失败:', error)
  }
}
</script>

<style scoped>
.ad-container {
  @apply w-full;
}

.ad-content {
  @apply rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800;
}

.ad-banner .ad-content {
  @apply shadow-sm;
}

.ad-sidebar .ad-content {
  @apply shadow-sm;
}

.ad-image-wrapper {
  @apply relative;
}

.ad-image {
  @apply block;
}

.ad-info {
  @apply border-t border-gray-100 dark:border-gray-700;
}

.ad-title {
  @apply font-medium line-clamp-1;
}

.ad-subtitle {
  @apply text-sm;
}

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

/* 不同位置的特殊样式 */
.ad-position-homepage-left,
.ad-position-homepage-right {
  @apply max-w-md;
}

.ad-position-news-detail-top,
.ad-position-news-detail-bottom,
.ad-position-tool-detail-top,
.ad-position-tool-detail-bottom {
  @apply max-w-xs;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .ad-sidebar .ad-content {
    @apply max-w-full;
  }
}
</style>