<template>
  <div class="tool-detail-page">
    <!-- 调试信息已移除 -->
    
    <div v-if="pending" class="container mx-auto px-4 py-8">
      <SkeletonDetail type="tool" />
    </div>

    <div v-else-if="!tool" class="container mx-auto px-4 py-8 text-center">
      <div class="max-w-md mx-auto">
        <svg class="w-24 h-24 text-gray-300 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"/>
        </svg>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">工具不存在</h1>
        <p class="text-gray-600 dark:text-gray-400 mb-6">抱歉，您访问的工具页面不存在或已被删除。</p>
        <NuxtLink
          to="/"
          class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          返回首页
        </NuxtLink>
      </div>
    </div>

    <div v-else class="container mx-auto px-4 py-8">
      <!-- 面包屑导航 -->
      <nav class="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <NuxtLink to="/" class="hover:text-blue-600 dark:hover:text-blue-400">首页</NuxtLink>
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
        </svg>
        <NuxtLink to="/tools" class="hover:text-blue-600 dark:hover:text-blue-400">AI工具</NuxtLink>
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
        </svg>
        <span class="text-gray-900 dark:text-white">{{ tool?.name }}</span>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- 主要内容区域 -->
        <div class="lg:col-span-3">
          <!-- 工具基本信息 -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 mb-8">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <!-- 左侧：截图轮播 -->
              <div class="screenshot-carousel h-80">
                <div 
                  v-if="tool?.screenshots && tool.screenshots.length > 0" 
                  class="relative h-full"
                  @mouseenter="pauseAutoScroll"
                  @mouseleave="resumeAutoScroll"
                >
                  <!-- 主要截图显示 -->
                  <div class="relative h-full rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                    <img
                      :src="tool.screenshots[currentScreenshotIndex]"
                      :alt="`${tool.name} 截图 ${currentScreenshotIndex + 1}`"
                      class="w-full h-full object-cover transition-opacity duration-300"
                      @error="handleImageError"
                    />
                    
                    <!-- 截图导航按钮 -->
                    <button
                      v-if="tool.screenshots.length > 1"
                      @click="previousScreenshot"
                      class="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                      </svg>
                    </button>
                    
                    <button
                      v-if="tool.screenshots.length > 1"
                      @click="nextScreenshot"
                      class="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                      </svg>
                    </button>
                    
                    <!-- 截图指示器 -->
                    <div v-if="tool.screenshots.length > 1" class="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2">
                      <button
                        v-for="(screenshot, index) in tool.screenshots"
                        :key="index"
                        @click="currentScreenshotIndex = index"
                        class="w-2 h-2 rounded-full transition-colors"
                        :class="index === currentScreenshotIndex ? 'bg-white' : 'bg-white/50'"
                      ></button>
                    </div>
                    
                    <!-- 点击图片直接放大查看 -->
                    <div 
                      @click="openImageModal(tool.screenshots[currentScreenshotIndex], currentScreenshotIndex)"
                      class="absolute inset-0 cursor-pointer z-10"
                      title="点击放大查看"
                    ></div>
                  </div>
                </div>
                
                <!-- 如果没有截图，显示默认图片 -->
                <div v-else class="h-full rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                  <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
              </div>

              <!-- 右侧：工具信息 -->
              <div class="tool-info">
                <!-- Logo 和标题 -->
                <div class="flex items-start space-x-4 h-16 mb-4">
                  <div class="flex-shrink-0">
                    <div class="w-16 h-16 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-700 dark:to-gray-600 rounded-lg flex items-center justify-center shadow-lg">
                      <img
                        :src="tool.logoUrl || '/default-tool-icon.svg'"
                        :alt="tool.name + ' logo'"
                        class="w-12 h-12 object-contain rounded-lg"
                        @error="handleImageError"
                      />
                    </div>
                  </div>
                  <div class="flex-1 min-w-0 flex flex-col justify-between h-full">
                    <h1 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white truncate" :title="tool.name" style="min-height: 30px; line-height: 30px;">{{ tool.name }}</h1>
                    <!-- 分类标签 -->
                    <div v-if="categoryArray.length > 0" class="mt-2 flex flex-wrap gap-1">
                      <!-- 显示前4个分类 -->
                      <span
                        v-for="category in categoryArray.slice(0, 4)"
                        :key="category"
                        class="inline-flex items-center px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium rounded-full"
                      >
                        {{ category }}
                      </span>
                      <!-- 更多分类提示 -->
                      <span
                        v-if="categoryArray.length > 4"
                        class="inline-flex items-center px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs font-medium rounded-full"
                      >
                        +{{ categoryArray.length - 4 }}
                      </span>
                    </div>
                  </div>
                </div>
                
                <!-- 评分和浏览次数 -->
                <div class="flex items-center space-x-6 mb-6">
                  <div v-if="tool.rating" class="flex items-center space-x-2">
                    <div class="flex">
                      <svg
                        v-for="i in 5"
                        :key="i"
                        class="w-5 h-5"
                        :class="i <= Math.floor(tool.rating) ? 'text-yellow-400' : 'text-gray-300'"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    </div>
                    <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ tool.rating.toFixed(1) }}</span>
                  </div>
                  
                  <div v-if="tool.view_count" class="flex items-center space-x-1 text-gray-500 dark:text-gray-400">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                    <span class="text-sm">{{ formatNumber(tool.view_count) }} 次浏览</span>
                  </div>
                </div>

                <!-- 简介 -->
                <div class="mb-6">
                  <p class="text-gray-600 dark:text-gray-300 leading-relaxed tool-description">{{ tool.description }}</p>
                </div>


                <!-- 适用角色 -->
                <div v-if="roleArray.length > 0" class="flex flex-wrap gap-2 mb-6">
                  
                  <span
                    v-for="role in roleArray"
                    :key="role"
                    class="text-blue-500 font-bold text-sm"
                  >
                    #{{ role }}
                  </span>
                </div>

                <!-- 操作按钮 -->
                <div class="flex items-center space-x-4">
                  <a
                    v-if="tool.websiteUrl"
                    :href="tool.websiteUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    @click="handleWebsiteClick"
                    class="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                  >
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                    访问官网
                  </a>
                  
                  <button
                    @click="shareUrl"
                    class="inline-flex items-center px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"/>
                    </svg>
                    分享
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 工具详细描述 -->
          <div v-if="parsedContent" class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">详细介绍</h2>
            
            <!-- JSON格式内容 -->
            <div v-if="parsedContent.isJson" class="space-y-8 text-sm">
              <!-- 主要功能 -->
              <section v-if="parsedContent.data.functions" class="space-y-4">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white flex items-center border-l-4 border-[rgb(58,208,173)] pl-3 mb-4">
                  {{ tool?.name }} 的主要功能
                </h3>
                <ul class="space-y-3">
                  <li v-for="func in parsedContent.data.functions" :key="func.name" class="flex items-start space-x-3">
                    <span class="flex-shrink-0 w-1.5 h-1.5 bg-gray-400 rounded-full mt-2"></span>
                    <div class="flex-1">
                      <strong class="text-gray-900 dark:text-white">{{ func.name }}：</strong>
                      <span class="text-gray-600 dark:text-gray-300 leading-relaxed" v-html="processContentWithLinks(func.description, toolId)"></span>
                    </div>
                  </li>
                </ul>
              </section>

              <!-- 适用角色 -->
              <section v-if="parsedContent.data.roles" class="space-y-4">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white flex items-center border-l-4 border-[rgb(58,208,173)] pl-3 mb-4">
                  适用角色
                </h3>
                <ul class="space-y-3">
                  <li v-for="role in parsedContent.data.roles" :key="role.name" class="flex items-start space-x-3">
                    <span class="flex-shrink-0 w-1.5 h-1.5 bg-gray-400 rounded-full mt-2"></span>
                    <div class="flex-1">
                      <strong class="text-gray-900 dark:text-white">{{ role.name }}：</strong>
                      <span class="text-gray-600 dark:text-gray-300 leading-relaxed" v-html="processContentWithLinks(role.description, toolId)"></span>
                    </div>
                  </li>
                </ul>
              </section>

              <!-- 工具特点 -->
              <section v-if="parsedContent.data.features" class="space-y-4">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white flex items-center border-l-4 border-[rgb(58,208,173)] pl-3 mb-4">
                  工具特点
                </h3>
                <ul class="space-y-3">
                  <li v-for="feature in parsedContent.data.features" :key="feature.name" class="flex items-start space-x-3">
                    <span class="flex-shrink-0 w-1.5 h-1.5 bg-gray-400 rounded-full mt-2"></span>
                    <div class="flex-1">
                      <strong class="text-gray-900 dark:text-white">{{ feature.name }}：</strong>
                      <span class="text-gray-600 dark:text-gray-300 leading-relaxed" v-html="processContentWithLinks(feature.description, toolId)"></span>
                    </div>
                  </li>
                </ul>
              </section>

              <!-- 使用场景 -->
              <section v-if="parsedContent.data.scenarios" class="space-y-4">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white flex items-center border-l-4 border-[rgb(58,208,173)] pl-3 mb-4">
                  使用场景
                </h3>
                <ul class="space-y-3">
                  <li v-for="scenario in parsedContent.data.scenarios" :key="scenario.name" class="flex items-start space-x-3">
                    <span class="flex-shrink-0 w-1.5 h-1.5 bg-gray-400 rounded-full mt-2"></span>
                    <div class="flex-1">
                      <strong class="text-gray-900 dark:text-white">{{ scenario.name }}：</strong>
                      <span class="text-gray-600 dark:text-gray-300 leading-relaxed" v-html="processContentWithLinks(scenario.description, toolId)"></span>
                    </div>
                  </li>
                </ul>
              </section>

              <!-- 价格方案 -->
              <section v-if="parsedContent.data.pricing_plan" class="space-y-4">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white flex items-center border-l-4 border-[rgb(58,208,173)] pl-3 mb-4">
                  收费方案
                </h3>
                <ul class="space-y-3">
                  <li v-for="plan in parsedContent.data.pricing_plan" :key="plan.name" class="flex items-start space-x-3">
                    <span class="flex-shrink-0 w-1.5 h-1.5 bg-gray-400 rounded-full mt-2"></span>
                    <div class="flex-1">
                      <strong class="text-gray-900 dark:text-white">{{ plan.name }}：</strong>
                      <span class="text-gray-600 dark:text-gray-300 leading-relaxed" v-html="processContentWithLinks(plan.description, toolId)"></span>
                    </div>
                  </li>
                </ul>
              </section>

              <!-- 使用方法 -->
              <section v-if="parsedContent.data.usage" class="space-y-4">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white flex items-center border-l-4 border-[rgb(58,208,173)] pl-3 mb-4">
                  使用方法
                </h3>
                <ul class="space-y-3">
                  <li v-for="usage in parsedContent.data.usage" :key="usage.name" class="flex items-start space-x-3">
                    <span class="flex-shrink-0 w-1.5 h-1.5 bg-gray-400 rounded-full mt-2"></span>
                    <div class="flex-1">
                      <strong class="text-gray-900 dark:text-white">{{ usage.name }}：</strong>
                      <span class="text-gray-600 dark:text-gray-300 leading-relaxed" v-html="processContentWithLinks(usage.description, toolId)"></span>
                    </div>
                  </li>
                </ul>
              </section>

              <!-- 常见问题 - 保留卡片效果 -->
              <section v-if="parsedContent.data.questions" class="space-y-4">
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white flex items-center border-l-4 border-[rgb(58,208,173)] pl-3 mb-4">
                  常见问题
                </h3>
                <div class="grid gap-4">
                  <div v-for="question in parsedContent.data.questions" :key="question.name" class="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                    <h4 class="font-medium text-gray-900 dark:text-white mb-2 flex items-start">
                      <svg class="w-5 h-5 mr-2 text-orange-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                      {{ question.name }}
                    </h4>
                    <p class="text-gray-600 dark:text-gray-300 text-sm leading-relaxed ml-7" v-html="processContentWithLinks(question.description, toolId)"></p>
                  </div>
                </div>
              </section>
            </div>

            <!-- 富文本内容 - 美化展示 -->
            <div v-else class="space-y-4">
              <div class="prose prose-lg dark:prose-invert max-w-none formatted-content" v-html="formatRichText(parsedContent.data)"></div>
            </div>
          </div>

          <!-- 兜底内容 -->
          <div v-else-if="tool.content" class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">详细介绍</h2>
            <div class="prose prose-lg dark:prose-invert max-w-none" v-html="processContentWithLinks(tool.content, toolId)"></div>
          </div>

        </div>

        <!-- 侧边栏 -->
        <div class="lg:col-span-1 space-y-6">
          <!-- 广告位 - 工具详情页上方 -->
          <AdDisplay position="tool_detail_top" />

          <!-- 广告位 - 工具详情页下方 -->
          <AdDisplay position="tool_detail_bottom" />

          <!-- 最新资讯组件 - 正常显示 -->
          <LatestNews :limit="5" :data="latestNews" />

          <!-- 推荐工具组件 - 带悬浮滚动效果 -->
          <ClientOnly>
            <FloatingScroll :top-offset="10">
              <RecommendedTools :limit="8" />
            </FloatingScroll>
          </ClientOnly>
        </div>
      </div>

      <!-- 底部：相关内容区域 -->
      <div class="mt-12 space-y-12">
        <!-- 相关资讯 -->
        <div id="related-news-section">
          <RelatedNews :tool-id="toolId" :limit="6" />
        </div>
        
        <!-- 相似工具推荐 -->
        <SimilarTools :tool-id="toolId" :category="tool?.category" :limit="12" />
      </div>
    </div>

    <!-- 图片放大模态框 - 固定在浏览器窗口中心 -->
    <Teleport to="body">
      <div 
        v-if="isImageModalOpen" 
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-90 backdrop-blur-sm"
        @click="closeImageModal"
        style="position: fixed !important; top: 0 !important; left: 0 !important; width: 100vw !important; height: 100vh !important;"
      >
        <!-- 关闭按钮 -->
        <button
          @click="closeImageModal"
          class="absolute top-6 right-6 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors z-10"
          title="关闭 (ESC)"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <!-- 图片容器 -->
        <div class="relative flex items-center justify-center w-full h-full p-8" @click.stop>
          <img
            :src="modalImageUrl"
            :alt="`${tool?.name} 截图 ${modalImageIndex + 1}`"
            class="max-w-[90vw] max-h-[90vh] object-contain rounded-lg shadow-2xl"
          />

          <!-- 左右导航按钮 -->
          <button
            v-if="tool?.screenshots && tool.screenshots.length > 1"
            @click="modalPrevImage"
            class="absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors z-10"
            title="上一张 (←)"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>

          <button
            v-if="tool?.screenshots && tool.screenshots.length > 1"
            @click="modalNextImage"
            class="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors z-10"
            title="下一张 (→)"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        <!-- 底部信息栏 -->
        <div v-if="tool?.screenshots && tool.screenshots.length > 1" class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4">
          <!-- 图片指示器 -->
          <div class="flex space-x-2 bg-black/50 rounded-full px-4 py-2">
            <button
              v-for="(screenshot, index) in tool.screenshots"
              :key="index"
              @click="modalImageIndex = index; modalImageUrl = screenshot"
              class="w-3 h-3 rounded-full transition-colors"
              :class="index === modalImageIndex ? 'bg-white' : 'bg-white/50'"
            ></button>
          </div>
          
          <!-- 图片计数 -->
          <div class="text-white text-sm bg-black/50 px-3 py-1 rounded-full">
            {{ modalImageIndex + 1 }} / {{ tool?.screenshots?.length || 0 }}
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import type { Tool } from '~/types/tools'
import { processContentWithLinks, updateToolLinksData } from '~/utils/linkMatcher'

