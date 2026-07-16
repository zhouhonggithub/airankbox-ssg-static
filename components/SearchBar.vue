<template>
  <div class="search-container" :class="{ 'search-minimal': variant === 'minimal' }">
    <div class="relative w-full">
      <div class="relative">
        

      

        <!-- 搜索输入框 -->
        <input
          v-model="searchQuery"
          type="text"
          :placeholder="placeholder"
          class="search-input"
          :class="{ 'dark-input': darkInput }"
          @keyup.enter="handleSearch"
          @input="handleInput"

        />

        <!-- 搜索按钮 (仅在primary模式下显示) -->
        <button 
          v-if="variant === 'primary'" 
          @click="handleSearch" 
          class="search-btn"
          
          type="button"
        >
          <svg class="search-icon h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>

        <!-- 清除按钮 -->
        <button
          v-if="searchQuery && showClearButton"
          @click="clearSearch"
          class="clear-btn"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- 搜索建议下拉框 -->
      <div 
        v-if="showSuggestions && suggestions.length > 0" 
        class="suggestions-dropdown"
      >
        <div
          v-for="(suggestion, index) in suggestions"
          :key="index"
          class="suggestion-item"
          @click="selectSuggestion(suggestion)"
        >
          <svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span>{{ suggestion }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  placeholder?: string
  variant?: 'primary' | 'minimal'
  darkInput?: boolean
  useKeywordPage?: boolean
  showClearButton?: boolean
  enableSuggestions?: boolean
  modelValue?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '搜索AI工具...',
  variant: 'primary',
  darkInput: false,
  useKeywordPage: false,
  showClearButton: true,
  enableSuggestions: false,
  modelValue: ''
})

const emit = defineEmits<{
  search: [query: string]
  'update:modelValue': [value: string]
  input: [query: string]
  clear: []
}>()

// 搜索关键词
const searchQuery = ref(props.modelValue)
const showSuggestions = ref(false)
const suggestions = ref<string[]>([])

// 监听modelValue变化
watch(() => props.modelValue, (newVal) => {
  searchQuery.value = newVal
})

// 监听搜索词变化
watch(searchQuery, (newVal) => {
  emit('update:modelValue', newVal)
  
  if (props.enableSuggestions && newVal.trim()) {
    // 这里可以调用API获取搜索建议
    // fetchSuggestions(newVal)
  } else {
    showSuggestions.value = false
  }
})

// 搜索函数
const handleSearch = () => {
  if (!searchQuery.value.trim()) return

  if (props.useKeywordPage) {
    // 跳转到关键词聚合页面
    navigateTo({
      path: `/search/${encodeURIComponent(searchQuery.value.trim())}`
    })
  } else {
    // 发出搜索事件
    emit('search', searchQuery.value.trim())
  }
  
  showSuggestions.value = false
}

// 输入处理
const handleInput = () => {
  emit('input', searchQuery.value)
}

// 清除搜索
const clearSearch = () => {
  searchQuery.value = ''
  showSuggestions.value = false
  emit('clear')
}

// 选择建议
const selectSuggestion = (suggestion: string) => {
  searchQuery.value = suggestion
  showSuggestions.value = false
  handleSearch()
}

// 获取搜索建议 (示例)
const fetchSuggestions = async (query: string) => {
  try {
    // 这里调用实际的API
    // const response = await $fetch(`/api/search/suggestions?q=${encodeURIComponent(query)}`)
    // suggestions.value = response.suggestions || []
    
    // 示例数据
    suggestions.value = [
      `${query} 工具`,
      `${query} 应用`,
      `${query} 软件`,
    ].slice(0, 5)
    
    showSuggestions.value = suggestions.value.length > 0
  } catch (error) {
    console.error('获取搜索建议失败:', error)
    showSuggestions.value = false
  }
}

// 点击外部关闭建议
onMounted(() => {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    if (!target.closest('.search-container')) {
      showSuggestions.value = false
    }
  })
})
</script>

<style scoped>
.search-container {
  @apply w-full max-w-2xl transition-all relative rounded-2xl;
  
}

.search-minimal {
  @apply max-w-full;
}

.search-input {
  @apply w-full pl-6 pr-4 py-5 rounded-xl text-gray-700 dark:text-gray-200
  bg-white dark:bg-gray-800/50 border focus:outline-none focus:ring-0
  text-lg transition-all duration-300 
  placeholder-gray-400 dark:placeholder-gray-500;
  backdrop-filter: blur(10px);
  box-shadow: none;
  height: 50px;
  position: relative;
  z-index: 1;
}

.search-input:hover {
  @apply border-blue-500 dark:border-blue-400;
}

.search-input:focus {
  @apply bg-white  dark:bg-gray-700/50 rounded-xl border-blue-500 dark:border-blue-400;
  box-shadow: none;
  outline: none !important;
}

.search-input.dark-input {
  @apply text-white bg-white/10 placeholder-white/50 border border-white/20;
  backdrop-filter: blur(20px);
  box-shadow: none;
}

.search-input.dark-input:hover {
  @apply border-white/30;
}

.search-input.dark-input:focus {
  @apply bg-white/15 rounded-2xl border-blue-400;
  box-shadow: none;
  outline: none;
}

.search-btn {
  @apply bg-blue-500 hover:bg-blue-600 text-white rounded-xl
  transition-all duration-200 flex items-center justify-center border-0
  disabled:opacity-50 disabled:cursor-not-allowed;
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);
  position: absolute;
  top: 50%;
  right: 6px;
  transform: translateY(-50%);
  width: 42px;
  height: 42px;
  z-index: 10;
}

.search-btn:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
  transform: translateY(-50%) scale(1.05);
}

.search-btn:active:not(:disabled) {
  transform: translateY(-50%) scale(0.95);
}

.clear-btn {
  @apply text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-2 rounded-full
  transition-colors duration-200;
  position: absolute;
  top: 50%;
  right: 68px;
  transform: translateY(-50%);
}

/* 当搜索框在primary模式时，为按钮留出空间 */
.search-container:not(.search-minimal) .search-input {
  @apply pr-16;
}

.search-container:not(.search-minimal) .clear-btn {
  right: 54px;
}

.search-minimal .clear-btn {
  right: 16px;
}

/* 确保搜索图标可见 */
.search-icon {
  pointer-events: none;
  z-index: 10;
  position: relative;
}

/* 搜索建议样式 */
.suggestions-dropdown {
  @apply absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 
  rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 
  max-h-60 overflow-y-auto z-50;
}

.suggestion-item {
  @apply flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 
  cursor-pointer transition-colors duration-200 border-b border-gray-100 dark:border-gray-700 last:border-b-0;
}

.suggestion-item:first-child {
  @apply rounded-t-xl;
}

.suggestion-item:last-child {
  @apply rounded-b-xl;
}
</style>
