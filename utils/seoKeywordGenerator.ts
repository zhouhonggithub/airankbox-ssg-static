import type { Tool, News, Category } from '~/types'

/**
 * SEO关键词生成器
 * 为工具详情页和资讯详情页生成个性化的SEO关键词
 */

// 价格类型关键词映射
const priceKeywords = {
  free: ['免费', '免费工具', '免费AI工具', '零成本', '无需付费'],
  paid: ['付费', '收费工具', '付费AI工具', '订阅制', '商业工具'],
  freemium: ['免费增值', '基础免费', '高级付费', '部分免费', '免费试用']
}

// 角色相关关键词
const roleKeywords = {
  developer: ['开发者', '程序员', '编程', '代码开发', '软件开发', '前端开发', '后端开发', '全栈开发'],
  designer: ['设计师', 'UI设计', 'UX设计', '平面设计', '视觉设计', '产品设计', '用户体验'],
  marketer: ['营销人员', '市场营销', '数字营销', '内容营销', '社交媒体营销', '广告投放', '品牌推广'],
  student: ['学生', '学习', '教育', '在线学习', '课程辅助', '学术研究', '知识获取'],
  educator: ['教育者', '老师', '培训师', '课程制作', '教学辅助', '在线教育', '知识传授'],
  researcher: ['研究人员', '学术研究', '数据分析', '研究辅助', '论文写作', '文献调研'],
  content_creator: ['内容创作者', '自媒体', '视频制作', '文案写作', '创意设计', '短视频', '直播'],
  decision_maker: ['决策者', '管理者', '企业主', '商业决策', '战略规划', '数据驱动', '商业分析'],
  data_analyst: ['数据分析师', '数据科学', '商业智能', '数据可视化', '统计分析', '机器学习'],
  customer_service: ['客服人员', '客户服务', '在线客服', '用户支持', '客户关系', '服务质量'],
  literature_heavy: ['文案工作者', '写作', '编辑', '内容编辑', '文字工作', '创意写作', '文档处理']
}

// 分类相关关键词
const categoryKeywords = {
  ai_chat: ['AI聊天', '智能对话', '聊天机器人', '语言模型', '对话AI', 'ChatGPT替代'],
  ai_writing: ['AI写作', '文案生成', '内容创作', '写作助手', '文本生成', '自动写作'],
  ai_image: ['AI绘画', '图像生成', '人工智能绘图', 'AI艺术', '图片创作', '视觉AI'],
  ai_video: ['AI视频', '视频生成', '视频制作', '智能剪辑', 'AI特效', '视频AI'],
  ai_coding: ['AI编程', '代码生成', '编程助手', 'AI开发', '智能编码', '代码AI'],
  productivity: ['效率工具', '生产力', '办公软件', '工作效率', '自动化', '智能办公'],
  business: ['商业工具', '企业服务', '商务应用', '业务管理', '企业级', '商业智能'],
  education: ['教育工具', '在线学习', '教育科技', '学习平台', 'AI教育', '智能学习'],
  entertainment: ['娱乐工具', 'AI娱乐', '趣味应用', '创意娱乐', '休闲工具'],
  health: ['健康工具', '医疗AI', '健康管理', '智能医疗', '健康科技'],
  finance: ['金融工具', 'AI金融', '理财助手', '金融科技', '投资分析'],
  travel: ['旅游工具', '出行助手', '旅行规划', '智能出行', '旅游科技']
}

// 功能相关关键词
const featureKeywords = {
  text_generation: ['文本生成', '内容创作', '自动写作', '文案助手'],
  image_generation: ['图像生成', 'AI绘画', '图片制作', '视觉创作'],
  video_editing: ['视频编辑', '视频制作', '剪辑工具', '视频处理'],
  code_assistance: ['代码辅助', '编程助手', '代码生成', '开发工具'],
  data_analysis: ['数据分析', '商业智能', '数据可视化', '统计分析'],
  automation: ['自动化', '流程优化', '智能办公', '效率提升'],
  translation: ['翻译工具', '多语言', '语言转换', '国际化'],
  voice_synthesis: ['语音合成', '配音', '语音生成', 'TTS'],
  chatbot: ['聊天机器人', '客服机器人', '智能客服', '对话系统'],
  search: ['搜索工具', '智能搜索', '信息检索', '知识发现']
}

/**
 * 生成工具详情页SEO关键词
 */
