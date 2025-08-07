<template>
  <div class="submit-tool-page">
    <!-- 页面头部 -->
    <div class="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 py-16">
      <div class="container mx-auto px-4 text-center">
        <div class="max-w-4xl mx-auto">
          <div class="mb-8">
            <svg class="w-16 h-16 mx-auto mb-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              提交AI工具
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              分享优质AI工具，让更多人发现和使用
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="container mx-auto px-4 py-16">
      <div class="max-w-4xl mx-auto">
        <!-- 主要提示卡片 -->
        <div class="max-w-4xl mx-auto mb-12">
          <div class="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-8 rounded-2xl border border-blue-100 dark:border-blue-800/30">
            <p class="text-lg text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              🎯 <strong>我们正在寻找优秀的AI工具</strong>，为 {{ brandConfig.name }} 的用户提供更多选择！
            </p>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              为了确保收录质量，我们采用人工审核机制。请通过以下方式联系我们，我们会详细了解您的工具并快速响应。
            </p>
          </div>
        </div>

        <!-- 提交要求 -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">提交要求</h2>
          <div class="space-y-4">
            <div class="flex items-start">
              <svg class="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <div>
                <h3 class="font-semibold text-gray-900 dark:text-white">工具完整性</h3>
                <p class="text-gray-600 dark:text-gray-300">请确保AI工具可以正常访问使用，功能完整稳定</p>
              </div>
            </div>
            
            <div class="flex items-start">
              <svg class="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <div>
                <h3 class="font-semibold text-gray-900 dark:text-white">信息准确性</h3>
                <p class="text-gray-600 dark:text-gray-300">提供准确的工具信息，包括名称、功能描述、官网链接等</p>
              </div>
            </div>
            
            <div class="flex items-start">
              <svg class="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <div>
                <h3 class="font-semibold text-gray-900 dark:text-white">内容合规</h3>
                <p class="text-gray-600 dark:text-gray-300">工具内容需符合相关法律法规，不包含违法违规信息</p>
              </div>
            </div>
            
            <div class="flex items-start">
              <svg class="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <div>
                <h3 class="font-semibold text-gray-900 dark:text-white">原创性</h3>
                <p class="text-gray-600 dark:text-gray-300">优先收录原创性强、创新性高的AI工具</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 需要提供的信息 -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">需要提供的信息</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <div class="border-l-4 border-blue-500 pl-4">
                <h3 class="font-semibold text-gray-900 dark:text-white mb-2">基础信息</h3>
                <ul class="text-gray-600 dark:text-gray-300 space-y-1">
                  <li>• 工具名称</li>
                  <li>• 官方网站</li>
                  <li>• 工具分类</li>
                  <li>• 价格模式</li>
                </ul>
              </div>
              
              <div class="border-l-4 border-green-500 pl-4">
                <h3 class="font-semibold text-gray-900 dark:text-white mb-2">详细描述</h3>
                <ul class="text-gray-600 dark:text-gray-300 space-y-1">
                  <li>• 功能特点</li>
                  <li>• 使用场景</li>
                  <li>• 优势亮点</li>
                  <li>• 用户评价</li>
                </ul>
              </div>
            </div>
            
            <div class="space-y-4">
              <div class="border-l-4 border-purple-500 pl-4">
                <h3 class="font-semibold text-gray-900 dark:text-white mb-2">媒体资源</h3>
                <ul class="text-gray-600 dark:text-gray-300 space-y-1">
                  <li>• Logo图片</li>
                  <li>• 产品截图</li>
                  <li>• 演示视频</li>
                  <li>• 宣传素材</li>
                </ul>
              </div>
              
              <div class="border-l-4 border-orange-500 pl-4">
                <h3 class="font-semibold text-gray-900 dark:text-white mb-2">联系信息</h3>
                <ul class="text-gray-600 dark:text-gray-300 space-y-1">
                  <li>• 开发团队</li>
                  <li>• 联系邮箱</li>
                  <li>• 社交媒体</li>
                  <li>• 技术支持</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- 联系卡片区域 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <!-- 邮箱联系卡片 -->
          <div class="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div class="bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-center">
              <div class="text-white text-3xl mb-3">📧</div>
              <h3 class="text-white font-semibold text-lg">邮件联系</h3>
              <p class="text-blue-100 text-sm mt-1">最直接的方式</p>
            </div>
            <div class="p-6 text-center">
              <a 
                :href="getMailtoLink('AI工具提交申请', generateEmailTemplate())"
                class="inline-flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                发送邮件
              </a>
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-3">
                {{ brandConfig.contact.email }}
              </p>
            </div>
          </div>

          <!-- 微信联系卡片 -->
          <div class="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div class="bg-gradient-to-br from-green-500 to-green-600 p-6 text-center">
              <div class="text-white text-3xl mb-3">💬</div>
              <h3 class="text-white font-semibold text-lg">微信咨询</h3>
              <p class="text-green-100 text-sm mt-1">实时沟通</p>
            </div>
            <div class="p-6 text-center">
              <button 
                @click="showWechatModal = true"
                class="inline-flex items-center justify-center w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                </svg>
                扫码咨询
              </button>
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-3">添加商务微信</p>
            </div>
          </div>

          <!-- 广告合作卡片 -->
          <div class="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div class="bg-gradient-to-br from-purple-500 to-purple-600 p-6 text-center">
              <div class="text-white text-3xl mb-3">💰</div>
              <h3 class="text-white font-semibold text-lg">广告合作</h3>
              <p class="text-purple-100 text-sm mt-1">推广服务</p>
            </div>
            <div class="p-6 text-center">
              <NuxtLink 
                to="/advertising"
                class="inline-flex items-center justify-center w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                了解详情
              </NuxtLink>
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-3">广告位与推广方案</p>
            </div>
          </div>
        </div>

        <!-- 为什么提交部分 -->
        <div class="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl">
          <h2 class="text-xl font-bold text-blue-800 dark:text-blue-300 mb-4">
            为什么要在 {{ brandConfig.name }} 上提交您的工具?
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
              <div class="text-blue-600 dark:text-blue-400 text-xl mb-2">👀</div>
              <h3 class="font-medium text-gray-900 dark:text-white mb-2">提高曝光度</h3>
              <p class="text-gray-600 dark:text-gray-400 text-sm">
                让您的AI工具被更多对技术感兴趣的用户发现，扩大您的用户群体
              </p>
            </div>

            <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
              <div class="text-blue-600 dark:text-blue-400 text-xl mb-2">🔍</div>
              <h3 class="font-medium text-gray-900 dark:text-white mb-2">增强可发现性</h3>
              <p class="text-gray-600 dark:text-gray-400 text-sm">
                我们的分类系统帮助用户根据需求找到合适的工具，让您的产品被对的人看到
              </p>
            </div>

            <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
              <div class="text-blue-600 dark:text-blue-400 text-xl mb-2">🌐</div>
              <h3 class="font-medium text-gray-900 dark:text-white mb-2">加入AI社区</h3>
              <p class="text-gray-600 dark:text-gray-400 text-sm">
                成为AI工具生态系统的一部分，与其他创新者并肩，共同推动行业发展
              </p>
            </div>
          </div>
        </div>
        
        <!-- 微信二维码模态框 -->
        <div v-if="showWechatModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" @click="showWechatModal = false">
          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4" @click.stop>
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">微信联系</h3>
              <button @click="showWechatModal = false" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div class="text-center">
              <img src="/images/wechat-qr.jpg" alt="微信二维码" class="w-[300px] h-[300px] object-contain mx-auto mb-4" />
              <p class="text-sm text-gray-600 dark:text-gray-300 mb-4">扫码添加微信</p>
              <button @click="openWechat" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition-colors mr-2">
                打开微信添加
              </button>
              <button @click="showWechatModal = false" class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors">
                关闭
              </button>
            </div>
          </div>
        </div>

        <!-- 审核流程 -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mt-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">审核流程</h2>
          <div class="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 md:space-x-8">
            <div class="flex flex-col items-center text-center">
              <div class="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">
                1
              </div>
              <h3 class="font-semibold text-gray-900 dark:text-white mb-2">提交信息</h3>
              <p class="text-gray-600 dark:text-gray-300 text-sm">通过联系方式发送工具详细信息</p>
            </div>
            
            <svg class="w-8 h-8 text-gray-400 hidden md:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
            
            <div class="flex flex-col items-center text-center">
              <div class="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">
                2
              </div>
              <h3 class="font-semibold text-gray-900 dark:text-white mb-2">初步审核</h3>
              <p class="text-gray-600 dark:text-gray-300 text-sm">团队核实工具信息和可用性</p>
            </div>
            
            <svg class="w-8 h-8 text-gray-400 hidden md:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
            
            <div class="flex flex-col items-center text-center">
              <div class="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">
                3
              </div>
              <h3 class="font-semibold text-gray-900 dark:text-white mb-2">详细评测</h3>
              <p class="text-gray-600 dark:text-gray-300 text-sm">深度测试工具功能和用户体验</p>
            </div>
            
            <svg class="w-8 h-8 text-gray-400 hidden md:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
            
            <div class="flex flex-col items-center text-center">
              <div class="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">
                4
              </div>
              <h3 class="font-semibold text-gray-900 dark:text-white mb-2">发布上线</h3>
              <p class="text-gray-600 dark:text-gray-300 text-sm">通过审核后正式收录展示</p>
            </div>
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
  title: '提交AI工具',
  description: '推荐优质AI工具，与更多用户分享，让AI工具发挥更大价值。'
})