// 获取路由参数
const route = useRoute()
const toolId = route.params.id as string

// 页面组件初始化

// 导入 API 服务
import { staticToolsService, staticNewsService } from '~/utils/staticDataService'

// 导入Analytics服务
import { useAnalytics } from '~/utils/analyticsService'
const analytics = useAnalytics()

// 响应式数据
const currentScreenshotIndex = ref(0)

// 计算属性用于简化模板访问
const tool = computed(() => data.value?.tool)
const similarTools = computed(() => data.value?.similar || [])
const latestNews = computed(() => {
  const news = data.value?.news || []
  console.log('🔍 latestNews computed:', news.length, news)
  return news
})
const recommendedTools = computed(() => {
  const tools = data.value?.recommended || []
  console.log('🔍 recommendedTools computed:', tools.length, tools)
  return tools
})

// 模拟数据（作为后备）
const mockToolData: Record<string, Tool> = {
}

const mockSimilarTools: Tool[] = [
]

const mockLatestNews = [
  
]

const mockRecommendedTools: Tool[] = [
  
]

// 🔧 修复客户端导航数据加载问题 - 使用refreshCookie确保客户端导航时数据刷新
const refreshCookie = useCookie('tool-refresh', { default: () => Date.now() })
const { data, pending, refresh } = await useLazyAsyncData(`tool-detail-${toolId}-${refreshCookie.value}`, async () => {
  // 使用静态数据服务获取工具详情，自动适应环境
  let toolDetail = null
  
  // 1. 优先使用静态数据服务获取工具详情
  try {
    const response = await staticToolsService.getToolDetail(toolId)
    if (response && response.success && response.data) {
      toolDetail = response.data
    }
  } catch (error) {
    console.warn('静态数据服务获取失败，尝试备用方法:', error)
  }
  
  // 2. 如果静态服务失败，尝试从汇总数据获取
  if (!toolDetail) {
    try {
      const allToolsResponse = await staticToolsService.getHotTools(1000) // 获取更多工具数据
      if (allToolsResponse && allToolsResponse.success && allToolsResponse.data) {
        toolDetail = allToolsResponse.data.find((t: any) => t.id === toolId)
      }
    } catch (error) {
      console.warn('备用获取方法也失败:', error)
    }
  }
  
  if (!toolDetail) {
    throw createError({
      statusCode: 404,
      statusMessage: '工具不存在'
    })
  }
  
  // 🔧 标准化数据结构，确保服务端客户端一致，包含SEO字段
  const standardizedTool = {
    id: String(toolDetail.id || toolId),
    name: String(toolDetail.name || toolDetail.title || ''),
    description: String(toolDetail.description || toolDetail.summary || ''),
    content: String(toolDetail.content || toolDetail.long_description || ''),
    htmlContent: String(toolDetail.htmlContent || toolDetail.html_content || ''),
    logoUrl: String(toolDetail.logo_url || toolDetail.logoUrl || '/default-tool-icon.svg'),
    websiteUrl: String(toolDetail.website_url || toolDetail.websiteUrl || ''),
    category: String(toolDetail.category || ''),
    subcategory_names: String(toolDetail.subcategory_names || ''),
    rolenames: String(toolDetail.rolenames || ''),
    tags: Array.isArray(toolDetail.tags) ? toolDetail.tags : [],
    pricing: String(toolDetail.pricing || toolDetail.price || ''),
    rating: Number(toolDetail.rating || toolDetail.score || 0),
    view_count: Number(toolDetail.view_count || toolDetail.viewCount || 0),
    created_at: String(toolDetail.created_at || toolDetail.createdAt || ''),
    screenshots: Array.isArray(toolDetail.screenshots) ? toolDetail.screenshots : [],
    // 🔧 添加SEO字段
    seo_keywords: Array.isArray(toolDetail.seo_keywords) ? toolDetail.seo_keywords : [],
    meta_description: String(toolDetail.meta_description || ''),
    seo_title: String(toolDetail.seo_title || ''),
    canonical_url: String(toolDetail.canonical_url || ''),
    // 🔧 添加其他可能需要的字段
    logo_url: String(toolDetail.logo_url || toolDetail.logoUrl || '/default-tool-icon.svg'),
    website_url: String(toolDetail.website_url || toolDetail.websiteUrl || ''),
    price: Number(toolDetail.price || 0),
    score: Number(toolDetail.score || toolDetail.rating || 0)
  }
  
  // 🔧 使用静态数据服务获取侧边栏数据
  let sidebarNews: any[] = []
  let sidebarTools: any[] = []
  
  try {
    // 使用静态数据服务获取最新资讯
    const newsResponse = await staticNewsService.getLatestNews(5)
    if (newsResponse && newsResponse.success && Array.isArray(newsResponse.data)) {
      sidebarNews = newsResponse.data.map((news: any) => ({
        id: Number(news.id),
        title: String(news.title || ''),
        published_at: String(news.published_at || news.publishedAt || ''),
        view_count: Number(news.view_count || news.viewCount || 0)
      }))
    }
  } catch (error) {
    console.warn('获取侧边栏资讯失败:', error)
    sidebarNews = []
  }
  
  try {
    // 使用静态数据服务获取推荐工具
    const toolsResponse = await staticToolsService.getHotTools(20) // 获取更多，然后过滤
    if (toolsResponse && toolsResponse.success && Array.isArray(toolsResponse.data)) {
      sidebarTools = toolsResponse.data
        .filter((t: any) => String(t.id) !== String(toolId))
        .slice(0, 6)
        .map((tool: any) => ({
          id: String(tool.id),
          name: String(tool.name || ''),
          description: String(tool.description || ''),
          logoUrl: String(tool.logo_url || tool.logoUrl || '/default-tool-icon.svg'),
          websiteUrl: String(tool.website_url || tool.websiteUrl || ''),
          rating: Number(tool.score || tool.rating || 0),
          view_count: Number(tool.view_count || tool.viewCount || 0)
        }))
    }
  } catch (error) {
    console.warn('获取推荐工具失败:', error)
    sidebarTools = []
  }
  
  // 🔧 返回完全标准化的数据结构
  return {
    tool: standardizedTool,
    similar: [],
    news: sidebarNews,
    recommended: sidebarTools
  }
}, {
  server: true,  // 🔧 服务端渲染
  lazy: true,    // 🔧 启用懒加载，避免阻塞路由切换
  default: () => ({
    tool: null,
    similar: [],
    news: [],
    recommended: []
  })
})

