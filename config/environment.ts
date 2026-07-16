/**
 * 环境配置管理器 - 简化版
 * 客户端只需要读取静态文件，服务端负责环境检测
 */

export interface EnvironmentConfig {
  name: string
  isDevelopment: boolean
  isProduction: boolean
  isServer: boolean
  staticData: {
    source: 'static' | 'api' | 'generate'
    basePath: string
  }
  database: {
    path: string
  }
  uploads: {
    baseUrl: string
  }
  api: {
    baseUrl: string
  }
}

// 简化的环境配置
function createEnvironmentConfig(): EnvironmentConfig {
  // 客户端统一使用静态文件模式
  if (typeof window !== 'undefined') {
    return {
      name: 'client',
      isDevelopment: false,
      isProduction: true,
      isServer: false,
      staticData: {
        source: 'static',
        basePath: '/api/data'
      },
      database: {
        path: '/Users/zhouhong/A.工作空间/9.项目站点/AIRankBox/server/ai_tools.db'
      },
      uploads: {
        baseUrl: '/uploads'
      },
      api: {
        baseUrl: '/api'
      }
    }
  }
  
  // 服务端根据环境变量判断
  const isDev = process.env.NODE_ENV === 'development'
  const isServerEnv = process.env.SERVER_ENV === 'production' || 
                      process.env.PWD?.includes('/var/www')
  
  if (isServerEnv) {
    // 服务器环境
    return {
      name: 'server',
      isDevelopment: false,
      isProduction: true,
      isServer: true,
      staticData: {
        source: 'shared',
        basePath: '/var/www/shared/data'
      },
      database: {
        path: '/var/www/airankbox/server/ai_tools.db'
      },
      uploads: {
        baseUrl: 'https://airankbox.com/uploads'
      },
      api: {
        baseUrl: 'https://airankbox.com/api'
      }
    }
  } else {
    // 本地开发环境
    const isGenerate = process.env.NODE_ENV === 'production' && process.argv.includes('generate')
    
    return {
      name: 'local',
      isDevelopment: !isGenerate,
      isProduction: isGenerate,
      isServer: false,
      staticData: {
        source: isGenerate ? 'generate' : 'static',
        basePath: '/api/data'
      },
      database: {
        path: '/Users/zhouhong/A.工作空间/9.项目站点/AIRankBox/server/ai_tools.db'
      },
      uploads: {
        baseUrl: 'http://localhost:3000/uploads'
      },
      api: {
        baseUrl: 'http://localhost:3000/api'
      }
    }
  }
}

// 导出配置
export const envConfig = createEnvironmentConfig()

// 开发环境信息打印（仅服务端）
if (typeof window === 'undefined' && envConfig.isDevelopment) {
  console.log('\n🌍 环境配置信息:')
  console.log(`📍 环境: ${envConfig.name}`)
  console.log(`🔧 开发模式: ${envConfig.isDevelopment}`)
  console.log(`📁 静态数据源: ${envConfig.staticData.source}`)
  console.log(`🖼️ 上传URL: ${envConfig.uploads.baseUrl}`)
  console.log('─'.repeat(50))
}