export function generateToolSEOKeywords(tool: Tool, categories: Category[]): string[] {
  const keywords: string[] = []
  
  // 基础关键词
  keywords.push(tool.name)
  keywords.push(`${tool.name} AI工具`)
  keywords.push(`${tool.name} 使用教程`)
  keywords.push(`${tool.name} 评测`)
  
  // 分类关键词
  if (tool.category) {
    const categoryKey = tool.category.toLowerCase().replace(/\s+/g, '_')
    const catKeywords = categoryKeywords[categoryKey] || []
    keywords.push(...catKeywords)
    keywords.push(`${tool.category}工具`)
  }
  
  // 子分类关键词
  if (tool.subcategory) {
    keywords.push(tool.subcategory)
    keywords.push(`${tool.subcategory}应用`)
  }
  
  // 角色相关关键词
  if (tool.rolelist) {
    try {
      const roles = JSON.parse(tool.rolelist) as string[]
      roles.forEach(role => {
        const roleKey = role.toLowerCase().replace(/\s+/g, '_')
        const roleKws = roleKeywords[roleKey] || []
        keywords.push(...roleKws.slice(0, 3)) // 取前3个最相关的
        keywords.push(`${role}工具`)
        keywords.push(`适合${role}的AI工具`)
      })
    } catch (e) {
      // 如果不是JSON格式，按逗号分割
      const roles = tool.rolelist.split(',').map(r => r.trim())
      roles.forEach(role => {
        keywords.push(`${role}工具`)
      })
    }
  }
  
  // 价格相关关键词
  if (tool.price !== undefined && tool.price !== null) {
    if (tool.price === 0) {
      keywords.push(...priceKeywords.free)
    } else {
      keywords.push(...priceKeywords.paid)
    }
  }
  
  // 标签关键词
  if (tool.tags) {
    try {
      const tags = JSON.parse(tool.tags) as string[]
      keywords.push(...tags)
    } catch (e) {
      // 如果不是JSON格式，按逗号分割
      const tags = tool.tags.split(',').map(t => t.trim())
      keywords.push(...tags)
    }
  }
  
  // 功能推断关键词（基于描述）
  if (tool.description) {
    const desc = tool.description.toLowerCase()
    Object.entries(featureKeywords).forEach(([key, kws]) => {
      if (desc.includes(key.replace('_', ' ')) || 
          desc.includes(key.replace('_', '')) ||
          kws.some(kw => desc.includes(kw.toLowerCase()))) {
        keywords.push(...kws.slice(0, 2))
      }
    })
  }
  
  // 应用场景关键词
  keywords.push(
    `${tool.name}怎么用`,
    `${tool.name}功能介绍`,
    `${tool.name}使用方法`,
    'AI工具推荐',
    '人工智能工具',
    '智能工具',
    '效率工具'
  )
  
  // 趋势关键词
  if (tool.is_trending) {
    keywords.push('热门AI工具', '流行工具', '爆款工具', '网红工具')
  }
  
  // 去重并过滤空值
  return [...new Set(keywords)].filter(kw => kw && kw.trim().length > 0)
}

/**
 * 生成资讯详情页SEO关键词
 */
export function generateNewsSEOKeywords(news: News): string[] {
  const keywords: string[] = []
  
  // 基础关键词
  keywords.push(news.title)
  
  // 标签关键词
  if (news.tags) {
    try {
      const tags = JSON.parse(news.tags) as string[]
      keywords.push(...tags)
    } catch (e) {
      const tags = news.tags.split(',').map(t => t.trim())
      keywords.push(...tags)
    }
  }
  
  // 来源关键词
  if (news.source_name) {
    keywords.push(news.source_name)
    keywords.push(`${news.source_name}资讯`)
  }
  
  // 作者关键词
  if (news.author) {
    keywords.push(news.author)
  }
  
  // 内容类型关键词
  keywords.push('AI资讯', 'AI新闻', '人工智能新闻', '科技资讯', '技术动态')
  
  // 基于标题和描述提取关键词
  const titleAndDesc = `${news.title} ${news.description || ''}`.toLowerCase()
  
  // AI相关关键词
  const aiKeywords = [
    'chatgpt', 'gpt', 'openai', 'claude', 'gemini', 'llm', '大模型',
    '机器学习', '深度学习', '神经网络', '算法', '数据科学'
  ]
  
  aiKeywords.forEach(kw => {
    if (titleAndDesc.includes(kw.toLowerCase())) {
      keywords.push(kw.toUpperCase() === kw ? kw : kw)
      keywords.push(`${kw}新闻`)
    }
  })
  
  // 行业关键词
  const industryKeywords = [
    '科技', '互联网', '软件', '硬件', '创业', '投资', '融资',
    '产品', '技术', '创新', '发布', '更新', '升级'
  ]
  
  industryKeywords.forEach(kw => {
    if (titleAndDesc.includes(kw)) {
      keywords.push(kw)
      keywords.push(`${kw}动态`)
    }
  })
  
  // 时间相关关键词
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1
  keywords.push(
    `${year}年AI资讯`,
    `${year}年${month}月AI新闻`,
    '最新AI资讯',
    '今日AI新闻'
  )
  
  // 特色关键词
  if (news.is_featured) {
    keywords.push('精选资讯', '热门新闻', '重要资讯', '头条新闻')
  }
  
  // 去重并过滤空值
  return [...new Set(keywords)].filter(kw => kw && kw.trim().length > 0)
}

/**
 * 生成页面Meta描述
 */
export function generateMetaDescription(tool: Tool): string {
  const roles = tool.rolelist ? 
    (() => {
      try {
        return JSON.parse(tool.rolelist).slice(0, 2).join('、')
      } catch {
        return tool.rolelist.split(',').slice(0, 2).join('、')
      }
    })() : ''
  
  const price = tool.price === 0 ? '免费' : 
                tool.price ? `$${tool.price}` : ''
  
  const category = tool.category || 'AI工具'
  
  return `${tool.name}是一款${price ? price : ''}${category}，${tool.description?.slice(0, 80) || ''}。${roles ? `适合${roles}使用，` : ''}立即体验这款优秀的AI工具！`
}

/**
 * 生成资讯Meta描述
 */
export function generateNewsMetaDescription(news: News): string {
  const source = news.source_name ? `来源：${news.source_name}` : ''
  const desc = news.description || ''
  const date = news.pub_date ? new Date(news.pub_date).toLocaleDateString('zh-CN') : ''
  
  return `${desc.slice(0, 120)}${source ? ` ${source}` : ''}${date ? ` 发布时间：${date}` : ''}。获取最新AI资讯，了解人工智能行业动态。`
}