// 🔧 监听路由变化，确保数据刷新
watchEffect(() => {
  if (process.client && route.params.id !== toolId) {
    // 路由参数变化时刷新cookie并重新获取数据
    refreshCookie.value = Date.now()
    refresh()
  }
})

// 🔧 客户端导航时强制刷新数据
onMounted(() => {
  // 检查是否是客户端导航（非首次加载）
  if (process.client && !tool.value && !pending.value) {
    console.log('🔄 客户端导航检测到数据缺失，强制刷新...')
    refreshCookie.value = Date.now()
    nextTick(() => {
      refresh()
    })
  }
  
  // 🔧 Analytics页面访问跟踪
  const pageTitle = tool.value ? `${tool.value.name} - AI工具详情` : 'AI工具详情'
  const pageTracker = analytics.trackPageView('tool-detail', route.fullPath, pageTitle)
  
  // 自动UTM跟踪
  analytics.autoTrackUTM()
  
  // 页面卸载时停止跟踪
  onUnmounted(() => {
    if (pageTracker && pageTracker.stop) {
      pageTracker.stop()
    }
  })
})

// SEO设置 - 使用 watchEffect 来响应数据变化
watchEffect(() => {
  if (tool.value) {
    // 🔧 更新工具链接数据，确保内链生成使用正确的工具ID
    if (data.value?.recommended && data.value.recommended.length > 0) {
      updateToolLinksData(data.value.recommended)
    }
    
    // 🔧 Analytics跟踪 - 工具详情页访问记录
    analytics.trackToolView(tool.value.id, tool.value.name, 'view')
    
    // 🔧 使用静态数据中的SEO字段
    const seoTitle = tool.value.seo_title || `${tool.value.name} - AI工具详情 | AIRankBox`
    const metaDesc = tool.value.meta_description || tool.value.description || `了解${tool.value.name}的详细功能、使用方法和用户评价。`
    const keywords = Array.isArray(tool.value.seo_keywords) ? tool.value.seo_keywords.join(', ') : ''
    const canonicalUrl = tool.value.canonical_url || `https://airankbox.com/tools/${route.params.id}`
    
    useSeoMeta({
      title: seoTitle,
      ogTitle: seoTitle,
      description: metaDesc,
      ogDescription: metaDesc,
      keywords: keywords,
      ogImage: tool.value.logo_url || tool.value.logoUrl || '/images/tool-og-image.jpg',
      ogUrl: canonicalUrl,
      ogType: 'website',
      ogSiteName: 'AIRankBox',
      twitterCard: 'summary_large_image',
      twitterTitle: seoTitle,
      twitterDescription: metaDesc,
      twitterImage: tool.value.logo_url || tool.value.logoUrl || '/images/tool-og-image.jpg',
      twitterSite: '@AIRankBox',
      robots: 'index, follow',
      author: 'AIRankBox',
      viewport: 'width=device-width, initial-scale=1'
    })

    // 结构化数据和canonical链接
    useHead({
      link: [
        {
          rel: 'canonical',
          href: canonicalUrl
        }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: tool.value.name,
            description: tool.value.description,
            url: tool.value.website_url || tool.value.websiteUrl,
            image: tool.value.logo_url || tool.value.logoUrl,
            applicationCategory: 'AI工具',
            operatingSystem: 'Web',
            offers: {
              '@type': 'Offer',
              price: tool.value.price || 0,
              priceCurrency: 'USD'
            },
            aggregateRating: tool.value.score ? {
              '@type': 'AggregateRating',
              ratingValue: tool.value.score,
              ratingCount: tool.value.review_count || tool.value.view_count || 1,
              bestRating: 5,
              worstRating: 1
            } : undefined,
            publisher: {
              '@type': 'Organization',
              name: 'AIRankBox',
              url: 'https://airankbox.com'
            }
          })
        }
      ]
    })
  }
})

