export interface MockNews {
  id: string
  title: string
  description?: string
  content?: string
  content_type: 'original' | 'referenced'
  source_url?: string
  source_name?: string
  source_logo?: string
  author?: string
  cover_image?: string
  coverImage?: string // 兼容字段
  images?: string[]
  tags?: string[]
  category?: string
  status: 'draft' | 'published' | 'archived'
  view_count: number
  like_count: number
  comment_count?: number
  is_featured: number
  pub_date?: string
  published_at?: string
  created_at: string
  updated_at: string
  guid?: string
  // 额外字段
  summary?: string
  readTime?: number
  featured?: boolean
  slug?: string
  sourceName?: string // 兼容字段
  publishedAt?: string // 兼容字段
}

export const mockNews: any[] = [
  {
    id: '1',
    title: 'OpenAI发布GPT-4 Turbo，性能大幅提升成本降低',
    description: 'OpenAI在开发者大会上发布了GPT-4 Turbo，新模型在性能和成本效益方面都有显著改进，支持更长的上下文窗口。',
    content: `OpenAI在最新的开发者大会上正式发布了GPT-4 Turbo，这是GPT-4的升级版本，带来了多项重要改进。

## 主要特性

### 更长的上下文窗口
GPT-4 Turbo支持高达128,000个token的上下文窗口，相当于约300页的文本，这使得模型能够处理更长的文档和对话。

### 成本大幅降低
新模型的输入token成本降低了3倍，输出token成本降低了2倍，这将大大降低开发者的使用成本。

### 更新的知识截止时间
GPT-4 Turbo的知识截止时间更新到2024年4月，包含了更多最新信息。

## 对行业的影响

这次更新将进一步推动AI应用的普及，特别是在需要处理长文档的场景中，如法律文件分析、学术研究等领域。`,
    content_type: 'original',
    source_name: 'AI科技前沿',
    cover_image: '/images/news/gpt4-turbo.jpg',
    published_at: '2024-01-15T10:00:00Z',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
    category: 'technology',
    tags: ['OpenAI', 'GPT-4', '大语言模型'],
    status: 'published',
    view_count: 15420,
    like_count: 892,
    is_featured: 1,
    // 兼容字段
    summary: 'OpenAI在开发者大会上发布了GPT-4 Turbo，新模型在性能和成本效益方面都有显著改进，支持更长的上下文窗口。',
    coverImage: '/images/news/gpt4-turbo.jpg',
    sourceName: 'AI科技前沿',
    publishedAt: '2024-01-15T10:00:00Z',
    readTime: 5,
    featured: true,
    slug: 'openai-gpt4-turbo-release'
  },
  {
    id: '2',
    title: 'Google推出Gemini Ultra，挑战GPT-4的AI霸主地位',
    summary: 'Google发布了其最强大的AI模型Gemini Ultra，在多项基准测试中超越了GPT-4，标志着AI竞争进入新阶段。',
    content: `Google正式推出了其最新的大语言模型Gemini Ultra，这是Google迄今为止最强大的AI模型，在多项基准测试中表现出色。

## Gemini Ultra的优势

### 多模态能力
Gemini Ultra原生支持文本、图像、音频和视频的理解和生成，提供了更全面的AI体验。

### 基准测试表现
在MMLU（大规模多任务语言理解）测试中，Gemini Ultra获得了90.0%的分数，首次超越了人类专家水平。

### 推理能力
模型在数学、物理、历史、法律、医学和伦理等57个学科中都表现出色。

## 市场反应

这一发布被视为AI领域的重要里程碑，预示着AI模型竞争将更加激烈。`,
    coverImage: '/images/news/gemini-ultra.jpg',
    cover_image: '/images/news/gemini-ultra.jpg',
    sourceName: 'TechCrunch中文',
    source_name: 'TechCrunch中文',
    publishedAt: '2024-01-12T14:30:00Z',
    published_at: '2024-01-12T14:30:00Z',
    category: 'technology',
    tags: ['Google', 'Gemini', '多模态AI'],
    readTime: 4,
    featured: true,
    slug: 'google-gemini-ultra-launch'
  },
  {
    id: '3',
    title: 'AI绘画工具Midjourney V6发布，图像质量再次突破',
    summary: 'Midjourney发布了第六版本，在图像质量、文本理解和风格控制方面都有显著提升，为创意工作者带来更多可能。',
    content: `Midjourney团队发布了备受期待的V6版本，这次更新在多个方面都有重大改进。

## V6的新特性

### 图像质量提升
- 更高的分辨率和细节表现
- 更准确的光影效果
- 更自然的人物表情和姿态

### 文本理解改进
- 更准确地理解复杂的文本描述
- 支持更多的艺术风格关键词
- 更好的构图控制

### 新功能
- 图像内文字生成功能
- 更精确的风格混合
- 改进的人物一致性

## 对创意行业的影响

V6的发布将进一步推动AI在创意领域的应用，为设计师、艺术家和内容创作者提供更强大的工具。`,
    coverImage: '/images/news/midjourney-v6.jpg',
    cover_image: '/images/news/midjourney-v6.jpg',
    sourceName: 'AI艺术周刊',
    source_name: 'AI艺术周刊',
    publishedAt: '2024-01-10T09:15:00Z',
    published_at: '2024-01-10T09:15:00Z',
    category: 'art',
    tags: ['Midjourney', 'AI绘画', '创意工具'],
    readTime: 3,
    featured: true,
    slug: 'midjourney-v6-release'
  },
  {
    id: '4',
    title: 'AI编程助手GitHub Copilot迎来重大更新',
    summary: 'GitHub Copilot推出了新的聊天功能和改进的代码建议，帮助开发者更高效地编写代码。',
    content: `GitHub宣布对其AI编程助手Copilot进行重大更新，引入了多项新功能。

## 主要更新内容

### Copilot Chat
- 在IDE中直接与AI对话
- 解释代码功能
- 提供调试建议
- 生成测试用例

### 代码建议改进
- 更准确的上下文理解
- 支持更多编程语言
- 更好的代码风格适应

### 安全性增强
- 改进的漏洞检测
- 更安全的代码建议
- 合规性检查

## 开发者反馈

早期用户反馈显示，新版本显著提高了编程效率，特别是在复杂项目的开发中。`,
    coverImage: '/images/news/github-copilot.jpg',
    cover_image: '/images/news/github-copilot.jpg',
    sourceName: '开发者日报',
    source_name: '开发者日报',
    publishedAt: '2024-01-08T16:45:00Z',
    published_at: '2024-01-08T16:45:00Z',
    category: 'development',
    tags: ['GitHub', 'Copilot', '编程工具'],
    readTime: 4,
    featured: true,
    slug: 'github-copilot-major-update'
  },
  {
    id: '5',
    title: 'AI视频生成工具Runway ML推出Gen-2模型',
    summary: 'Runway ML发布了新一代视频生成模型Gen-2，能够根据文本描述生成高质量的短视频内容。',
    content: `Runway ML发布了其最新的视频生成模型Gen-2，这是AI视频生成领域的重要突破。

## Gen-2的能力

### 文本到视频
- 根据文本描述生成4秒高清视频
- 支持多种风格和场景
- 保持时间连贯性

### 图像到视频
- 将静态图像转换为动态视频
- 保持原图的风格和内容
- 添加自然的运动效果

### 视频编辑
- AI驱动的视频剪辑
- 自动场景转换
- 智能特效添加

## 应用前景

Gen-2为内容创作者、广告制作和教育领域提供了新的可能性，预计将推动视频内容创作的民主化。`,
    coverImage: '/images/news/runway-gen2.jpg',
    cover_image: '/images/news/runway-gen2.jpg',
    sourceName: '视频技术前沿',
    source_name: '视频技术前沿',
    publishedAt: '2024-01-05T11:20:00Z',
    published_at: '2024-01-05T11:20:00Z',
    category: 'video',
    tags: ['Runway ML', 'AI视频', '内容创作'],
    readTime: 3,
    featured: true,
    slug: 'runway-ml-gen2-launch'
  },
  {
    id: '6',
    title: 'Meta发布Code Llama，专门用于代码生成的大语言模型',
    summary: 'Meta开源了Code Llama，这是基于Llama 2的代码专用模型，为开发者提供了强大的代码生成能力。',
    content: `Meta发布了Code Llama，这是一个专门针对代码生成和理解优化的大语言模型。

## Code Llama特性

### 多语言支持
- 支持Python、C++、Java、PHP、TypeScript等
- 理解代码结构和语法
- 提供准确的代码补全

### 不同规模版本
- 7B、13B、34B参数版本
- 适应不同的计算资源需求
- 平衡性能和效率

### 开源优势
- 完全开源，可自由使用
- 支持本地部署
- 可进行定制化训练

## 对开发社区的意义

Code Llama的开源发布为开发者社区提供了一个强大的免费工具，有望推动AI辅助编程的普及。`,
    coverImage: '/images/news/code-llama.jpg',
    cover_image: '/images/news/code-llama.jpg',
    sourceName: '开源中国',
    source_name: '开源中国',
    publishedAt: '2024-01-03T13:10:00Z',
    published_at: '2024-01-03T13:10:00Z',
    category: 'development',
    tags: ['Meta', 'Code Llama', '开源AI'],
    readTime: 4,
    featured: false,
    slug: 'meta-code-llama-release'
  },
  {
    id: '7',
    title: 'AI音乐创作平台AIVA获得重大投资',
    summary: 'AI音乐创作平台AIVA完成了新一轮融资，将用于扩展其AI作曲能力和用户基础。',
    content: `AI音乐创作平台AIVA宣布完成了由知名投资机构领投的新一轮融资。

## 融资详情

### 投资规模
- 本轮融资金额达到2000万美元
- 由Andreessen Horowitz领投
- 多家音乐产业投资者参与

### 资金用途
- 改进AI作曲算法
- 扩展音乐风格库
- 增强用户体验
- 拓展国际市场

## AIVA的技术优势

### AI作曲能力
- 支持古典、流行、电子等多种风格
- 能够创作完整的音乐作品
- 提供专业级的音质输出

### 用户友好性
- 简单直观的操作界面
- 无需音乐理论基础
- 快速生成高质量音乐

## 市场前景

随着内容创作需求的增长，AI音乐创作市场预计将快速扩张，AIVA有望成为这一领域的领导者。`,
    coverImage: '/images/news/aiva-funding.jpg',
    cover_image: '/images/news/aiva-funding.jpg',
    sourceName: '音乐科技资讯',
    source_name: '音乐科技资讯',
    publishedAt: '2024-01-01T08:30:00Z',
    published_at: '2024-01-01T08:30:00Z',
    category: 'music',
    tags: ['AIVA', 'AI音乐', '投资'],
    readTime: 3,
    featured: false,
    slug: 'aiva-major-funding-round'
  },
  {
    id: '8',
    title: 'ChatGPT推出语音对话功能，AI交互进入新时代',
    summary: 'OpenAI为ChatGPT添加了语音对话功能，用户现在可以通过语音与AI进行自然对话。',
    content: `OpenAI宣布为ChatGPT推出语音对话功能，这标志着AI交互方式的重大进步。

## 语音功能特性

### 自然对话
- 支持实时语音交互
- 理解语音语调和情感
- 提供自然的语音回应

### 多语言支持
- 支持50多种语言
- 准确的语音识别
- 流畅的语音合成

### 应用场景
- 语言学习辅助
- 无障碍访问支持
- 移动设备优化

## 技术实现

### 语音识别
- 使用Whisper模型进行语音转文字
- 高准确率的识别能力
- 支持噪音环境

### 语音合成
- 自然流畅的语音输出
- 多种语音风格选择
- 情感表达能力

## 用户反响

早期用户测试显示，语音功能大大提升了ChatGPT的易用性，特别是在移动设备上的体验。`,
    coverImage: '/images/news/chatgpt-voice.jpg',
    cover_image: '/images/news/chatgpt-voice.jpg',
    sourceName: 'AI Daily',
    source_name: 'AI Daily',
    publishedAt: '2023-12-28T15:45:00Z',
    published_at: '2023-12-28T15:45:00Z',
    category: 'technology',
    tags: ['ChatGPT', '语音AI', '交互体验'],
    readTime: 4,
    featured: false,
    slug: 'chatgpt-voice-conversation-feature'
  },
  {
    id: '9',
    title: 'AI教育平台Khan Academy推出个性化学习助手',
    summary: 'Khan Academy发布了基于AI的个性化学习助手Khanmigo，为学生提供定制化的学习体验。',
    content: `Khan Academy推出了其AI学习助手Khanmigo，这是教育技术领域的重要创新。

## Khanmigo功能

### 个性化辅导
- 根据学生水平调整教学内容
- 提供即时反馈和指导
- 识别学习困难点

### 互动学习
- 苏格拉底式提问方法
- 鼓励独立思考
- 避免直接给出答案

### 多学科支持
- 数学、科学、历史等多个学科
- 适应不同年龄段学生
- 支持多种学习风格

## 教育影响

### 教师支持
- 减轻教师工作负担
- 提供教学建议
- 帮助识别学生需求

### 学习效果
- 提高学习参与度
- 改善学习成果
- 培养批判性思维

## 未来展望

Khanmigo代表了AI在教育领域应用的新方向，有望推动个性化教育的普及。`,
    coverImage: '/images/news/khan-academy-ai.jpg',
    cover_image: '/images/news/khan-academy-ai.jpg',
    sourceName: '教育科技周刊',
    source_name: '教育科技周刊',
    publishedAt: '2023-12-25T10:15:00Z',
    published_at: '2023-12-25T10:15:00Z',
    category: 'education',
    tags: ['Khan Academy', 'AI教育', '个性化学习'],
    readTime: 5,
    featured: false,
    slug: 'khan-academy-ai-tutor-khanmigo',
  content_type: 'original',
  status: 'published',
  view_count: 21454,
  like_count: 946,
  is_featured: 1,
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z'
  }
]

// 获取推荐资讯（用于九宫格显示）
export const getFeaturedNews = () => {
  return mockNews.filter(news => news.featured)
}

// 获取最新资讯
export const getLatestNews = () => {
  return mockNews.sort((a, b) =>
    new Date(b.publishedAt || b.published_at || '').getTime() - new Date(a.publishedAt || a.published_at || '').getTime()
  )
}

// 按分类获取资讯
export const getNewsByCategory = (category: string) => {
  return mockNews.filter(news => news.category === category)
}

// 搜索资讯
export const searchNews = (query: string) => {
  const lowercaseQuery = query.toLowerCase()
  return mockNews.filter(news =>
    news.title.toLowerCase().includes(lowercaseQuery) ||
    (news.summary || news.description || '').toLowerCase().includes(lowercaseQuery) ||
    (news.tags || []).some((tag: string) => tag.toLowerCase().includes(lowercaseQuery))
  )
}
