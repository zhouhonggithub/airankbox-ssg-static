#!/usr/bin/env node

/**
 * SEO增强器 - 为工具和资讯生成个性化SEO关键词
 * 在数据生成过程中调用，为每个工具和资讯添加SEO优化字段
 */

// 数据库映射缓存
let roleMap = null
let categoryMap = null

/**
 * 初始化数据库映射数据
 */
export function initializeMappings(roles, categories) {
  roleMap = new Map()
  roles.forEach(role => {
    roleMap.set(role.code, role.name)
  })
  
  categoryMap = new Map()
  categories.forEach(cat => {
    categoryMap.set(cat.code, cat.name)
  })
}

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

// 分类相关关键词（基于数据库分类代码）
const categoryKeywords = {
  'ai_chat': ['AI聊天', '智能对话', '聊天机器人', '语言模型', '对话AI', 'ChatGPT替代'],
  'ai_writing': ['AI写作', '文案生成', '内容创作', '写作助手', '文本生成', '自动写作'],
  'ai_image': ['AI绘画', '图像生成', '人工智能绘图', 'AI艺术', '图片创作', '视觉AI'],
  'ai_video': ['AI视频', '视频生成', '视频制作', '智能剪辑', 'AI特效', '视频AI'],
  'ai_coding': ['AI编程', '代码生成', '编程助手', 'AI开发', '智能编码', '代码AI'],
  'ai_office': ['效率工具', '生产力', '办公软件', '工作效率', '自动化', '智能办公'],
  'ai_design': ['设计工具', 'UI设计', 'UX设计', '平面设计', '视觉设计', '产品设计'],
  'ai_learning': ['教育工具', '在线学习', '教育科技', '学习平台', 'AI教育', '智能学习'],
  'ai_music': ['音频工具', 'AI音乐', '音频处理', '语音合成', '音乐生成', '配音工具'],
  'ai_model': ['AI模型', '大语言模型', '机器学习', '深度学习', '神经网络', 'LLM']
}

// 英文分类到中文的映射（处理历史数据中的英文分类）
const englishCategoryMapping = {
  'productivity': 'AI办公工具',
  'design': 'AI设计工具', 
  'writing': 'AI写作工具',
  'image': 'AI图像工具',
  'video': 'AI视频工具',
  'chat': 'AI聊天对话',
  'coding': 'AI开发编程',
  'music': 'AI音频音乐',
  'learning': 'AI学习教育',
  'model': 'AI大模型'
}

// 功能相关关键词
const featureKeywords = {
  '文本生成': ['文本生成', '内容创作', '自动写作', '文案助手'],
  '图像生成': ['图像生成', 'AI绘画', '图片制作', '视觉创作'],
  '视频编辑': ['视频编辑', '视频制作', '剪辑工具', '视频处理'],
  '代码辅助': ['代码辅助', '编程助手', '代码生成', '开发工具'],
  '数据分析': ['数据分析', '商业智能', '数据可视化', '统计分析'],
  '自动化': ['自动化', '流程优化', '智能办公', '效率提升'],
  '翻译': ['翻译工具', '多语言', '语言转换', '国际化'],
  '语音合成': ['语音合成', '配音', '语音生成', 'TTS'],
  '聊天机器人': ['聊天机器人', '客服机器人', '智能客服', '对话系统'],
  '搜索': ['搜索工具', '智能搜索', '信息检索', '知识发现']
}

/**
 * 从htmlcontent中提取基于实际内容的SEO关键词
 */