// 处理标签，正确按逗号切割并过滤空值
const processedTags = computed(() => {
  if (!tool.value?.tags) return []
  
  // 如果是数组，直接使用
  if (Array.isArray(tool.value.tags)) {
    return tool.value.tags.filter(tag => tag && tag.trim().length > 0)
  }
  
  // 如果是字符串，按逗号分割
  if (typeof tool.value.tags === 'string') {
    return tool.value.tags
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag && tag.length > 0)
      .slice(0, 10) // 限制显示数量
  }
  
  return []
})

const categoryArray = computed(() => {
  if (!tool.value?.subcategory_names || tool.value.subcategory_names === null) return []
  
  // 确保是字符串类型
  const subcategoryNames = String(tool.value.subcategory_names)
  if (!subcategoryNames || subcategoryNames.trim() === '') return []
  
  return subcategoryNames
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag && tag.length > 0 && tag !== 'null' && tag !== 'undefined')
      .slice(0, 10) // 限制显示数量
})

const roleArray = computed(() => {
  if (!tool.value?.rolenames || tool.value.rolenames === null) return []
  
  // 确保是字符串类型
  const rolenames = String(tool.value.rolenames)
  if (!rolenames || rolenames.trim() === '') return []
  
  return rolenames
      .split(',')
      .map(role => role.trim())
      .filter(role => role && role.length > 0 && role !== 'null' && role !== 'undefined')
      .slice(0, 10) // 限制显示数量
})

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

