import type { ToolCategory } from '~/types/tools'

export interface MockTool {
  id: string
  name: string
  description: string
  logoUrl: string
  websiteUrl: string
  category: ToolCategory
  tags: string[]
  rating: number
  reviewCount: number
  pricing: 'free' | 'freemium' | 'paid'
  featured: boolean
  isNew: boolean
  createdAt: string
  score: number
  isHot?: boolean
  isRecommended?: boolean
  view_count?: number
}

export const mockTools: MockTool[] = [
  // 热门工具
  {
    id: '1',
    name: 'ChatGPT',
    description: 'OpenAI开发的强大对话AI，能够进行自然语言对话、回答问题、协助写作等多种任务',
    logoUrl: 'https://cdn.openai.com/API/logo-openai.svg',
    websiteUrl: 'https://chat.openai.com',
    category: 'chat',
    tags: ['对话', 'AI助手', '写作'],
    rating: 4.8,
    reviewCount: 15420,
    pricing: 'freemium',
    featured: true,
    isNew: false,
    createdAt: '2023-01-01',
    score: 95,
    isHot: true,
    view_count: 125000
  },
  {
    id: '2',
    name: 'Midjourney',
    description: '顶级AI绘画工具，通过文字描述生成高质量的艺术作品和图像',
    logoUrl: 'https://cdn.midjourney.com/logo.png',
    websiteUrl: 'https://midjourney.com',
    category: 'image',
    tags: ['AI绘画', '图像生成', '艺术创作'],
    rating: 4.9,
    reviewCount: 8930,
    pricing: 'paid',
    featured: true,
    isNew: false,
    createdAt: '2023-02-15',
    score: 92,
    isHot: true,
    view_count: 89000
  },
  {
    id: '3',
    name: 'Claude',
    description: 'Anthropic开发的AI助手，擅长分析、写作、数学、编程等多种任务',
    logoUrl: 'https://claude.ai/favicon.ico',
    websiteUrl: 'https://claude.ai',
    category: 'chat',
    tags: ['AI助手', '分析', '编程'],
    rating: 4.7,
    reviewCount: 6780,
    pricing: 'freemium',
    featured: true,
    isNew: false,
    createdAt: '2023-03-10',
    score: 90,
    isHot: true,
    view_count: 67000
  },
  {
    id: '4',
    name: 'GitHub Copilot',
    description: 'AI编程助手，为开发者提供智能代码补全和建议',
    logoUrl: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
    websiteUrl: 'https://github.com/features/copilot',
    category: 'coding',
    tags: ['编程', '代码补全', '开发工具'],
    rating: 4.6,
    reviewCount: 12340,
    pricing: 'paid',
    featured: true,
    isNew: false,
    createdAt: '2023-01-20',
    score: 88,
    isHot: true,
    view_count: 123000
  },
  {
    id: '5',
    name: 'Stable Diffusion',
    description: '开源AI图像生成模型，可以根据文本描述生成高质量图像',
    logoUrl: 'https://stability.ai/favicon.ico',
    websiteUrl: 'https://stability.ai',
    category: 'image',
    tags: ['图像生成', '开源', 'AI绘画'],
    rating: 4.5,
    reviewCount: 9870,
    pricing: 'free',
    featured: true,
    isNew: false,
    createdAt: '2023-04-05',
    score: 85,
    isHot: true,
    view_count: 98000
  },
  {
    id: '6',
    name: 'Notion AI',
    description: '集成在Notion中的AI写作助手，帮助用户提高写作效率',
    logoUrl: 'https://www.notion.so/favicon.ico',
    websiteUrl: 'https://notion.so',
    category: 'writing',
    tags: ['写作', '笔记', '办公'],
    rating: 4.4,
    reviewCount: 5670,
    pricing: 'freemium',
    featured: true,
    isNew: false,
    createdAt: '2023-02-28',
    score: 82,
    isHot: false,
    view_count: 56000
  },

  // AI写作工具
  {
    id: '7',
    name: 'Jasper',
    description: '专业的AI写作工具，适用于营销文案、博客文章等内容创作',
    logoUrl: 'https://www.jasper.ai/favicon.ico',
    websiteUrl: 'https://jasper.ai',
    category: 'writing',
    tags: ['写作', '营销', '文案'],
    rating: 4.3,
    reviewCount: 4560,
    pricing: 'paid',
    featured: false,
    isNew: false,
    createdAt: '2023-03-15',
  score: 77,
  isHot: false,
  view_count: 56617
  },
  {
    id: '8',
    name: 'Copy.ai',
    description: 'AI驱动的文案生成工具，帮助创建营销文案和社交媒体内容',
    logoUrl: 'https://www.copy.ai/favicon.ico',
    websiteUrl: 'https://copy.ai',
    category: 'writing',
    tags: ['文案', '营销', '社交媒体'],
    rating: 4.2,
    reviewCount: 3890,
    pricing: 'freemium',
    featured: false,
    isNew: false,
    createdAt: '2023-04-20',
  score: 86,
  isHot: true,
  view_count: 44441
  },
  {
    id: '9',
    name: 'Grammarly',
    description: 'AI语法检查和写作改进工具，提供实时的写作建议',
    logoUrl: 'https://www.grammarly.com/favicon.ico',
    websiteUrl: 'https://grammarly.com',
    category: 'writing',
    tags: ['语法检查', '写作改进', '英语'],
    rating: 4.5,
    reviewCount: 18900,
    pricing: 'freemium',
    featured: false,
    isNew: false,
    createdAt: '2023-01-10',
  score: 83,
  isHot: false,
  view_count: 27235
  },

  // AI图像工具
  {
    id: '10',
    name: 'DALL-E 2',
    description: 'OpenAI的AI图像生成工具，能够根据文本描述创建原创图像',
    logoUrl: 'https://cdn.openai.com/API/logo-openai.svg',
    websiteUrl: 'https://openai.com/dall-e-2',
    category: 'image',
    tags: ['图像生成', 'AI绘画', '创意'],
    rating: 4.6,
    reviewCount: 7650,
    pricing: 'paid',
    featured: false,
    isNew: false,
    createdAt: '2023-05-01',
  score: 75,
  isHot: true,
  view_count: 50220
  },
  {
    id: '11',
    name: 'Canva AI',
    description: '集成AI功能的设计平台，提供智能设计建议和自动化工具',
    logoUrl: 'https://www.canva.com/favicon.ico',
    websiteUrl: 'https://canva.com',
    category: 'design',
    tags: ['设计', '模板', '自动化'],
    rating: 4.4,
    reviewCount: 12300,
    pricing: 'freemium',
    featured: false,
    isNew: false,
    createdAt: '2023-03-25',
  score: 90,
  isHot: true,
  view_count: 17062
  },
  {
    id: '12',
    name: 'Runway ML',
    description: '创意AI工具套件，包含视频编辑、图像生成等多种AI功能',
    logoUrl: 'https://runwayml.com/favicon.ico',
    websiteUrl: 'https://runwayml.com',
    category: 'video',
    tags: ['视频编辑', '创意工具', 'AI特效'],
    rating: 4.3,
    reviewCount: 3450,
    pricing: 'freemium',
    featured: false,
    isNew: true,
    createdAt: '2023-06-10',
  score: 95,
  isHot: false,
  view_count: 14957
  },

  // AI编程助手
  {
    id: '13',
    name: 'Tabnine',
    description: 'AI代码补全工具，支持多种编程语言和IDE',
    logoUrl: 'https://www.tabnine.com/favicon.ico',
    websiteUrl: 'https://tabnine.com',
    category: 'coding',
    tags: ['代码补全', '编程', 'IDE插件'],
    rating: 4.2,
    reviewCount: 8760,
    pricing: 'freemium',
    featured: false,
    isNew: false,
    createdAt: '2023-02-05',
  score: 98,
  isHot: false,
  view_count: 30442
  },
  {
    id: '14',
    name: 'Replit Ghostwriter',
    description: 'Replit平台的AI编程助手，提供代码生成和调试帮助',
    logoUrl: 'https://replit.com/favicon.ico',
    websiteUrl: 'https://replit.com',
    category: 'coding',
    tags: ['在线编程', 'AI助手', '代码生成'],
    rating: 4.1,
    reviewCount: 2340,
    pricing: 'freemium',
    featured: false,
    isNew: true,
    createdAt: '2023-05-20',
  score: 71,
  isHot: false,
  view_count: 24173
  },

  // AI学习/教育
  {
    id: '15',
    name: 'Khan Academy AI',
    description: 'Khan Academy的AI学习助手，提供个性化学习指导',
    logoUrl: 'https://www.khanacademy.org/favicon.ico',
    websiteUrl: 'https://khanacademy.org',
    category: 'learning',
    tags: ['教育', '学习', '个性化'],
    rating: 4.5,
    reviewCount: 6780,
    pricing: 'free',
    featured: false,
    isNew: true,
    createdAt: '2023-06-01',
  score: 74,
  isHot: false,
  view_count: 51946
  },
  {
    id: '16',
    name: 'Duolingo AI',
    description: 'Duolingo的AI语言学习功能，提供智能化语言练习',
    logoUrl: 'https://www.duolingo.com/favicon.ico',
    websiteUrl: 'https://duolingo.com',
    category: 'learning',
    tags: ['语言学习', 'AI教学', '练习'],
    rating: 4.6,
    reviewCount: 23400,
    pricing: 'freemium',
    featured: false,
    isNew: false,
    createdAt: '2023-04-15',
  score: 94,
  isHot: false,
  view_count: 34504
  },

  // AI音乐
  {
    id: '17',
    name: 'AIVA',
    description: 'AI音乐创作工具，能够生成各种风格的原创音乐',
    logoUrl: 'https://www.aiva.ai/favicon.ico',
    websiteUrl: 'https://aiva.ai',
    category: 'audio',
    tags: ['音乐创作', 'AI作曲', '原创'],
    rating: 4.2,
    reviewCount: 1890,
    pricing: 'freemium',
    featured: false,
    isNew: false,
    createdAt: '2023-03-30',
  score: 87,
  isHot: false,
  view_count: 36919
  },
  {
    id: '18',
    name: 'Mubert',
    description: 'AI音乐生成平台，为内容创作者提供版权免费的背景音乐',
    logoUrl: 'https://mubert.com/favicon.ico',
    websiteUrl: 'https://mubert.com',
    category: 'audio',
    tags: ['背景音乐', '版权免费', '内容创作'],
    rating: 4.0,
    reviewCount: 2340,
    pricing: 'freemium',
    featured: false,
    isNew: true,
    createdAt: '2023-05-25',
  score: 94,
  isHot: false,
  view_count: 22953
  },

  // AI办公工具
  {
    id: '19',
    name: 'Otter.ai',
    description: 'AI会议记录工具，自动转录和总结会议内容',
    logoUrl: 'https://otter.ai/favicon.ico',
    websiteUrl: 'https://otter.ai',
    category: 'office',
    tags: ['会议记录', '语音转文字', '总结'],
    rating: 4.3,
    reviewCount: 5670,
    pricing: 'freemium',
    featured: false,
    isNew: false,
    createdAt: '2023-02-10',
  score: 71,
  isHot: true,
  view_count: 15794
  },
  {
    id: '20',
    name: 'Calendly AI',
    description: '智能日程安排工具，使用AI优化会议时间安排',
    logoUrl: 'https://calendly.com/favicon.ico',
    websiteUrl: 'https://calendly.com',
    category: 'office',
    tags: ['日程安排', '会议', '时间管理'],
    rating: 4.4,
    reviewCount: 8900,
    pricing: 'freemium',
    featured: false,
    isNew: true,
    createdAt: '2023-06-05',
  score: 83,
  isHot: true,
  view_count: 55151
  }
]