// 响应式数据
const showWechatModal = ref(false)

// 打开微信
const openWechat = () => {
  try {
    // 移动端尝试打开微信
    const wechatUrl = 'weixin://'
    window.location.href = wechatUrl
  } catch {
    // 如果微信未安装，显示提示
    alert('请确保已安装微信，然后扫描二维码添加好友')
  }
}

// 生成邮件模板
const generateEmailTemplate = () => {
  return `您好！

我想向 ${brandConfig.name} 推荐一个AI工具，详细信息如下：

【基础信息】
工具名称：
官方网站：
工具分类：
价格模式：

【功能描述】
主要功能：
使用场景：
优势特点：

【媒体资源】
Logo链接：
截图链接：
演示视频：

【联系信息】
开发团队：
联系邮箱：
其他说明：

谢谢！

--
此邮件通过 ${brandConfig.name} 官网发送
网站：${brandConfig.url}`
}

// SEO设置
import { useSEO } from '~/utils/seoHelper'
useSEO({
  title: '提交AI工具',
  description: '向AI RankBox推荐优质AI工具，与更多用户分享，让AI工具发挥更大价值。我们提供专业的工具评测和收录服务。',
  keywords: ['提交AI工具', 'AI工具推荐', 'AI工具收录', '工具提交审核']
})
</script>

<style scoped>
/* 页面特定样式 */
.submit-tool-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

/* 响应式调整 */
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>