// 🔧 修复日期格式化，确保服务端客户端一致
const formatDate = (dateString: string): string => {
  if (!dateString) return ''
  try {
    // 使用 UTC 时间避免时区差异导致的 hydration 不匹配
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return ''
    return date.toISOString().split('T')[0] // 返回 YYYY-MM-DD 格式
  } catch (error) {
    return ''
  }
}

// getCategoryName 函数已移除，因为现在使用 subcategory_names 而不是 tool.category

// 解析 htmlContent 字段
const parseHtmlContent = (htmlContent: string) => {
  if (!htmlContent) return null
  
  try {
    // 尝试解析为JSON
    const parsed = JSON.parse(htmlContent)
    return {
      isJson: true,
      data: parsed
    }
  } catch (error) {
    // 如果不是JSON，返回富文本
    return {
      isJson: false,
      data: htmlContent
    }
  }
}

// 获取解析后的内容
const parsedContent = computed(() => {
  if (!tool.value?.htmlContent) return null
  return parseHtmlContent(tool.value.htmlContent)
})

// 格式化富文本内容
const formatRichText = (text: string): string => {
  if (!text) return ''
  
  let formatted = text.trim()
  
  // 分段处理
  const paragraphs = formatted.split(/\n\s*\n/)
  
  const processedParagraphs = paragraphs.map(paragraph => {
    let p = paragraph.trim()
    
    // 处理标题（如：●【功能介绍】）
    p = p.replace(/●\s*【([^】]+)】/g, '<h3 class="text-lg font-semibold text-gray-900 dark:text-white mt-6 mb-3 flex items-center"><span class="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>$1</h3>')
    
    // 处理子标题（如：● 看精彩直播）
    p = p.replace(/●\s*([^\n]+)/g, '<h4 class="text-base font-medium text-gray-800 dark:text-gray-200 mt-4 mb-2 flex items-center"><span class="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></span>$1</h4>')
    
    // 处理列表项（以 - 或 • 开头）
    p = p.replace(/^[\-•]\s*(.+)$/gm, '<li class="text-gray-600 dark:text-gray-300 ml-4 mb-1">$1</li>')
    
    // 处理链接
    p = p.replace(/(https?:\/\/[^\s<>"]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 hover:underline break-all">$1</a>')
    
    // 处理单行换行
    p = p.replace(/\n/g, '<br>')
    
    // 包装段落
    if (p && !p.startsWith('<h') && !p.startsWith('<li')) {
      p = `<p class="text-gray-600 dark:text-gray-300 leading-relaxed mb-3">${p}</p>`
    }
    
    return p
  })
  
  // 处理列表项
  let result = processedParagraphs.join('\n')
  result = result.replace(/(<li[^>]*>.*?<\/li>\s*)+/gs, '<ul class="list-none space-y-1 mb-4">$&</ul>')
  
  // 添加内部链接处理
  result = processContentWithLinks(result, toolId)
  
  return result
}

// 分享URL
const shareUrl = async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: tool.value?.name,
        text: tool.value?.description,
        url: window.location.href,
      })
    } catch (error) {
      console.log('分享取消或失败')
    }
  } else {
    // 复制到剪贴板
    await navigator.clipboard.writeText(window.location.href)
    // 这里可以显示一个提示消息
  }
}