function extractHTMLContentKeywords(htmlcontent, toolName) {
  const keywords = []
  
  if (!htmlcontent || typeof htmlcontent !== 'string') {
    return keywords
  }
  
  try {
    const content = JSON.parse(htmlcontent)
    
    // 1. 基于functions生成功能相关关键词
    if (content.functions && Array.isArray(content.functions)) {
      content.functions.forEach(func => {
        if (func.name) {
          // 功能名称关键词
          keywords.push(func.name)
          keywords.push(`${toolName}${func.name}`)
          keywords.push(`${func.name}功能`)
          
          // 基于功能描述生成使用场景关键词
          if (func.description) {
            // 提取功能描述中的核心动词
            const actionWords = extractActionWords(func.description)
            actionWords.forEach(action => {
              keywords.push(`${toolName}${action}`)
              keywords.push(`如何用${toolName}${action}`)
            })
          }
        }
      })
    }
    
    // 2. 基于usage生成使用教程关键词
    if (content.usage && Array.isArray(content.usage)) {
      content.usage.forEach(usage => {
        if (usage.name) {
          keywords.push(`怎么使用${toolName}${usage.name}`)
          keywords.push(`${toolName}${usage.name}教程`)
          keywords.push(`${toolName}${usage.name}步骤`)
          keywords.push(`如何用${toolName}${usage.name}`)
        }
      })
      
      // 通用使用教程关键词
      keywords.push(`${toolName}使用教程`)
      keywords.push(`${toolName}怎么用`)
      keywords.push(`${toolName}操作指南`)
    }
    
    // 3. 基于questions生成问答关键词
    if (content.questions && Array.isArray(content.questions)) {
      content.questions.forEach(q => {
        if (q.name) {
          // 直接使用问题作为关键词（这些是真实存在的内容）
          keywords.push(q.name)
          
          // 生成相关的问题变体
          const questionVariants = generateQuestionVariants(q.name, toolName)
          keywords.push(...questionVariants)
        }
      })
      
      // 通用问答关键词
      keywords.push(`${toolName}常见问题`)
      keywords.push(`${toolName}FAQ`)
    }
    
    // 4. 基于pricing_plan生成价格关键词
    if (content.pricing_plan && Array.isArray(content.pricing_plan)) {
      keywords.push(`${toolName}怎么收费`)
      keywords.push(`${toolName}价格`)
      keywords.push(`${toolName}收费标准`)
      keywords.push(`${toolName}多少钱`)
      
      content.pricing_plan.forEach(plan => {
        if (plan.name) {
          keywords.push(`${toolName}${plan.name}`)
          
          // 特定价格类型关键词
          if (plan.name.includes('免费')) {
            keywords.push(`${toolName}免费版`)
            keywords.push(`${toolName}免费试用`)
          }
          if (plan.name.includes('付费') || plan.name.includes('专业')) {
            keywords.push(`${toolName}付费版`)
            keywords.push(`${toolName}专业版`)
          }
        }
      })
    }
    
    // 5. 基于roles生成适用人群关键词
    if (content.roles && Array.isArray(content.roles)) {
      content.roles.forEach(role => {
        if (role.name) {
          keywords.push(`${role.name}用${toolName}`)
          keywords.push(`适合${role.name}的AI工具`)
          keywords.push(`${role.name}AI工具推荐`)
          keywords.push(`${toolName}适合${role.name}吗`)
        }
      })
    }
    
    // 6. 基于scenarios生成应用场景关键词
    if (content.scenarios && Array.isArray(content.scenarios)) {
      content.scenarios.forEach(scenario => {
        if (scenario.name) {
          keywords.push(`${toolName}${scenario.name}`)
          keywords.push(`${scenario.name}用什么AI工具`)
          keywords.push(`${toolName}在${scenario.name}中的应用`)
        }
      })
    }
    
    // 7. 基于features生成特性关键词
    if (content.features && Array.isArray(content.features)) {
      content.features.forEach(feature => {
        if (feature.name) {
          keywords.push(`${toolName}${feature.name}`)
          keywords.push(`${feature.name}怎么样`)
        }
      })
    }
    
  } catch (e) {
    // JSON解析失败，跳过
    console.warn('解析htmlContent失败:', e.message)
  }
  
  return keywords
}

