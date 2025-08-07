<template>
  <div class="advertising-page">
    <!-- 页面头部 -->
    <div class="bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-800 dark:to-gray-900 py-16">
      <div class="container mx-auto px-4 text-center">
        <div class="max-w-4xl mx-auto">
          <div class="mb-8">
            <svg class="w-16 h-16 mx-auto mb-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>
            </svg>
            <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              广告合作
            </h1>
            <p class="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              与{{ brandConfig.name }}合作，触达精准的AI用户群体
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="container mx-auto px-4 py-16">
      <!-- 平台优势 -->
      <div class="max-w-6xl mx-auto mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">平台优势</h2>
          <div class="w-20 h-1 bg-purple-600 mx-auto"></div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div class="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">精准用户</h3>
            <p class="text-gray-600 dark:text-gray-300">专注AI领域的高质量用户群体，转化率更高</p>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">流量增长</h3>
            <p class="text-gray-600 dark:text-gray-300">月访问量持续增长，覆盖更多潜在客户</p>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div class="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">品牌权威</h3>
            <p class="text-gray-600 dark:text-gray-300">行业领先地位，提升品牌影响力和可信度</p>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div class="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">个性定制</h3>
            <p class="text-gray-600 dark:text-gray-300">根据需求定制广告方案，效果最大化</p>
          </div>
        </div>
      </div>

      <!-- 广告位置 -->
      <div class="max-w-6xl mx-auto mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">广告位置</h2>
          <div class="w-20 h-1 bg-purple-600 mx-auto"></div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <div class="p-6">
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mr-4">
                  <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white">首页横幅广告</h3>
                  <p class="text-gray-600 dark:text-gray-300 text-sm">页面顶部显著位置</p>
                </div>
              </div>
              <ul class="text-gray-600 dark:text-gray-300 space-y-2 text-sm">
                <li>• 曝光量最高的广告位</li>
                <li>• 支持图片、视频等多种格式</li>
                <li>• 适合品牌宣传和产品推广</li>
                <li>• 响应式设计，多设备适配</li>
              </ul>
            </div>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <div class="p-6">
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mr-4">
                  <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white">侧边栏广告</h3>
                  <p class="text-gray-600 dark:text-gray-300 text-sm">页面右侧固定位置</p>
                </div>
              </div>
              <ul class="text-gray-600 dark:text-gray-300 space-y-2 text-sm">
                <li>• 持续展示，停留时间长</li>
                <li>• 适合产品详情展示</li>
                <li>• 多个页面同时展示</li>
                <li>• 支持动态内容更新</li>
              </ul>
            </div>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <div class="p-6">
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mr-4">
                  <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white">内容原生广告</h3>
                  <p class="text-gray-600 dark:text-gray-300 text-sm">融入内容的软性广告</p>
                </div>
              </div>
              <ul class="text-gray-600 dark:text-gray-300 space-y-2 text-sm">
                <li>• 与内容高度融合，用户接受度高</li>
                <li>• 支持软文、评测等形式</li>
                <li>• 提升品牌认知和信任度</li>
                <li>• 长期展示效果</li>
              </ul>
            </div>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <div class="p-6">
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mr-4">
                  <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-white">搜索结果广告</h3>
                  <p class="text-gray-600 dark:text-gray-300 text-sm">搜索页面精准投放</p>
                </div>
              </div>
              <ul class="text-gray-600 dark:text-gray-300 space-y-2 text-sm">
                <li>• 基于关键词精准投放</li>
                <li>• 高意向用户，转化率高</li>
                <li>• 支持竞价排名机制</li>
                <li>• 实时数据反馈</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- 合作方式 -->
      <div class="max-w-4xl mx-auto mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">合作方式</h2>
          <div class="w-20 h-1 bg-purple-600 mx-auto"></div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">按展示付费</h3>
            <p class="text-gray-600 dark:text-gray-300">CPM模式，按千次展示收费，适合品牌曝光</p>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div class="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">按点击付费</h3>
            <p class="text-gray-600 dark:text-gray-300">CPC模式，按点击次数收费，注重效果转化</p>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center">
            <div class="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">包年包月</h3>
            <p class="text-gray-600 dark:text-gray-300">固定费用长期合作，稳定展示效果保障</p>
          </div>
        </div>
      </div>

      <!-- 平台优势 -->
      <div class="max-w-6xl mx-auto mb-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">为什么选择我们</h2>
          <div class="w-20 h-1 bg-purple-600 mx-auto"></div>
        </div>
        
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div class="grid md:grid-cols-2 gap-6">
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">精准用户群体</h3>
                <p class="text-gray-600 dark:text-gray-300">每月100万+AI爱好者和专业人士访问，用户质量高、需求明确</p>
              </div>
            </div>
            
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="h-6 w-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">高流量增长</h3>
                <p class="text-gray-600 dark:text-gray-300">平台流量持续稳定增长，为您的品牌提供更多曝光机会</p>
              </div>
            </div>
            
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="h-6 w-6 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">多样化广告位</h3>
                <p class="text-gray-600 dark:text-gray-300">提供多种广告位置和形式，满足不同推广需求和预算</p>
              </div>
            </div>
            
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="h-6 w-6 text-orange-600 dark:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                </svg>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">专业数据报告</h3>
                <p class="text-gray-600 dark:text-gray-300">提供详细的投放数据分析和效果报告，帮助优化投放策略</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 数据表现 -->
      <div class="max-w-4xl mx-auto mb-16">
        <div class="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white">
          <div class="text-center mb-8">
            <h2 class="text-2xl font-bold mb-2">平台数据表现</h2>
            <p class="text-purple-100">真实的流量数据，为您的投放决策提供参考</p>
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">100万+</div>
              <div class="text-purple-100 text-sm">月访问量</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">50万+</div>
              <div class="text-purple-100 text-sm">月独立访客</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">3.5</div>
              <div class="text-purple-100 text-sm">平均停留时间(分钟)</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">65%</div>
              <div class="text-purple-100 text-sm">回访用户比例</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 联系方式 -->
      <div class="max-w-4xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">开始合作</h2>
          <div class="w-20 h-1 bg-purple-600 mx-auto"></div>
        </div>
        
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">联系我们</h3>
              <div class="space-y-4">
                <div class="flex items-center">
                  <svg class="w-5 h-5 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <span class="text-gray-700 dark:text-gray-300">{{ brandConfig.contact.email }}</span>
                </div>
                
                <div class="flex items-center">
                  <svg class="w-5 h-5 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                  </svg>
                  <span class="text-gray-700 dark:text-gray-300">微信: {{ brandConfig.contact.wechat }}</span>
                </div>
                
                <div class="flex items-center">
                  <svg class="w-5 h-5 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <span class="text-gray-700 dark:text-gray-300">{{ brandConfig.contact.phone }}</span>
                </div>
              </div>
              
              <div class="mt-6">
                <a 
                  :href="getMailtoLink('广告合作咨询', generateAdEmailTemplate())"
                  class="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  立即咨询合作
                </a>
              </div>
            </div>
            
            <div>
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-6">合作流程</h3>
              <div class="space-y-4">
                <div class="flex items-start">
                  <div class="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3 mt-1">
                    1
                  </div>
                  <div>
                    <h4 class="font-medium text-gray-900 dark:text-white mb-1">需求沟通</h4>
                    <p class="text-gray-600 dark:text-gray-300 text-sm">详细了解您的推广需求和目标</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3 mt-1">
                    2
                  </div>
                  <div>
                    <h4 class="font-medium text-gray-900 dark:text-white mb-1">方案制定</h4>
                    <p class="text-gray-600 dark:text-gray-300 text-sm">根据需求定制个性化广告方案</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3 mt-1">
                    3
                  </div>
                  <div>
                    <h4 class="font-medium text-gray-900 dark:text-white mb-1">合同签署</h4>
                    <p class="text-gray-600 dark:text-gray-300 text-sm">确认方案细节并签署合作协议</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3 mt-1">
                    4
                  </div>
                  <div>
                    <h4 class="font-medium text-gray-900 dark:text-white mb-1">投放上线</h4>
                    <p class="text-gray-600 dark:text-gray-300 text-sm">广告素材上线并开始正式投放</p>
                  </div>
                </div>
                
                <div class="flex items-start">
                  <div class="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3 mt-1">
                    5
                  </div>
                  <div>
                    <h4 class="font-medium text-gray-900 dark:text-white mb-1">效果监控</h4>
                    <p class="text-gray-600 dark:text-gray-300 text-sm">实时监控投放效果并优化调整</p>
                  </div>
                </div>
              </div>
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
  title: '广告合作',
  description: '与AI RankBox合作，触达精准的AI用户群体，提升品牌影响力和转化效果。'
})

// 生成广告合作邮件模板
const generateAdEmailTemplate = () => {
  return `您好！

我们对在 ${brandConfig.name} 投放广告很感兴趣，希望了解更多合作信息。

【基本信息】
公司名称：
联系人：
联系电话：
主营业务：

【推广需求】
推广产品/服务：
目标用户群体：
预期推广效果：
预算范围：

【合作方式】
□ 首页横幅广告
□ 侧边栏广告  
□ 内容原生广告
□ 搜索结果广告
□ 其他（请说明）

【补充说明】


期待与您的合作！

--
此邮件通过 ${brandConfig.name} 官网发送
网站：${brandConfig.url}`
}

// SEO设置
import { useSEO } from '~/utils/seoHelper'
useSEO({
  title: '广告合作',
  description: '与AI RankBox合作投放广告，触达精准的AI用户群体，多种广告位置和合作方式可选，专业的投放效果保障。',
  keywords: ['广告合作', '广告投放', 'AI用户', '品牌推广', '效果营销']
})
</script>

<style scoped>
.advertising-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
</style>