// 截图轮播控制
const autoScrollInterval = ref<NodeJS.Timeout | null>(null)
const isAutoScrollPaused = ref(false)

// 官网访问点击跟踪
const handleWebsiteClick = () => {
  if (tool.value) {
    analytics.trackToolView(tool.value.id, tool.value.name, 'website_click')
  }
}

const nextScreenshot = () => {
  if (tool.value?.screenshots && tool.value.screenshots.length > 0) {
    currentScreenshotIndex.value = (currentScreenshotIndex.value + 1) % tool.value.screenshots.length
  }
}

const previousScreenshot = () => {
  if (tool.value?.screenshots && tool.value.screenshots.length > 0) {
    currentScreenshotIndex.value = currentScreenshotIndex.value === 0 
      ? tool.value.screenshots.length - 1 
      : currentScreenshotIndex.value - 1
  }
}

// 开始自动滚动
const startAutoScroll = () => {
  if (tool.value?.screenshots && tool.value.screenshots.length > 1) {
    autoScrollInterval.value = setInterval(() => {
      if (!isAutoScrollPaused.value) {
        nextScreenshot()
      }
    }, 4000) // 每4秒切换一张
  }
}

// 停止自动滚动
const stopAutoScroll = () => {
  if (autoScrollInterval.value) {
    clearInterval(autoScrollInterval.value)
    autoScrollInterval.value = null
  }
}

