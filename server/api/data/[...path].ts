// 静态数据 API 路由
import { readFile } from 'fs/promises'
import { join } from 'path'

export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path') || ''
  
  try {
    // 构建文件路径
    const filePath = join(process.cwd(), 'public/data', path)
    
    // 读取文件内容
    const content = await readFile(filePath, 'utf-8')
    const data = JSON.parse(content)
    
    // 设置正确的响应头
    setHeader(event, 'Content-Type', 'application/json')
    setHeader(event, 'Cache-Control', 'public, max-age=3600')
    
    return data
  } catch (error) {
    console.error(`Failed to read data file: ${path}`, error)
    throw createError({
      statusCode: 404,
      statusMessage: `Data file not found: /data/${path}`
    })
  }
})