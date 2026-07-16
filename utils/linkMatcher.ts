/**
 * 内链匹配工具
 * 用于在工具详情页面内容中自动添加本站工具的内部链接
 */

// 工具名称和ID的映射接口
interface ToolLink {
  id: string
  name: string
  aliases?: string[] // 别名
}

// 内链配置
export class LinkMatcher {
  private toolLinks: ToolLink[] = []
  
  constructor() {
    // 初始化常见工具名称映射
    this.initializeCommonTools()
  }
  
  /**
   * 初始化常见工具名称映射
   */
  private initializeCommonTools() {
    this.toolLinks = [
      // AI写作工具
      { id: 'chatgpt', name: 'ChatGPT', aliases: ['GPT', 'OpenAI ChatGPT', 'Chat GPT'] },
      { id: 'claude', name: 'Claude', aliases: ['Claude AI', 'Anthropic Claude'] },
      { id: 'wenxin', name: '文心一言', aliases: ['百度文心', '文心', 'ERNIE Bot'] },
      { id: 'tongyi', name: '通义千问', aliases: ['阿里通义', '千问', 'Qwen'] },
      { id: 'spark', name: '讯飞星火', aliases: ['星火认知', '科大讯飞', 'Spark'] },
      { id: 'kimi', name: 'Kimi', aliases: ['Kimi Chat', '月之暗面'] },
      { id: 'doubao', name: '豆包', aliases: ['字节豆包', 'ByteDance 豆包'] },
      
      // AI绘图工具
      { id: 'midjourney', name: 'Midjourney', aliases: ['MJ', 'Mid Journey'] },
      { id: 'dalle', name: 'DALL-E', aliases: ['DALL-E 2', 'DALL-E 3', 'OpenAI DALL-E'] },
      { id: 'stable-diffusion', name: 'Stable Diffusion', aliases: ['SD', 'StableDiffusion'] },
      { id: 'leonardo', name: 'Leonardo AI', aliases: ['Leonardo.ai'] },
      { id: 'firefly', name: 'Adobe Firefly', aliases: ['Firefly', 'Adobe AI'] },
      
      // AI编程工具
      { id: 'github-copilot', name: 'GitHub Copilot', aliases: ['Copilot', '微软 Copilot'] },
      { id: 'cursor', name: 'Cursor', aliases: ['Cursor IDE'] },
      { id: 'codeium', name: 'Codeium', aliases: ['Codeium AI'] },
      { id: 'tabnine', name: 'Tabnine', aliases: ['TabNine'] },
      { id: 'codegeex', name: 'CodeGeeX', aliases: ['智谱 CodeGeeX'] },
      
      // AI音视频工具
      { id: 'elevenlabs', name: 'ElevenLabs', aliases: ['Eleven Labs', '11Labs'] },
      { id: 'runway', name: 'Runway', aliases: ['Runway ML', 'RunwayML'] },
      { id: 'synthesia', name: 'Synthesia', aliases: ['Synthesia AI'] },
      { id: 'murf', name: 'Murf', aliases: ['Murf AI'] },
      
      // 效率工具
      { id: 'notion', name: 'Notion AI', aliases: ['Notion', 'NotionAI'] },
      { id: 'gamma', name: 'Gamma', aliases: ['Gamma App'] },
      { id: 'beautiful-ai', name: 'Beautiful.AI', aliases: ['Beautiful AI', 'BeautifulAI'] },
      { id: 'jasper', name: 'Jasper', aliases: ['Jasper AI', 'JasperAI'] },
      
      // 搜索和问答
      { id: 'perplexity', name: 'Perplexity', aliases: ['Perplexity AI', 'PerplexityAI'] },
      { id: 'you-com', name: 'You.com', aliases: ['You AI', 'YouChat'] },
      { id: 'phind', name: 'Phind', aliases: ['Phind AI'] }
    ]
  }
  
  /**
   * 更新工具链接数据
   * @param tools 工具数据数组
   */
  updateToolLinks(tools: any[]) {
    // 从工具数据中提取链接信息
    const dynamicLinks: ToolLink[] = tools.map(tool => ({
      id: tool.id || tool.identifier || tool.slug,
      name: tool.name,
      aliases: tool.aliases || []
    })).filter(link => link.id && link.name)
    
    // 🔧 修复：动态链接优先，并且按名称匹配覆盖静态配置
    // 先移除静态配置中与动态数据名称相同的工具
    const filteredStaticLinks = this.toolLinks.filter(staticLink => 
      !dynamicLinks.some(dynamicLink => 
        dynamicLink.name.toLowerCase() === staticLink.name.toLowerCase() ||
        dynamicLink.id === staticLink.id
      )
    )
    
    // 合并动态链接和过滤后的静态链接
    this.toolLinks = [...dynamicLinks, ...filteredStaticLinks]
    
    console.log(`LinkMatcher: 更新工具链接数据，动态工具=${dynamicLinks.length}个，静态工具=${filteredStaticLinks.length}个`)
  }
  