// 暂停/恢复自动滚动
const pauseAutoScroll = () => {
  isAutoScrollPaused.value = true
}

const resumeAutoScroll = () => {
  isAutoScrollPaused.value = false
}

// 图片模态框状态
const isImageModalOpen = ref(false)
const modalImageUrl = ref('')
const modalImageIndex = ref(0)

// 打开图片模态框
const openImageModal = (imageUrl: string, index: number) => {
  modalImageUrl.value = imageUrl
  modalImageIndex.value = index
  isImageModalOpen.value = true
  // 阻止body滚动
  document.body.style.overflow = 'hidden'
}

// 关闭图片模态框
const closeImageModal = () => {
  isImageModalOpen.value = false
  document.body.style.overflow = 'unset'
}

// 模态框中的图片导航
const modalPrevImage = () => {
  if (tool.value?.screenshots && tool.value.screenshots.length > 0) {
    modalImageIndex.value = modalImageIndex.value === 0 
      ? tool.value.screenshots.length - 1 
      : modalImageIndex.value - 1
    modalImageUrl.value = tool.value.screenshots[modalImageIndex.value]
  }
}

const modalNextImage = () => {
  if (tool.value?.screenshots && tool.value.screenshots.length > 0) {
    modalImageIndex.value = (modalImageIndex.value + 1) % tool.value.screenshots.length
    modalImageUrl.value = tool.value.screenshots[modalImageIndex.value]
  }
}

