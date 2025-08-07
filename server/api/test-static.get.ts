// 测试静态文件访问的API路由
export default defineEventHandler(async (event) => {
  try {
    // 尝试读取静态文件
    const fs = await import('fs/promises')
    const path = await import('path')
    
    const filePath = path.join(process.cwd(), 'public/data/homepage.json')
    const fileExists = await fs.access(filePath).then(() => true).catch(() => false)
    
    if (fileExists) {
      const content = await fs.readFile(filePath, 'utf-8')
      const data = JSON.parse(content)
      
      return {
        success: true,
        message: '静态文件读取成功',
        fileExists,
        dataSize: content.length,
        toolsCount: data.data?.tools?.length || 0,
        categoriesCount: data.data?.categories?.length || 0,
        newsCount: data.data?.news?.length || 0
      }
    } else {
      return {
        success: false,
        message: '静态文件不存在',
        fileExists,
        filePath
      }
    }
  } catch (error) {
    return {
      success: false,
      message: '读取静态文件失败',
      error: error.message,
      stack: error.stack
    }
  }
})