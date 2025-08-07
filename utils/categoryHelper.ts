// 分类映射工具函数

// 主要分类映射
const mainCategoryMap: Record<string, string> = {
  'ai_writing': 'AI写作工具',
  'ai_image': 'AI图像工具', 
  'ai_video': 'AI视频工具',
  'ai_chat': 'AI聊天对话',
  'ai_coding': 'AI开发编程',
  'ai_design': 'AI设计工具',
  'ai_office': 'AI办公工具',
  'ai_music': 'AI音频音乐',
  'ai_model': 'AI大模型',
  'ai_learning': 'AI学习教育',
  'development': '开发工具',
  'overall': '通用机器人'
}

// 子分类映射
const subCategoryMap: Record<string, string> = {
  // AI写作子分类
  'ai_paper_writing': 'AI论文写作',
  'ai_official_writing': 'AI公文写作', 
  'ai_novel_writing': 'AI小说写作',
  'ai_professional_writing': 'AI专业写作',
  'ai_content_detection': 'AI内容检测',
  
  // AI图像子分类
  'ai_image_generation': 'AI图像生成',
  'ai_image_processing': 'AI图像处理',
  'ai_background_removal': 'AI背景移除',
  'ai_image_upscaling': 'AI图片放大',
  'ai_image_optimization': 'AI图片优化',
  'ai_object_removal': 'AI物体抹除',
  
  // AI视频子分类
  'ai_video_generation': 'AI视频生成',
  'ai_video_editing': 'AI视频编辑',
  'ai_animation_generation': 'AI动画生成',
  'ai_digital_human': 'AI数字人',
  
  // AI聊天子分类
  'general_chatbot': '通用聊天机器人',
  'role_playing_chat': '扮演对话',
  'ai_translation': 'AI语言翻译',
  'ai_search_engine': 'AI搜索引擎',
  
  // AI办公子分类
  'ai_ppt_generation': 'AI PPT生成',
  'ai_document_tools': 'AI文档工具',
  'ai_mind_mapping': 'AI思维导图',
  'ai_meeting_assistant': 'AI会议助手',
  'ai_spreadsheet_tools': 'AI表格工具',
  
  // AI设计子分类
  'ai_logo_design': 'AI LOGO设计',
  'ai_space_design': 'AI空间设计',
  '3d_content_generation': '3D内容生成',
  
  // AI编程子分类
  'ai_programming_software': 'AI编程软件',
  'ai_tool_plugins': 'AI工具插件',
  'ai_dev_platform': 'AI开发平台',
  
  // AI音频子分类
  'ai_music_creation': 'AI音乐创作',
  'ai_audio_processing': 'AI音频处理',
  
  // AI模型子分类
  'international_models': '国际模型',
  'domestic_models': '国内模型',
  
  // AI学习子分类
  'learning_path_generation': '学习路线生成',
  'knowledge_assistant': '知识助手',
  'academic_research_assistant': '学术研究辅助'
}

/**
 * 根据分类代码获取中文名称
 * @param categoryCode 分类代码
 * @returns 中文分类名称
 */
export function getCategoryName(categoryCode?: string): string {
  if (!categoryCode) return '未分类'
  
  // 先查找主分类
  if (mainCategoryMap[categoryCode]) {
    return mainCategoryMap[categoryCode]
  }
  
  // 再查找子分类
  if (subCategoryMap[categoryCode]) {
    return subCategoryMap[categoryCode]
  }
  
  // 如果都没找到，返回原始代码（首字母大写）
  return categoryCode.split('_').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  ).join(' ')
}

/**
 * 获取所有主分类
 * @returns 主分类列表
 */
export function getMainCategories() {
  return Object.entries(mainCategoryMap).map(([code, name]) => ({
    code,
    name
  }))
}

/**
 * 获取所有子分类
 * @returns 子分类列表
 */
export function getSubCategories() {
  return Object.entries(subCategoryMap).map(([code, name]) => ({
    code, 
    name
  }))
}

/**
 * 获取所有分类（主分类+子分类）
 * @returns 所有分类列表
 */
export function getAllCategories() {
  return [
    ...getMainCategories(),
    ...getSubCategories()
  ]
}