// 按分类获取工具
export const getToolsByCategory = (category: string) => {
  return mockTools.filter(tool => tool.category === category)
}

// 获取热门工具
export const getFeaturedTools = () => {
  return mockTools.filter(tool => tool.featured)
}

// 获取最新工具
export const getLatestTools = () => {
  return mockTools.filter(tool => tool.isNew).sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

// 获取所有分类
export const getCategories = () => {
  const categories = [
    { code: 'hot', name: '热门工具', tools: getFeaturedTools() },
    { code: 'writing', name: 'AI写作工具', tools: getToolsByCategory('writing') },
    { code: 'image', name: 'AI图像工具', tools: getToolsByCategory('image') },
    { code: 'coding', name: 'AI编程助手', tools: getToolsByCategory('coding') },
    { code: 'learning', name: 'AI学习/教育', tools: getToolsByCategory('learning') },
    { code: 'audio', name: 'AI音乐', tools: getToolsByCategory('audio') },
    { code: 'video', name: 'AI视频工具', tools: getToolsByCategory('video') },
    { code: 'chat', name: 'AI聊天对话', tools: getToolsByCategory('chat') },
    { code: 'design', name: 'AI设计工具', tools: getToolsByCategory('design') },
    { code: 'office', name: 'AI办公工具', tools: getToolsByCategory('office') }
  ]
  
  return categories.map(category => ({
    ...category,
    toolCount: category.tools.length
  }))
}
