// SEO辅助函数 - 统一管理所有页面的SEO设置
import { brandConfig, generatePageTitle, generatePageDescription, generatePageKeywords, generateCanonicalURL, getOGImageURL } from './brandConfig'

export interface SEOOptions {
  title?: string
  description?: string
  keywords?: string[]
  ogImage?: string
  canonicalUrl?: string
  noIndex?: boolean
  noFollow?: boolean
  articlePublishedTime?: string
  articleModifiedTime?: string
  articleAuthor?: string
  articleSection?: string
  articleTags?: string[]
}

/**
 * 设置页面SEO元数据
 * @param options SEO选项
 */
export function useSEO(options: SEOOptions = {}) {
  const route = useRoute()
  
  // 生成页面标题
  const title = generatePageTitle(options.title)
  
  // 生成页面描述
  const description = generatePageDescription(options.description)
  
  // 生成页面关键词
  const keywords = generatePageKeywords(options.keywords)
  
  // 生成canonical URL
  const canonicalUrl = options.canonicalUrl || generateCanonicalURL(route.path)
  
  // 生成OG图片URL
  const ogImage = getOGImageURL(options.ogImage)
  
  // 基础SEO配置
  const seoConfig: Record<string, any> = {
    title,
    description,
    keywords: keywords.join(', '),
    
    // Open Graph
    ogTitle: title,
    ogDescription: description,
    ogImage,
    ogUrl: canonicalUrl,
    ogType: 'website',
    ogSiteName: brandConfig.name,
    
    // Twitter Card
    twitterCard: brandConfig.seo.twitterCard,
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: ogImage,
    
    // Canonical URL
    link: [
      { rel: 'canonical', href: canonicalUrl }
    ],
    
    // Robots
    robots: {
      index: !options.noIndex,
      follow: !options.noFollow,
      googleBot: {
        index: !options.noIndex,
        follow: !options.noFollow,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    }
  }
  
  // 如果是文章页面，添加文章相关的meta标签
  if (options.articlePublishedTime) {
    seoConfig.ogType = 'article'
    seoConfig.articlePublishedTime = options.articlePublishedTime
    
    if (options.articleModifiedTime) {
      seoConfig.articleModifiedTime = options.articleModifiedTime
    }
    
    if (options.articleAuthor) {
      seoConfig.articleAuthor = options.articleAuthor
    }
    
    if (options.articleSection) {
      seoConfig.articleSection = options.articleSection
    }
    
    if (options.articleTags && options.articleTags.length > 0) {
      seoConfig.articleTag = options.articleTags
    }
  }
  
  // 应用SEO配置
  useSeoMeta(seoConfig)
  
  return {
    title,
    description,
    keywords,
    canonicalUrl,
    ogImage
  }
}

/**
 * 为首页设置SEO
 */
export function useHomepageSEO() {
  return useSEO({
    title: '',  // 使用默认标题
    description: brandConfig.seo.defaultDescription,
    keywords: brandConfig.seo.defaultKeywords,
  })
}

/**
 * 为资讯页面设置SEO
 */
export function useNewsSEO(options: Partial<SEOOptions> = {}) {
  return useSEO({
    title: options.title || 'AI资讯',
    description: options.description || '最新的AI行业动态、技术资讯和深度分析，了解人工智能领域的前沿发展。',
    keywords: [...(options.keywords || []), 'AI资讯', 'AI新闻', '人工智能动态', 'AI技术', 'AI行业'],
    ...options
  })
}

/**
 * 为资讯详情页设置SEO
 */
export function useNewsDetailSEO(news: any) {
  return useSEO({
    title: news.title,
    description: news.description || news.summary || news.excerpt,
    keywords: news.tags ? (Array.isArray(news.tags) ? news.tags : [news.tags]) : [],
    ogImage: news.cover_image || news.image,
    articlePublishedTime: news.published_at,
    articleModifiedTime: news.updated_at,
    articleAuthor: news.author,
    articleSection: 'AI资讯',
    articleTags: news.tags ? (Array.isArray(news.tags) ? news.tags : [news.tags]) : []
  })
}

/**
 * 为排行榜页面设置SEO
 */
export function useRankingSEO(options: Partial<SEOOptions> = {}) {
  return useSEO({
    title: options.title || 'AI工具排行榜',
    description: options.description || '基于用户评价和使用数据的权威AI工具排行榜，发现最受欢迎和最实用的AI工具。',
    keywords: [...(options.keywords || []), 'AI工具排行榜', 'AI工具排名', '最佳AI工具', 'AI工具推荐'],
    ...options
  })
}

/**
 * 为工具详情页设置SEO
 */
export function useToolDetailSEO(tool: any) {
  return useSEO({
    title: `${tool.name} - AI工具详情`,
    description: tool.description || tool.summary,
    keywords: tool.tags ? (Array.isArray(tool.tags) ? tool.tags : [tool.tags]) : [],
    ogImage: tool.logo_url || tool.logoUrl || tool.screenshot,
  })
}

/**
 * 为搜索页面设置SEO
 */
export function useSearchSEO(query?: string, type?: 'tools' | 'news') {
  const typeText = type === 'news' ? '资讯' : '工具'
  const title = query ? `"${query}" - AI${typeText}搜索结果` : `AI${typeText}搜索`
  const description = query 
    ? `搜索"${query}"相关的AI${typeText}，找到最适合您需求的AI解决方案。`
    : `搜索AI${typeText}，发现最新最实用的人工智能${typeText}。`
  
  return useSEO({
    title,
    description,
    keywords: query ? [query, `AI${typeText}`, `${query}工具`] : [`AI${typeText}搜索`],
    noIndex: !!query // 搜索结果页面不索引
  })
}

/**
 * 为关于页面设置SEO
 */
export function useAboutSEO() {
  return useSEO({
    title: '关于我们',
    description: `了解${brandConfig.name}的使命、愿景和团队，我们致力于为用户提供最优质的AI工具发现和评测服务。`,
    keywords: ['关于我们', brandConfig.name, 'AI工具平台', '团队介绍']
  })
}

/**
 * 为隐私政策页面设置SEO
 */
export function usePrivacySEO() {
  return useSEO({
    title: '隐私政策',
    description: `${brandConfig.name}隐私政策，了解我们如何收集、使用和保护您的个人信息。`,
    keywords: ['隐私政策', '个人信息保护', '数据安全'],
    noIndex: true // 法律页面通常不需要索引
  })
}

export default {
  useSEO,
  useHomepageSEO,
  useNewsSEO,
  useNewsDetailSEO,
  useRankingSEO,
  useToolDetailSEO,
  useSearchSEO,
  useAboutSEO,
  usePrivacySEO
}