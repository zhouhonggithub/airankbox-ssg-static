<template>
  <footer class="site-footer bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
    <div class="container mx-auto px-4 py-8">
      <!-- 主要Footer内容 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <!-- 网站介绍 -->
        <div class="lg:col-span-2">
          <div class="mb-4">
            <NuxtLink to="/" class="flex items-center space-x-2">
              <img
                src="/images/logo.png"
                alt="AI RankBox"
                class="h-8 w-8 object-contain"
              />
              <div>
                <div class="text-xl font-bold text-gray-900 dark:text-white">
                  AI RankBox
                </div>
                <div class="text-sm text-gray-600 dark:text-gray-400">
                  中国领先的AI工具排行榜平台
                </div>
              </div>
            </NuxtLink>
          </div>
          <p class="text-gray-600 dark:text-gray-400 mb-4 max-w-md">
            汇聚5000+优质人工智能工具，涵盖AI写作、AI绘图、AI编程等全领域，提供专业评测和详细使用指南。我们致力于为用户提供最优质的AI工具推荐、评测和资讯服务，帮助您在AI时代保持领先。
          </p>
          <div class="flex items-center space-x-4">
            <!-- 社交媒体链接 -->
            <div class="flex items-center space-x-4">
              <a href="https://github.com" target="_blank" 
                 class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                 title="GitHub">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>
              
              <span class="text-gray-400">|</span>
              
              <!-- 微信二维码 -->
              <div class="relative inline-block">
                <span class="text-sm text-gray-500 dark:text-gray-400 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      @mouseenter="showWechatQr = true"
                      @mouseleave="showWechatQr = false"
                      @click="showWechatModal = true">
                  微信：点我查看
                </span>
                <!-- 微信二维码悬浮显示 -->
                <div v-show="showWechatQr" 
                     class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-50"
                     @mouseenter="showWechatQr = true"
                     @mouseleave="showWechatQr = false">
                  <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700">
                    <div class="w-32 h-32 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                      <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                      </svg>
                    </div>
                    <p class="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">扫码添加微信</p>
                  </div>
                </div>
              </div>
              
              <span class="text-gray-400">|</span>
              
              <a href="mailto:airankbox@126.com" 
                 class="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                airankbox@126.com
              </a>
            </div>
          </div>
        </div>

        <!-- 产品服务 -->
        <div class="hidden md:block">
          <h3 class="text-base font-semibold text-gray-900 dark:text-white mb-3">产品服务</h3>
          <ul class="space-y-2">
            <li>
              <NuxtLink to="/" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                AI工具导航
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/news" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                AI前沿资讯
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/ranking" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                AI工具排行榜
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/submit" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                提交AI工具
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- 公司信息 -->
        <div class="hidden md:block">
          <h3 class="text-base font-semibold text-gray-900 dark:text-white mb-3">公司信息</h3>
          <ul class="space-y-2">
            <li>
              <NuxtLink to="/about" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                关于我们
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/contact" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                联系我们
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/privacy" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                隐私政策
              </NuxtLink>
            </li>
            <li>
              <button 
                @click="showDisclaimer = true"
                class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">
                免责声明
              </button>
            </li>
          </ul>
        </div>

        <!-- 移动端：产品服务和公司信息并排显示 -->
        <div class="md:hidden grid grid-cols-2 gap-6 col-span-1">
          <!-- 产品服务 -->
          <div>
            <h3 class="text-base font-semibold text-gray-900 dark:text-white mb-3">产品服务</h3>
            <ul class="space-y-2">
              <li>
                <NuxtLink to="/" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  AI工具导航
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/news" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  AI前沿资讯
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/ranking" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  工具排行榜
                </NuxtLink>
              </li>
            </ul>
          </div>

          <!-- 公司信息 -->
          <div>
            <h3 class="text-base font-semibold text-gray-900 dark:text-white mb-3">公司信息</h3>
            <ul class="space-y-2">
              <li>
                <NuxtLink to="/about" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  关于我们
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/contact" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  联系我们
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/privacy" class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  隐私政策
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 版权信息 -->
      <div class="border-t border-gray-200 dark:border-gray-800 pt-6">
        <div class="flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <div class="mb-2 md:mb-0 text-center md:text-left">
            <p>© {{ currentYear }} AI RankBox. 保留所有权利。</p>
            <p class="mt-1">
              <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" 
                 class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {{ brandConfig.icp }}
              </a>
            </p>
          </div>
          <div class="flex items-center space-x-4">
            <span>已收录 {{ toolCount.toLocaleString() }} 个AI工具</span>
            <span>•</span>
            <span>{{ newsCount.toLocaleString() }} 篇资讯</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 免责声明模态框 -->
    <div v-if="showDisclaimer" 
         class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
         @click="showDisclaimer = false">
      <div class="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-auto p-6"
           @click.stop>
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white">免责声明</h2>
          <button @click="showDisclaimer = false" 
                  class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <XMarkIcon class="h-6 w-6" />
          </button>
        </div>
        <div class="text-sm text-gray-600 dark:text-gray-400 space-y-4">
          <p>本网站提供的所有AI工具信息仅供参考，不构成任何投资建议或推荐。</p>
          <p>我们努力确保信息的准确性和及时性，但不对信息的完整性、准确性或可靠性做出任何明示或暗示的保证。</p>
          <p>用户在使用任何AI工具前，应自行进行充分的调研和评估。</p>
          <p>本网站不对用户因使用本站信息而产生的任何直接或间接损失承担责任。</p>
        </div>
      </div>
    </div>

    <!-- 微信二维码模态框 -->
    <div v-if="showWechatModal" 
         class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
         @click="showWechatModal = false">
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-sm w-full"
           @click.stop>
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white">微信二维码</h2>
          <button @click="showWechatModal = false" 
                  class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <XMarkIcon class="h-6 w-6" />
          </button>
        </div>
        <div class="text-center">
          <div class="w-48 h-48 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mx-auto mb-4">
            <svg class="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
            </svg>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400">扫码添加微信</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { XMarkIcon } from '@heroicons/vue/24/outline';
