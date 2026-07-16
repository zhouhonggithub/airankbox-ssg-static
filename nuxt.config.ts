import { envConfig } from './config/environment'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: envConfig.isDevelopment },
  
  // SSG优化配置
  nitro: {
    // 强制使用static预设进行SSG构建
    preset: 'static',
    output: {
      dir: 'dist'
      // 移除自定义publicDir，让Nuxt自动处理
    },
    prerender: {
      // 基础路由配置
      routes: [
        '/',
        '/ranking', 
        '/news',
        '/search/tools',
        '/search/news',
        '/sitemap.xml'
      ],
      // 忽略错误页面，继续构建
      failOnError: false,
      // 忽略不存在的路由
      ignore: [
        '/submit',
        '/contact',
        '/submit-tool',
        '/advertising', 
        '/privacy',
        '/about'
      ]
    },
    // 确保public目录正确映射
    publicAssets: [
      {
        baseURL: '/data/',
        dir: 'public/data'
      }
    ]
  },
  
  // 构建钩子 - 生成静态数据和动态路由
  hooks: {
    'nitro:config': async (nitroConfig) => {
      try {
        const fs = await import('fs/promises')
        const path = await import('path')
        
        const dataDir = path.join(process.cwd(), 'public/data')
        
        // 确保基础路由存在
        if (!nitroConfig.prerender) nitroConfig.prerender = {}
        if (!nitroConfig.prerender.routes) nitroConfig.prerender.routes = []
        
        // 添加工具详情页路由
        try {
          const toolsDir = path.join(dataDir, 'tools')
          const toolFiles = await fs.readdir(toolsDir)
          const validToolFiles = toolFiles.filter(file => file.endsWith('.json'))
          
          for (const file of validToolFiles) {
            const toolId = file.replace('.json', '')
            if (toolId.trim()) { // 确保不是空字符串
              nitroConfig.prerender.routes.push(`/tools/${toolId}`)
            }
          }
          console.log(`✅ 注入了 ${validToolFiles.length} 个工具详情页路由`)
        } catch (error) {
          console.warn('⚠️ 工具目录不存在或无法访问:', error.message)
        }
        
        // 添加资讯详情页路由
        try {
          const newsDir = path.join(dataDir, 'news')
          const newsFiles = await fs.readdir(newsDir)
          const validNewsFiles = newsFiles.filter(file => file.endsWith('.json'))
          
          for (const file of validNewsFiles) {
            const newsId = file.replace('.json', '')
            if (newsId.trim()) { // 确保不是空字符串
              nitroConfig.prerender.routes.push(`/news/${newsId}`)
            }
          }
          console.log(`✅ 注入了 ${validNewsFiles.length} 个资讯详情页路由`)
        } catch (error) {
          console.warn('⚠️ 资讯目录不存在或无法访问:', error.message)
        }
        
        // 添加排行榜角色路由
        try {
          const rolesPath = path.join(dataDir, 'roles.json')
          const rolesData = JSON.parse(await fs.readFile(rolesPath, 'utf-8'))
          if (rolesData.success && Array.isArray(rolesData.data)) {
            rolesData.data.forEach(role => {
              nitroConfig.prerender.routes.push(`/ranking/${role.code}`)
            })
            console.log(`✅ 注入了 ${rolesData.data.length} 个排行榜角色路由`)
          }
        } catch (error) {
          console.warn('⚠️ 角色数据加载失败，使用静态路由:', error.message)
          // 静态备份路由
          const fallbackRankingRoutes = [
            '/ranking/developer',
            '/ranking/content_creator',
            '/ranking/designer',
            '/ranking/marketer',
            '/ranking/student',
            '/ranking/educator',
            '/ranking/researcher',
            '/ranking/data_analyst',
            '/ranking/customer_service',
            '/ranking/decision_maker',
            '/ranking/literature_heavy'
          ]
          nitroConfig.prerender.routes.push(...fallbackRankingRoutes)
        }
        
        // 去重
        nitroConfig.prerender.routes = [...new Set(nitroConfig.prerender.routes)]
        console.log(`🚀 总共注入了 ${nitroConfig.prerender.routes.length} 个预渲染路由`)
        
      } catch (error) {
        console.warn('⚠️ 动态路由注入失败:', error.message)
      }
    },
    'dev:prepare': async () => {
      console.log(`🚀 ${envConfig.name}环境准备静态数据...`)
      const { execSync } = await import('child_process')
      const fs = await import('fs/promises')
      
      // 确保public/data目录存在
      await fs.mkdir('public/data', { recursive: true }).catch(() => {})
      await fs.mkdir('public/data/tools', { recursive: true }).catch(() => {})
      await fs.mkdir('public/data/ranking', { recursive: true }).catch(() => {})
      
      // 根据环境选择数据源
      if (envConfig.staticData.source === 'generate') {
        try {
          execSync('node scripts/build-data-from-db.mjs', { stdio: 'inherit' })
        } catch (error) {
          console.warn('⚠️ 数据生成脚本执行失败，使用现有数据')
        }
      } else if (envConfig.staticData.source === 'shared') {
        // 服务器环境从共享目录复制数据
        try {
          execSync(`cp -r ${envConfig.staticData.path}/* public/data/`, { stdio: 'inherit' })
          console.log('✅ 从共享目录复制数据完成')
        } catch (error) {
          console.warn('⚠️ 从共享目录复制数据失败，使用现有数据')
        }
      }
      
      console.log(`✅ ${envConfig.name}环境静态数据准备完成`)
    },
    'build:before': async () => {
      console.log(`🏗️ ${envConfig.name}环境构建前准备静态数据...`)
      const { execSync } = await import('child_process')
      const fs = await import('fs/promises')
      
      // Cloudflare 构建时跳过数据生成（数据已在 Git 中）
      if (process.env.SKIP_DATA_BUILD === 'true') {
        console.log('⏭️ 跳过数据生成（SKIP_DATA_BUILD=true）')
        return
      }
      
      // 确保public/data目录存在
      await fs.mkdir('public/data', { recursive: true }).catch(() => {})
      await fs.mkdir('public/data/tools', { recursive: true }).catch(() => {})
      await fs.mkdir('public/data/ranking', { recursive: true }).catch(() => {})
      
      // 根据环境选择数据处理方式
      if (envConfig.isServer && envConfig.staticData.source === 'shared') {
        // 服务器环境：从共享数据库生成最新数据
        console.log('🔄 服务器环境：从共享数据库生成数据...')
        execSync(`DATABASE_PATH=${envConfig.database.path} node scripts/build-data-from-db.mjs`, { stdio: 'inherit' })
      } else if (envConfig.staticData.source === 'generate') {
        // 本地环境：从本地数据库生成
        console.log('🔄 本地环境：从本地数据库生成数据...')
        execSync(`DATABASE_PATH=${envConfig.database.path} node scripts/build-data-from-db.mjs`, { stdio: 'inherit' })
      }
      
      // 生成静态路由
      try {
        execSync('node scripts/generate-routes.mjs', { stdio: 'inherit' })
        console.log('✅ 静态路由生成完成')
      } catch (error) {
        console.warn('⚠️ 静态路由生成失败:', error)
      }
      
      // 生成sitemap
      try {
        execSync('node scripts/generate-sitemap.mjs', { stdio: 'inherit' })
      } catch (error) {
        console.warn('⚠️ sitemap生成失败，将使用静态sitemap')
      }
      
      console.log(`✅ ${envConfig.name}环境静态数据准备完成`)
    }
  },
  
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/icon'
  ],
  
  // Icon模块配置
  icon: {
    serverBundle: {
      collections: ['heroicons', 'heroicons-outline', 'heroicons-solid']
    },
    clientBundle: {
      scan: true,
      sizeLimitKb: 512,
    },
    provider: 'server',
    fallbackToApi: false
  },
  
  // CSS配置
  css: ['~/assets/css/main.css'],
  
  // App配置
  app: {
    head: {
      title: 'AI RankBox - 中国领先的AI工具排行榜平台',
      htmlAttrs: {
        lang: 'zh-CN'
      },
      script: [
        {
          innerHTML: `
            // 防止FOUC - 在DOM加载完成后立即添加标记
            (function() {
              function markAsLoaded() {
                const nuxtEl = document.getElementById('__nuxt');
                if (nuxtEl) {
                  nuxtEl.classList.add('nuxt-loading-finished');
                  nuxtEl.style.opacity = '1';
                }
              }
              
              // 如果DOM已经加载完成
              if (document.readyState !== 'loading') {
                markAsLoaded();
              } else {
                // 否则等待DOM加载完成
                document.addEventListener('DOMContentLoaded', markAsLoaded);
              }
              
              // 作为后备，在window load事件后也执行
              window.addEventListener('load', markAsLoaded);
            })();
          `,
          type: 'text/javascript'
        }
      ],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: '汇聚5000+优质人工智能工具，涵盖AI写作、AI绘图、AI编程等全领域，提供专业评测和详细使用指南'
        },
        { name: 'keywords', content: 'AI工具,人工智能,AI排行榜,ChatGPT,Claude,Midjourney,AI应用,AI软件,AI工具推荐,AI工具大全,人工智能工具,机器学习工具' },
        { name: 'author', content: 'AI RankBox' },
        { name: 'theme-color', content: '#3b82f6' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'msapplication-TileColor', content: '#3b82f6' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
        { name: 'apple-mobile-web-app-title', content: 'AI RankBox' },
        // Open Graph基础标签
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'AI RankBox' },
        { property: 'og:locale', content: 'zh_CN' },
        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:site', content: '@airankbox' },
        // SEO优化标签
        { name: 'robots', content: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1' },
        { name: 'googlebot', content: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1' },
        { name: 'bingbot', content: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1' },
        // 缓存控制
        { 'http-equiv': 'X-UA-Compatible', content: 'IE=edge' },
        // 安全标签
        { 'http-equiv': 'Content-Security-Policy', content: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:;" }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/favicon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' },
        { rel: 'alternate', type: 'application/rss+xml', title: 'AI RankBox RSS', href: '/rss.xml' }
      ]
    }
  },
  
  // 运行时配置
  runtimeConfig: {
    // 私有环境变量
    apiSecret: '',
    public: {
      // 公共环境变量
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:4000/api',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://airankbox.com'
    }
  },
  
  // SSG配置
  ssr: true,
  
  // 强制SSG模式
  target: 'static',
  
  // 预渲染配置
  experimental: {
    payloadExtraction: false
  },
  
  // SSG 优化配置
  generate: {
    // 并发生成页面数
    concurrency: 500,
    // 生成间隔（毫秒）
    interval: 100,
    // 子目录
    subFolders: true
  },
  
  // 构建配置
  build: {
    transpile: ['@heroicons/vue'],
    // 分析bundle
    analyze: process.env.ANALYZE === 'true'
  },

  // Vite配置
  vite: {
    build: {
      rollupOptions: {
        external: [],
        output: {
          // 优化代码分割
          manualChunks: {
            'vendor': ['vue', 'vue-router'],
            'ui': ['@heroicons/vue']
          }
        }
      },
      // 启用压缩
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: process.env.NODE_ENV === 'production',
          drop_debugger: process.env.NODE_ENV === 'production'
        }
      },
      // 源码映射
      sourcemap: process.env.NODE_ENV !== 'production'
    },
    css: {
      // 确保CSS被正确内联和处理
      preprocessorOptions: {
        css: {
          charset: false
        }
      }
    },
    // 优化依赖预构建
    optimizeDeps: {
      include: ['vue', 'vue-router', '@heroicons/vue']
    }
  },
  
  // TypeScript配置
  typescript: {
    strict: false,
    typeCheck: false
  },

  // 路由配置
  router: {
    options: {
      strict: false
    }
  }
})