  /**
   * 处理内容，添加内部链接
   * @param content HTML内容
   * @param currentToolId 当前工具ID，避免自链接
   * @returns 处理后的HTML内容
   */
  processContent(content: string, currentToolId?: string): string {
    if (!content || typeof content !== 'string') {
      return content
    }
    
    let processedContent = content
    
    // 过滤掉当前工具，避免自链接（支持多种ID格式匹配）
    const availableTools = this.toolLinks.filter(tool => {
      if (!currentToolId) return true
      
      // 完全匹配
      if (tool.id === currentToolId) return false
      
      // 检查别名中是否包含当前工具ID
      if (tool.aliases && tool.aliases.some(alias => 
        alias.toLowerCase() === currentToolId.toLowerCase()
      )) {
        return false
      }
      
      // 🔧 修复：检查工具名称是否与当前工具匹配（避免自链接）
      // 通过工具名称匹配来避免自链接，比如当前是 com_kimi_com，工具名是 Kimi
      if (tool.name.toLowerCase() === 'kimi' && currentToolId.toLowerCase().includes('kimi')) {
        return false
      }
      if (tool.name.toLowerCase() === 'chatgpt' && currentToolId.toLowerCase().includes('chatgpt')) {
        return false
      }
      if (tool.name.toLowerCase() === 'claude' && currentToolId.toLowerCase().includes('claude')) {
        return false
      }
      // 通用匹配：如果工具名称包含在当前工具ID中，则跳过
      if (currentToolId.toLowerCase().includes(tool.name.toLowerCase().replace(/[^a-z0-9]/g, ''))) {
        return false
      }
      
      return true
    })
    
    console.log(`LinkMatcher: 当前工具ID=${currentToolId}, 过滤后可用工具数=${availableTools.length}`)
    
    // 按名称长度排序，确保长名称优先匹配
    const sortedTools = availableTools.sort((a, b) => {
      const aMaxLength = Math.max(a.name.length, ...(a.aliases || []).map(alias => alias.length))
      const bMaxLength = Math.max(b.name.length, ...(b.aliases || []).map(alias => alias.length))
      return bMaxLength - aMaxLength
    })
    
    // 为每个工具添加链接
    for (const tool of sortedTools) {
      const patterns = [tool.name, ...(tool.aliases || [])]
      
      for (const pattern of patterns) {
        if (pattern.length < 2) continue // 忽略太短的模式
        
        // 创建正则表达式，确保完整词匹配
        const regex = new RegExp(
          `(?<!<[^>]*?)\\b(${this.escapeRegExp(pattern)})\\b(?![^<]*?>)`,
          'gi'
        )
        
        // 检查是否已经是链接
        const linkRegex = new RegExp(`<a[^>]*>${this.escapeRegExp(pattern)}</a>`, 'gi')
        if (linkRegex.test(processedContent)) {
          continue // 已经是链接，跳过
        }
        
        // 替换为链接（最多替换一次，避免过度链接）
        let hasReplaced = false
        processedContent = processedContent.replace(regex, (match, p1) => {
          if (hasReplaced) return match // 只替换第一次匹配
          hasReplaced = true
          
          // 🔧 修复：使用实际的工具ID生成正确的URL
          // 需要从动态工具数据中查找真实的工具ID
          const actualToolId = this.findActualToolId(tool.name)
          const toolUrl = actualToolId || tool.id
          
          console.log(`LinkMatcher: 为 "${p1}" 添加链接到 /tools/${toolUrl}`)
          return `<a href="/tools/${toolUrl}" target="_blank" rel="noopener noreferrer" class="internal-link text-blue-600 hover:text-blue-800 underline">${p1}</a>`
        })
        
        // 如果已经替换了，跳出模式循环
        if (hasReplaced) break
      }
    }
    
    return processedContent
  }
  
  /**
   * 🔧 新增：查找工具的实际ID
   * @param toolName 工具名称
   * @returns 实际的工具ID
   */
  private findActualToolId(toolName: string): string | null {
    // 从动态工具数据中查找匹配的工具
    const dynamicTool = this.toolLinks.find(tool => 
      tool.name.toLowerCase() === toolName.toLowerCase() && 
      tool.id !== toolName.toLowerCase() // 确保不是静态配置的简化ID
    )
    
    return dynamicTool ? dynamicTool.id : null
  }
  
  /**
   * 转义正则表达式特殊字符
   * @param string 要转义的字符串
   * @returns 转义后的字符串
   */
  private escapeRegExp(string: string): string {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }
  
  /**
   * 从文本内容中提取可能的工具名称
   * @param content 文本内容
   * @returns 提取到的工具名称数组
   */
  extractToolMentions(content: string): string[] {
    const mentions: Set<string> = new Set()
    
    for (const tool of this.toolLinks) {
      const patterns = [tool.name, ...(tool.aliases || [])]
      
      for (const pattern of patterns) {
        const regex = new RegExp(`\\b${this.escapeRegExp(pattern)}\\b`, 'gi')
        if (regex.test(content)) {
          mentions.add(tool.name)
          break
        }
      }
    }
    
    return Array.from(mentions)
  }
  
  /**
   * 获取相关工具推荐
   * @param content 内容文本
   * @param currentToolId 当前工具ID
   * @param limit 返回数量限制
   * @returns 相关工具数组
   */
  getRelatedTools(content: string, currentToolId?: string, limit: number = 5): ToolLink[] {
    const mentions = this.extractToolMentions(content)
    const relatedTools = this.toolLinks.filter(tool => 
      tool.id !== currentToolId && mentions.includes(tool.name)
    )
    
    return relatedTools.slice(0, limit)
  }
}

// 创建全局实例
export const linkMatcher = new LinkMatcher()

// 导出处理函数，便于在组件中使用
export function processContentWithLinks(content: string, currentToolId?: string): string {
  return linkMatcher.processContent(content, currentToolId)
}

// 工具提取函数
export function extractToolMentions(content: string): string[] {
  return linkMatcher.extractToolMentions(content)
}

// 相关工具推荐函数
export function getRelatedTools(content: string, currentToolId?: string, limit?: number): ToolLink[] {
  return linkMatcher.getRelatedTools(content, currentToolId, limit)
}

// 更新工具数据函数
export function updateToolLinksData(tools: any[]) {
  linkMatcher.updateToolLinks(tools)
}

export default linkMatcher