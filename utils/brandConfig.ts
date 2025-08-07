// 品牌统一数据源配置
// 支持SSG静态生成，所有品牌相关信息统一管理

export interface BrandConfig {
  // 基础信息
  name: string
  title: string
  description: string
  keywords: string[]
  slogan: string
  logo: string
  favicon: string
  
  // 网站信息
  domain: string
  url: string
  icp: string
  beian: string
  
  // 联系方式
  contact: {
    email: string
    wechat?: string
    qq?: string
    phone?: string
    address?: string
  }
  
  // 社交媒体
  social: {
    github?: string
    twitter?: string
    weibo?: string
    wechatPublic?: string
  }
  
  // SEO配置
  seo: {
    defaultTitle: string
    titleTemplate: string
    defaultDescription: string
    defaultKeywords: string[]
    ogImage: string
    twitterCard: 'summary' | 'summary_large_image'
  }
  
  // 统计代码
  analytics: {
    google?: string
    baidu?: string
    umami?: string
  }
  
  // 法律信息
  legal: {
    copyright: string
    privacyPolicy: string
    termsOfService: string
    disclaimer: string
  }
}

// 品牌配置数据
export const brandConfig: BrandConfig = {
  // 基础信息
  name: 'AI RankBox',
  title: 'AI RankBox - 中国领先的AI工具排行榜平台',
  description: '汇聚5000+优质人工智能工具，涵盖AI写作、AI绘图、AI编程等全领域，提供专业评测和详细使用指南',
  keywords: ['AI工具', 'AI排行榜', 'AI工具推荐', '人工智能', 'AI应用', 'AI软件', 'AI工具评测'],
  slogan: '发现最适合你的AI工具',
  logo: '/images/logo.png',
  favicon: '/favicon.ico',
  
  // 网站信息
  domain: 'airankbox.com',
  url: 'https://airankbox.com',
  icp: '粤ICP备2024123456号-1', // 请替换为实际ICP备案号
  beian: '粤公网安备44030502001234号', // 请替换为实际公安备案号
  
  // 联系方式
  contact: {
    email: 'airankbox@126.com',
    wechat: 'airankbox',
    qq: '123456789',
    phone: '+86-400-123-4567',
    address: '广东省深圳市南山区科技园'
  },
  
  // 社交媒体
  social: {
    github: 'https://github.com/airankbox',
    twitter: 'https://twitter.com/airankbox',
    weibo: 'https://weibo.com/airankbox',
    wechatPublic: 'airankbox_official'
  },
  
  // SEO配置
  seo: {
    defaultTitle: 'AI RankBox - 中国领先的AI工具排行榜平台',
    titleTemplate: '%s | AI RankBox',
    defaultDescription: '汇聚5000+优质人工智能工具，涵盖AI写作、AI绘图、AI编程等全领域，提供专业评测和详细使用指南',
    defaultKeywords: ['AI工具', 'AI排行榜', 'AI工具推荐', '人工智能', 'AI应用', 'AI软件', 'AI工具评测'],
    ogImage: '/images/og-image.png',
    twitterCard: 'summary_large_image'
  },
  
  // 统计代码
  analytics: {
    google: 'G-XXXXXXXXXX', // 请替换为实际Google Analytics ID
    baidu: 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // 请替换为实际百度统计代码
    umami: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx' // 可选的Umami统计代码
  },
  
  // 法律信息
  legal: {
    copyright: `© ${new Date().getFullYear()} AI RankBox. 保留所有权利。`,
    privacyPolicy: '/privacy',
    termsOfService: '/terms',
    disclaimer: '/disclaimer'
  }
}

// 获取品牌配置的辅助函数
export const getBrandConfig = (): BrandConfig => brandConfig

// 获取SEO配置
export const getSEOConfig = () => brandConfig.seo

// 获取联系方式
export const getContactInfo = () => brandConfig.contact

// 获取社交媒体信息
export const getSocialInfo = () => brandConfig.social

// 获取法律信息
export const getLegalInfo = () => brandConfig.legal

// 生成完整的页面标题
export const generatePageTitle = (pageTitle?: string): string => {
  if (!pageTitle) {
    return brandConfig.seo.defaultTitle
  }
  return brandConfig.seo.titleTemplate.replace('%s', pageTitle)
}

// 生成完整的页面描述
export const generatePageDescription = (pageDescription?: string): string => {
  return pageDescription || brandConfig.seo.defaultDescription
}

// 生成页面关键词
export const generatePageKeywords = (pageKeywords?: string[]): string[] => {
  const defaultKeywords = brandConfig.seo.defaultKeywords
  if (!pageKeywords || pageKeywords.length === 0) {
    return defaultKeywords
  }
  // 合并自定义关键词和默认关键词，并去重
  return [...new Set([...pageKeywords, ...defaultKeywords])]
}

// 生成canonical URL
export const generateCanonicalURL = (path: string = ''): string => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${brandConfig.url}${cleanPath}`
}

// 获取当前年份（用于版权信息）
export const getCurrentYear = (): number => {
  return new Date().getFullYear()
}

// 格式化联系邮箱为mailto链接
export const getMailtoLink = (subject?: string, body?: string): string => {
  let link = `mailto:${brandConfig.contact.email}`
  const params = []
  
  if (subject) {
    params.push(`subject=${encodeURIComponent(subject)}`)
  }
  
  if (body) {
    params.push(`body=${encodeURIComponent(body)}`)
  }
  
  if (params.length > 0) {
    link += `?${params.join('&')}`
  }
  
  return link
}

// 检查是否为生产环境
export const isProduction = (): boolean => {
  return process.env.NODE_ENV === 'production'
}

// 获取完整的OG图片URL
export const getOGImageURL = (ogImage?: string): string => {
  const image = ogImage || brandConfig.seo.ogImage
  if (image.startsWith('http')) {
    return image
  }
  return `${brandConfig.url}${image}`
}

export default brandConfig