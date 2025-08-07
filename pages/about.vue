<template>
  <div class="about-page">
    <!-- 页面头部 -->
    <div class="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 py-16">
      <div class="container mx-auto px-4 text-center">
        <div class="max-w-4xl mx-auto">
          <img 
            :src="brandConfig.logo" 
            :alt="brandConfig.name" 
            class="w-20 h-20 mx-auto mb-6"
          />
          <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            关于 {{ brandConfig.name }}
          </h1>
          <p class="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            {{ brandConfig.slogan }}
          </p>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="container mx-auto px-4 py-16">
      <!-- 我们的使命 -->
      <div class="max-w-4xl mx-auto mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">我们的使命</h2>
          <div class="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>
        
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div class="prose prose-lg dark:prose-invert max-w-none">
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              {{ brandConfig.name }} 创立于2023年，是一个专注于人工智能工具分享、评测和推荐的综合平台。我们致力于帮助用户发现和使用最优质的AI工具，提高工作效率和创作能力。
            </p>
            <p class="text-gray-600 dark:text-gray-300 mb-4">
              随着人工智能技术的飞速发展，各种AI工具层出不穷。我们深知用户在众多选择中迷失的困扰，因此我们的团队致力于为用户提供专业、客观、实用的AI工具推荐和评测服务。
            </p>
            <p class="text-gray-600 dark:text-gray-300">
              目前，我们的平台已收录超过5000款优质AI工具，涵盖AI写作、AI图像、AI编程、AI学习、AI音频、AI视频等多个领域。每月有超过100万的AI爱好者和专业人士访问我们的平台，寻找适合自己的AI工具和解决方案。
            </p>
          </div>
        </div>
      </div>

      <!-- 平台特色 -->
      <div class="max-w-6xl mx-auto mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">平台特色</h2>
          <div class="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">专业可信</h3>
            <p class="text-gray-600 dark:text-gray-300">每个工具都经过严格测试和评估，确保推荐质量</p>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">效率至上</h3>
            <p class="text-gray-600 dark:text-gray-300">帮助用户快速找到最适合的AI工具，提升工作效率</p>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">社区共建</h3>
            <p class="text-gray-600 dark:text-gray-300">与开发者和用户共同构建AI工具生态系统</p>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">智能搜索</h3>
            <p class="text-gray-600 dark:text-gray-300">强大的搜索和筛选功能，帮助用户快速找到合适的AI工具</p>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">使用指南</h3>
            <p class="text-gray-600 dark:text-gray-300">详细的使用教程和技巧分享，帮助用户更好地使用AI工具</p>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div class="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">社区交流</h3>
            <p class="text-gray-600 dark:text-gray-300">活跃的用户社区，分享使用心得和最佳实践</p>
          </div>
        </div>
      </div>

      <!-- 数据统计 -->
      <div class="max-w-4xl mx-auto mb-16">
        <div class="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <div class="text-center mb-8">
            <h2 class="text-2xl font-bold mb-2">平台数据</h2>
            <p class="text-blue-100">截至目前的平台发展数据</p>
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">5000+</div>
              <div class="text-blue-100 text-sm">AI工具收录</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">50+</div>
              <div class="text-blue-100 text-sm">工具分类</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">1000+</div>
              <div class="text-blue-100 text-sm">用户评价</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">100万+</div>
              <div class="text-blue-100 text-sm">月访问量</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 联系我们 -->
      <div class="max-w-4xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">联系我们</h2>
          <div class="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>
        
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">联系方式</h3>
              <div class="space-y-4">
                <div class="flex items-center">
                  <svg class="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <span class="text-gray-700 dark:text-gray-300">{{ brandConfig.contact.email }}</span>
                </div>
                
                <div class="flex items-center">
                  <svg class="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                  </svg>
                  <span class="text-gray-700 dark:text-gray-300">微信: {{ brandConfig.contact.wechat }}</span>
                </div>
                
                <div class="flex items-center">
                  <svg class="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"/>
                  </svg>
                  <span class="text-gray-700 dark:text-gray-300">QQ: {{ brandConfig.contact.qq }}</span>
                </div>
                
                <div class="flex items-center">
                  <svg class="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <span class="text-gray-700 dark:text-gray-300">{{ brandConfig.contact.phone }}</span>
                </div>
                
                <div class="flex items-start">
                  <svg class="w-5 h-5 text-blue-600 mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <span class="text-gray-700 dark:text-gray-300">{{ brandConfig.contact.address }}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">合作与反馈</h3>
              <div class="space-y-4">
                <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">商务合作</h4>
                  <p class="text-gray-600 dark:text-gray-300 text-sm">广告投放、品牌合作、战略合作等商务洽谈</p>
                </div>
                
                <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">工具提交</h4>
                  <p class="text-gray-600 dark:text-gray-300 text-sm">推荐优质AI工具，加入我们的收录库</p>
                </div>
                
                <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">意见反馈</h4>
                  <p class="text-gray-600 dark:text-gray-300 text-sm">网站建议、Bug反馈、功能需求等</p>
                </div>
                
                <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">技术支持</h4>
                  <p class="text-gray-600 dark:text-gray-300 text-sm">使用帮助、技术咨询、账户问题等</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 快速联系按钮 -->
          <div class="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 text-center">
            <a 
              :href="getMailtoLink('网站咨询', '您好！我想了解更多关于 ' + brandConfig.name + ' 的信息。')"
              class="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              立即联系我们
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { brandConfig, getMailtoLink } from '~/utils/brandConfig'

// 页面元数据
definePageMeta({
  title: '关于我们',
  description: '了解AI RankBox的使命、愿景和团队，我们致力于为用户提供最优质的AI工具发现和评测服务。'
})

// SEO设置
import { useAboutSEO } from '~/utils/seoHelper'
useAboutSEO()
</script>

<style scoped>
.about-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
</style>