/**
 * 从描述中提取动作词汇
 */
function extractActionWords(description) {
  const actionPatterns = [
    /生成(\w+)/g,
    /创建(\w+)/g, 
    /制作(\w+)/g,
    /转换(\w+)/g,
    /修复(\w+)/g,
    /优化(\w+)/g,
    /分析(\w+)/g,
    /处理(\w+)/g
  ]
  
  const actions = []
  actionPatterns.forEach(pattern => {
    const matches = description.match(pattern)
    if (matches) {
      matches.forEach(match => {
        const action = match.replace(/生成|创建|制作|转换|修复|优化|分析|处理/, '')
        if (action && action.length > 0) {
          actions.push(action)
        }
      })
    }
  })
  
  return [...new Set(actions)].slice(0, 3) // 去重并限制数量
}

/**
 * 生成问题的变体形式
 */
function generateQuestionVariants(originalQuestion, toolName) {
  const variants = []
  
  // 移除工具名称，生成通用问题
  const genericQuestion = originalQuestion.replace(new RegExp(toolName, 'g'), 'AI工具')
  if (genericQuestion !== originalQuestion) {
    variants.push(genericQuestion)
  }
  
  // 生成简化版问题
  const simplifiedQuestion = originalQuestion
    .replace(/^如何|怎么|怎样/, '')
    .replace(/\？|\?/, '')
    .trim()
  
  if (simplifiedQuestion && simplifiedQuestion !== originalQuestion) {
    variants.push(`${toolName}${simplifiedQuestion}`)
  }
  
  return variants.slice(0, 2) // 限制变体数量
}

/**
 * 生成工具详情页SEO关键词 - 基于实际内容结构
 */
