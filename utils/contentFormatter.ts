// 内容格式化工具 - 使用专业的开源库处理 Markdown 和 HTML
import { marked } from 'marked'
import DOMPurify from 'dompurify'

// 基本的 marked 配置 - 不使用自定义渲染器
marked.setOptions({
  headerIds: false,
  mangle: false,
  breaks: true,
  gfm: true,
  sanitize: false
})

/**
 * 简化的内容格式化器 - 只支持 Markdown 格式
 * @param content 原始内容
 * @param contentType 内容类型提示 ('html' | 'markdown' | 'auto')
 * @returns 格式化后的 HTML 字符串
 */
export function formatContent(content: any, contentType: 'html' | 'markdown' | 'auto' = 'auto'): string {
  // 处理null、undefined或空值
  if (!content) {
    return ''
  }

  // 处理意外的对象类型
  if (typeof content !== 'string') {
    // 如果是对象，尝试提取字符串内容
    if (typeof content === 'object' && content !== null) {
      if (content.content && typeof content.content === 'string') {
        content = content.content
      } else if (content.data && typeof content.data === 'string') {
        content = content.data
      } else if (content.text && typeof content.text === 'string') {
        content = content.text
      } else {
        return '<p>内容格式错误：无法显示内容</p>'
      }
    } else {
      content = String(content)
    }
  }

  // 确保content现在是字符串
  if (typeof content !== 'string') {
    return '<p>内容格式错误：数据类型无效</p>'
  }

  let processedContent = content.trim()

  // 自动检测内容类型
  if (contentType === 'auto') {
    const hasMarkdownSyntax = /^#{1,6}\s|^\*\*.*\*\*|\*.*\*|\[.*\]\(.*\)|```/.test(processedContent)
    contentType = hasMarkdownSyntax ? 'markdown' : 'markdown' // 默认都当作 markdown 处理
  }

  let formattedContent: string

  if (contentType === 'html') {
    // 对于 HTML 内容，只做基本的清理，不添加样式
    formattedContent = processedContent
      .replace(/&ldquo;/g, '"').replace(/&rdquo;/g, '"')
      .replace(/&lsquo;/g, "'").replace(/&rsquo;/g, "'")
      .replace(/&mdash;/g, '—').replace(/&ndash;/g, '–')
      .replace(/&nbsp;/g, ' ').replace(/&hellip;/g, '…')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  } else {
    // Markdown 内容处理 - 使用简化的 marked 配置
    try {
      // 重置 marked 为默认配置，移除自定义渲染器
      marked.setOptions({
        headerIds: false,
        mangle: false,
        breaks: true,
        gfm: true,
        sanitize: false
      })

      const markedResult = marked(processedContent)
      
      if (markedResult instanceof Promise) {
        // 降级处理
        formattedContent = processedContent.replace(/\n/g, '<br>')
      } else if (typeof markedResult === 'string') {
        formattedContent = markedResult
      } else {
        formattedContent = processedContent.replace(/\n/g, '<br>')
      }
    } catch (error) {
      console.error('Markdown 解析失败:', error)
      // 降级到简单的文本处理
      formattedContent = processedContent.replace(/\n/g, '<br>')
    }
  }

  // 基本的安全清理 - 只在浏览器环境中使用 DOMPurify
  try {
    if (typeof window !== 'undefined' && typeof DOMPurify !== 'undefined') {
      const cleanOptions = {
        ALLOWED_TAGS: [
          'p', 'br', 'strong', 'em', 'u', 's', 'mark',
          'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
          'ul', 'ol', 'li', 'dl', 'dt', 'dd',
          'blockquote', 'pre', 'code',
          'a', 'img', 'figure', 'figcaption',
          'table', 'thead', 'tbody', 'tr', 'th', 'td',
          'div', 'span'
        ],
        ALLOWED_ATTR: [
          'href', 'title', 'alt', 'src',
          'target', 'rel', 'loading'
        ],
        ALLOW_DATA_ATTR: false,
        KEEP_CONTENT: true
      }

      const sanitizedResult = DOMPurify.sanitize(formattedContent, cleanOptions)
      if (typeof sanitizedResult === 'string') {
        formattedContent = sanitizedResult
      }
    }
  } catch (error) {
    console.warn('DOMPurify 清理失败，使用原始内容:', error)
  }

  return typeof formattedContent === 'string' ? formattedContent : '[内容格式化失败]'
}

/**
 * 格式化摘要内容
 * @param summary 摘要文本
 * @returns 格式化后的摘要
 */
export function formatSummary(summary: string): string {
  if (!summary) return ''
  
  return summary
    .trim()
    .replace(/\n+/g, ' ') // 多行合并为单行
    .replace(/\s+/g, ' ') // 多个空格合并为单个
    .substring(0, 200) + (summary.length > 200 ? '...' : '')
}