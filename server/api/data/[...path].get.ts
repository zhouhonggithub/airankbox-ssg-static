// 动态API路由来服务static数据文件
export default defineEventHandler(async (event) => {
  try {
    const path = getRouterParam(event, 'path')
    if (!path) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Missing path parameter'
      })
    }
    
    const fs = await import('fs/promises')
    const pathModule = await import('path')
    
    // 构建文件路径
    const filePath = pathModule.join(process.cwd(), 'public/data', path)
    
    // 安全检查 - 确保请求的文件在data目录内
    const dataDir = pathModule.join(process.cwd(), 'public/data')
    const resolvedPath = pathModule.resolve(filePath)
    if (!resolvedPath.startsWith(dataDir)) {
      throw createError({
        statusCode: 403,
        statusMessage: 'Access denied'
      })
    }
    
    // 检查文件是否存在
    const fileExists = await fs.access(resolvedPath).then(() => true).catch(() => false)
    if (!fileExists) {
      throw createError({
        statusCode: 404,
        statusMessage: 'File not found'
      })
    }
    
    // 读取文件内容
    const content = await fs.readFile(resolvedPath, 'utf-8')
    
    // 设置适当的Content-Type
    setHeader(event, 'Content-Type', 'application/json')
    setHeader(event, 'Cache-Control', 'public, max-age=3600')
    
    // 直接返回JSON内容
    return JSON.parse(content)
    
  } catch (error) {
    console.error('API数据服务错误:', error)
    
    if (error.statusCode) {
      throw error
    }
    
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal server error',
      data: {
        message: error.message
      }
    })
  }
})