import { readFile } from 'fs/promises'
import { join } from 'path'

export default defineEventHandler(async (event) => {
  try {
    const homepageFilePath = join(process.cwd(), 'public/data/homepage.json')
    const homepageContent = await readFile(homepageFilePath, 'utf-8')
    const homepageData = JSON.parse(homepageContent)
    
    return homepageData
  } catch (error) {
    console.error('读取homepage.json失败:', error)
    throw createError({
      statusCode: 500,
      statusMessage: '数据获取失败'
    })
  }
})