// 键盘事件监听和自动滚动初始化
onMounted(() => {
  const handleKeydown = (e: KeyboardEvent) => {
    if (!isImageModalOpen.value) return
    
    switch (e.key) {
      case 'Escape':
        closeImageModal()
        break
      case 'ArrowLeft':
        modalPrevImage()
        break
      case 'ArrowRight':
        modalNextImage()
        break
    }
  }
  
  document.addEventListener('keydown', handleKeydown)
  
  // 启动截图自动滚动
  startAutoScroll()
  
  return () => {
    document.removeEventListener('keydown', handleKeydown)
    stopAutoScroll()
  }
})
</script>

<style scoped>
.formatted-content :deep(h3) {
  @apply text-lg font-semibold text-gray-900 dark:text-white mt-6 mb-3;
}

.formatted-content :deep(h4) {
  @apply text-base font-medium text-gray-800 dark:text-gray-200 mt-4 mb-2;
}

.formatted-content :deep(p) {
  @apply text-gray-600 dark:text-gray-300 leading-relaxed mb-3;
}

.formatted-content :deep(ul) {
  @apply list-none space-y-1 mb-4;
}

.formatted-content :deep(li) {
  @apply text-gray-600 dark:text-gray-300 ml-4 mb-1;
}

.formatted-content :deep(a) {
  @apply text-blue-600 dark:text-blue-400 hover:underline break-all;
}
.prose {
  color: inherit;
}

.prose h1,
.prose h2,
.prose h3,
.prose h4,
.prose h5,
.prose h6 {
  color: inherit;
}

.prose a {
  color: #3b82f6;
  text-decoration: underline;
}

.prose a:hover {
  color: #1d4ed8;
}

.dark .prose a {
  color: #60a5fa;
}

.dark .prose a:hover {
  color: #93c5fd;
}

/* 内部链接样式 */
:deep(.internal-link) {
  @apply text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300;
  @apply underline decoration-1 underline-offset-2;
  @apply transition-colors duration-200;
  @apply cursor-pointer;
}

:deep(.internal-link:hover) {
  @apply decoration-2;
}

/* 文本截断样式 */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 工具简介样式 */
.tool-description {
  max-height: 80px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
}
</style>
