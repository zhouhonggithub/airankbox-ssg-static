// 客户端插件：防止FOUC（Flash of Unstyled Content）
export default defineNuxtPlugin(() => {
  // 确保在客户端完全hydrated后显示内容
  const nuxtApp = useNuxtApp()
  
  // 监听Nuxt hydration完成事件
  nuxtApp.hook('app:mounted', () => {
    const nuxtEl = document.getElementById('__nuxt')
    if (nuxtEl) {
      // 添加hydrated标记
      nuxtEl.setAttribute('data-nuxt-hydrated', 'true')
      nuxtEl.classList.add('nuxt-loading-finished')
      
      // 确保内容可见
      nuxtEl.style.opacity = '1'
      
      // 触发页面内容的淡入动画
      const pageContent = document.querySelector('.page-content')
      if (pageContent) {
        pageContent.classList.add('loaded')
      }
    }
  })
  
  // 处理路由变化时的平滑过渡
  nuxtApp.hook('page:start', () => {
    // 可以在这里添加页面切换的加载状态
  })
  
  nuxtApp.hook('page:finish', () => {
    // 页面加载完成后的处理
    const pageContent = document.querySelector('.page-content')
    if (pageContent) {
      pageContent.classList.add('loaded')
    }
  })
})