import { brandConfig } from '~/utils/brandConfig';

// 响应式数据
const showDisclaimer = ref(false);
const showWechatQr = ref(false);
const showWechatModal = ref(false);

// 计算属性
const currentYear = computed(() => new Date().getFullYear());
const toolCount = ref(916); // 从API获取
const newsCount = ref(564); // 从API获取

// 组件挂载时获取统计数据
onMounted(async () => {
  try {
    // 这里可以调用API获取实际的统计数据
    // const stats = await $fetch('/api/stats');
    // toolCount.value = stats.toolCount;
    // newsCount.value = stats.newsCount;
  } catch (error) {
    console.error('Failed to fetch stats:', error);
  }
});

// 检测是否为移动设备
const isMobile = () => {
  if (process.client) {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }
  return false;
};

// 打开微信
const openWechat = () => {
  if (isMobile()) {
    // 移动端尝试打开微信
    const wechatUrl = 'weixin://';
    window.location.href = wechatUrl;
    
    // 如果微信未安装，显示提示
    setTimeout(() => {
      alert('请确保已安装微信，然后扫描二维码添加好友');
    }, 1000);
  }
};
</script>

<style scoped>
.site-footer {
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.95) 0%, 
    rgba(249, 250, 251, 0.95) 100%);
}

.dark .site-footer {
  background: linear-gradient(135deg, 
    rgba(17, 24, 39, 0.95) 0%, 
    rgba(31, 41, 55, 0.95) 100%);
}

/* 链接悬停效果 */
.site-footer a:hover {
  transform: translateY(-1px);
  transition: all 0.2s ease;
}

/* 模态框动画 */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>