export function generateToolSEOKeywords(tool) {
  const keywords = []
  
  // 基础关键词（确保存在的内容）
  keywords.push(tool.name)
  keywords.push(`${tool.name} AI工具`)
  keywords.push(`${tool.name}是什么`)
  keywords.push(`${tool.name}介绍`)
  
  // 从htmlcontent提取基于实际内容的关键词
  if (tool.htmlcontent) {
    const contentKeywords = extractHTMLContentKeywords(tool.htmlcontent, tool.name)
    keywords.push(...contentKeywords)
  }
  
  // 分类关键词 - 使用数据库中的实际分类
  if (tool.subcategory && typeof tool.subcategory === 'string') {
    const subCategories = tool.subcategory.split(',').map(s => s.trim())
    subCategories.forEach(subCode => {
      // 使用分类映射获取中文名称
      const categoryName = categoryMap ? categoryMap.get(subCode) : subCode
      if (categoryName) {
        keywords.push(categoryName)
        keywords.push(`${categoryName}工具`)
        keywords.push(`${categoryName}推荐`)
      }
      
      // 添加基于分类代码的关键词
      const catKeywords = categoryKeywords[subCode] || []
      keywords.push(...catKeywords.slice(0, 4)) // 限制数量
    })
  }
  
  // 角色相关关键词 - 使用数据库中的实际角色
  if (tool.rolelist && typeof tool.rolelist === 'string') {
    try {
      let roles = []
      if (tool.rolelist.startsWith('[')) {
        roles = JSON.parse(tool.rolelist)
      } else {
        roles = tool.rolelist.split(',').map(r => r.trim())
      }
      
      roles.forEach(roleCode => {
        // 使用角色映射获取中文名称
        const roleName = roleMap ? roleMap.get(roleCode) : roleCode
        if (roleName) {
          keywords.push(roleName)
          keywords.push(`${roleName}工具`)
          keywords.push(`适合${roleName}的AI工具`)
          keywords.push(`${roleName}必备工具`)
        }
        
        // 添加基于角色代码的关键词
        const roleKws = roleKeywords[roleCode] || []
        keywords.push(...roleKws.slice(0, 2)) // 取前2个最相关的
      })
    } catch (e) {
      // 忽略解析错误
    }
  }
  
  // 价格相关关键词
  if (tool.price !== undefined && tool.price !== null) {
    if (tool.price === 0) {
      keywords.push(...priceKeywords.free)
    } else {
      keywords.push(...priceKeywords.paid)
      keywords.push(`${tool.price}美元`)
    }
  }
  
  // 标签关键词
  if (tool.tags) {
    try {
      let tags = []
      if (typeof tool.tags === 'string') {
        if (tool.tags.startsWith('[')) {
          tags = JSON.parse(tool.tags)
        } else {
          tags = tool.tags.split(',').map(t => t.trim())
        }
      } else if (Array.isArray(tool.tags)) {
        tags = tool.tags
      }
      keywords.push(...tags)
    } catch (e) {
      // 忽略解析错误
    }
  }
  
  // 功能推断关键词（基于描述）
  if (tool.description) {
    const desc = tool.description.toLowerCase()
    Object.entries(featureKeywords).forEach(([key, kws]) => {
      if (desc.includes(key.toLowerCase()) || 
          kws.some(kw => desc.toLowerCase().includes(kw))) {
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
  
  // 评分相关关键词
  if (tool.score && tool.score > 4) {
    keywords.push('高评分工具', '优质AI工具', '推荐工具')
  }
  
  // 公司关键词
  if (tool.company) {
    keywords.push(tool.company)
    keywords.push(`${tool.company}产品`)
  }
  
  // 去重并过滤空值，限制关键词数量
  return [...new Set(keywords)]
    .filter(kw => kw && kw.trim().length > 0)
    .slice(0, 50) // 限制最多50个关键词
}

/**
 * 生成资讯详情页SEO关键词
 */
export function generateNewsSEOKeywords(news) {
  const keywords = []
  
  // 基础关键词
  keywords.push(news.title)
  
  // 标题分词关键词
  const titleWords = news.title.split(/[\s\-_,，。！？]/g)
    .filter(word => word.length > 1)
    .slice(0, 5)
  keywords.push(...titleWords)
  
  // 标签关键词
  if (news.tags) {
    try {
      let tags = []
      if (typeof news.tags === 'string') {
        if (news.tags.startsWith('[')) {
          tags = JSON.parse(news.tags)
        } else {
          tags = news.tags.split(',').map(t => t.trim())
        }
      } else if (Array.isArray(news.tags)) {
        tags = news.tags
      }
      keywords.push(...tags)
    } catch (e) {
      // 忽略解析错误
    }
  }
  
  // 来源关键词
  if (news.source_name) {
    keywords.push(news.source_name)
    keywords.push(`${news.source_name}资讯`)
    keywords.push(`${news.source_name}新闻`)
  }
  
  // 作者关键词
  if (news.author) {
    keywords.push(news.author)
    keywords.push(`${news.author}文章`)
  }
  
  // 内容类型关键词
  keywords.push('AI资讯', 'AI新闻', '人工智能新闻', '科技资讯', '技术动态')
  
  // 基于标题和描述提取关键词
  const titleAndDesc = `${news.title} ${news.description || ''}`.toLowerCase()
  
  // AI相关关键词
  const aiKeywords = [
    'chatgpt', 'gpt', 'openai', 'claude', 'gemini', 'llm', '大模型',
    '机器学习', '深度学习', '神经网络', '算法', '数据科学',
    'ai', 'artificial intelligence', '人工智能'
  ]
  
  aiKeywords.forEach(kw => {
    if (titleAndDesc.includes(kw.toLowerCase())) {
      keywords.push(kw)
      keywords.push(`${kw}新闻`)
      keywords.push(`${kw}动态`)
    }
  })
  
  // 行业关键词
  const industryKeywords = [
    '科技', '互联网', '软件', '硬件', '创业', '投资', '融资',
    '产品', '技术', '创新', '发布', '更新', '升级', '发布会'
  ]
  
  industryKeywords.forEach(kw => {
    if (titleAndDesc.includes(kw)) {
      keywords.push(kw)
      keywords.push(`${kw}动态`)
      keywords.push(`${kw}资讯`)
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
    '今日AI新闻',
    'AI行业新闻'
  )
  
  // 特色关键词
  if (news.is_featured) {
    keywords.push('精选资讯', '热门新闻', '重要资讯', '头条新闻')
  }
  
  // 去重并过滤空值
  return [...new Set(keywords)]
    .filter(kw => kw && kw.trim().length > 0)
    .slice(0, 40) // 限制最多40个关键词
}

/**
 * 生成页面Meta描述
 */
export function generateToolMetaDescription(tool) {
  const roles = tool.rolenames || ''
  const rolesText = roles ? 
    roles.split(',').slice(0, 2).map(r => r.trim()).join('、') : ''
  
  const price = tool.price === 0 ? '免费' : 
                tool.price ? `$${tool.price}` : ''
  
  // 优先使用subcategory_names（中文分类名称），如果没有则使用英文分类映射，最后使用默认值
  let category = 'AI工具'
  if (tool.subcategory_names) {
    // 使用第一个中文分类名称
    category = tool.subcategory_names.split(',')[0].trim()
  } else if (tool.category && englishCategoryMapping[tool.category]) {
    // 使用英文分类的中文映射
    category = englishCategoryMapping[tool.category]
  } else if (tool.category) {
    // 如果有category但没有映射，尝试从categoryMap获取
    const mappedCategory = categoryMap ? categoryMap.get(tool.category) : null
    if (mappedCategory) {
      category = mappedCategory
    }
  }
  
  const desc = tool.description ? 
    tool.description.slice(0, 80).replace(/\n/g, ' ') : 
    `强大的${category}，提供优质的AI服务`
  
  return `${tool.name}是一款${price ? price : ''}${category}，${desc}。${rolesText ? `适合${rolesText}使用，` : ''}立即体验这款优秀的AI工具！`
}

/**
 * 生成资讯Meta描述
 */
export function generateNewsMetaDescription(news) {
  const source = news.source_name ? `来源：${news.source_name}` : ''
  const desc = news.description ? 
    news.description.slice(0, 120).replace(/\n/g, ' ') : 
    news.title.slice(0, 120)
  
  const date = news.pub_date ? 
    new Date(news.pub_date).toLocaleDateString('zh-CN') : ''
  
  return `${desc}${source ? ` ${source}` : ''}${date ? ` 发布时间：${date}` : ''}。获取最新AI资讯，了解人工智能行业动态。`
}

/**
 * 为工具数据添加SEO字段
 */
export function enhanceToolWithSEO(tool) {
  // 获取正确的中文分类名称
  let category = 'AI工具'
  if (tool.subcategory_names) {
    category = tool.subcategory_names.split(',')[0].trim()
  } else if (tool.category && englishCategoryMapping[tool.category]) {
    category = englishCategoryMapping[tool.category]
  } else if (tool.category) {
    const mappedCategory = categoryMap ? categoryMap.get(tool.category) : null
    if (mappedCategory) {
      category = mappedCategory
    }
  }
  
  return {
    ...tool,
    seo_keywords: generateToolSEOKeywords(tool),
    meta_description: generateToolMetaDescription(tool),
    seo_title: `${tool.name} - ${category} | AIRankBox`,
    canonical_url: `https://airankbox.com/tools/${tool.id}`
  }
}

/**
 * 为资讯数据添加SEO字段
 */
export function enhanceNewsWithSEO(news) {
  return {
    ...news,
    seo_keywords: generateNewsSEOKeywords(news),
    meta_description: generateNewsMetaDescription(news),
    seo_title: `${news.title} | AIRankBox AI资讯`,
    canonical_url: `https://airankbox.com/news/${news.id}`
  }
}