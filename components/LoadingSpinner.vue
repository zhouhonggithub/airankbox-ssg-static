<template>
  <div class="loading-container" :class="containerClass">
    <!-- 圆形旋转加载器 -->
    <div v-if="type === 'spinner'" class="spinner" :class="spinnerClass">
      <div class="spinner-circle"></div>
    </div>

    <!-- 点状加载器 -->
    <div v-else-if="type === 'dots'" class="dots-loader" :class="dotsClass">
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>

    <!-- 脉冲加载器 -->
    <div v-else-if="type === 'pulse'" class="pulse-loader" :class="pulseClass">
      <div class="pulse-circle"></div>
    </div>

    <!-- 条形加载器 -->
    <div v-else-if="type === 'bars'" class="bars-loader" :class="barsClass">
      <div class="bar"></div>
      <div class="bar"></div>
      <div class="bar"></div>
      <div class="bar"></div>
    </div>

    <!-- 波浪加载器 -->
    <div v-else-if="type === 'wave'" class="wave-loader" :class="waveClass">
      <div class="wave-bar"></div>
      <div class="wave-bar"></div>
      <div class="wave-bar"></div>
      <div class="wave-bar"></div>
      <div class="wave-bar"></div>
    </div>

    <!-- 默认圆形加载器 -->
    <div v-else class="simple-spinner" :class="simpleClass"></div>

    <!-- 加载文本 -->
    <div v-if="text" class="loading-text" :class="textClass">
      {{ text }}
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  type?: 'spinner' | 'dots' | 'pulse' | 'bars' | 'wave' | 'simple'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'gray' | 'white'
  text?: string
  center?: boolean
  overlay?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'spinner',
  size: 'md',
  color: 'blue',
  text: '',
  center: false,
  overlay: false
})

// 容器样式类
const containerClass = computed(() => {
  const classes = []
  
  if (props.center) {
    classes.push('loading-center')
  }
  
  if (props.overlay) {
    classes.push('loading-overlay')
  }
  
  return classes
})

// 尺寸映射
const sizeMap = {
  xs: 'w-4 h-4',
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16'
}

// 颜色映射
const colorMap = {
  blue: 'border-blue-500',
  green: 'border-green-500',
  red: 'border-red-500',
  yellow: 'border-yellow-500',
  purple: 'border-purple-500',
  gray: 'border-gray-500',
  white: 'border-white'
}

// 各种加载器的样式类
const spinnerClass = computed(() => [sizeMap[props.size]])
const dotsClass = computed(() => [sizeMap[props.size]])
const pulseClass = computed(() => [sizeMap[props.size]])
const barsClass = computed(() => [sizeMap[props.size]])
const waveClass = computed(() => [sizeMap[props.size]])
const simpleClass = computed(() => [sizeMap[props.size], colorMap[props.color]])

// 文本样式类
const textClass = computed(() => {
  const classes = ['text-gray-600', 'dark:text-gray-400']
  
  switch (props.size) {
    case 'xs':
      classes.push('text-xs')
      break
    case 'sm':
      classes.push('text-sm')
      break
    case 'md':
      classes.push('text-base')
      break
    case 'lg':
      classes.push('text-lg')
      break
    case 'xl':
      classes.push('text-xl')
      break
  }
  
  return classes
})
</script>

<style scoped>
.loading-container {
  @apply flex flex-col items-center justify-center gap-2;
}

.loading-center {
  @apply min-h-[200px];
}

.loading-overlay {
  @apply fixed inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50;
}

/* 圆形旋转加载器 */
.spinner {
  @apply relative;
}

.spinner-circle {
  @apply w-full h-full border-2 border-gray-200 dark:border-gray-700 border-t-blue-500 rounded-full animate-spin;
}

/* 点状加载器 */
.dots-loader {
  @apply flex gap-1;
}

.dot {
  @apply w-2 h-2 bg-blue-500 rounded-full animate-pulse;
  animation-delay: 0s;
}

.dot:nth-child(2) {
  animation-delay: 0.2s;
}

.dot:nth-child(3) {
  animation-delay: 0.4s;
}

/* 脉冲加载器 */
.pulse-loader {
  @apply relative;
}

.pulse-circle {
  @apply w-full h-full bg-blue-500 rounded-full animate-ping;
}

/* 条形加载器 */
.bars-loader {
  @apply flex items-end gap-1;
}

.bar {
  @apply w-1 bg-blue-500 rounded-full animate-pulse;
  height: 100%;
  animation-name: bars-animation;
  animation-duration: 1.2s;
  animation-iteration-count: infinite;
  animation-timing-function: ease-in-out;
}

.bar:nth-child(1) { animation-delay: 0s; }
.bar:nth-child(2) { animation-delay: 0.1s; }
.bar:nth-child(3) { animation-delay: 0.2s; }
.bar:nth-child(4) { animation-delay: 0.3s; }

@keyframes bars-animation {
  0%, 40%, 100% {
    transform: scaleY(0.4);
  }
  20% {
    transform: scaleY(1);
  }
}

/* 波浪加载器 */
.wave-loader {
  @apply flex items-center gap-1;
}

.wave-bar {
  @apply w-1 h-8 bg-blue-500 rounded-full;
  animation: wave-animation 1.2s ease-in-out infinite;
}

.wave-bar:nth-child(1) { animation-delay: 0s; }
.wave-bar:nth-child(2) { animation-delay: 0.1s; }
.wave-bar:nth-child(3) { animation-delay: 0.2s; }
.wave-bar:nth-child(4) { animation-delay: 0.3s; }
.wave-bar:nth-child(5) { animation-delay: 0.4s; }

@keyframes wave-animation {
  0%, 40%, 100% {
    transform: scaleY(0.4);
  }
  20% {
    transform: scaleY(1);
  }
}

/* 简单加载器 */
.simple-spinner {
  @apply rounded-full border-2 border-gray-200 dark:border-gray-700 animate-spin;
  border-top-color: currentColor;
}

/* 加载文本 */
.loading-text {
  @apply mt-2 font-medium;
}

/* 尺寸变体 */
.w-4.h-4 + .loading-text { @apply text-xs; }
.w-6.h-6 + .loading-text { @apply text-sm; }
.w-8.h-8 + .loading-text { @apply text-base; }
.w-12.h-12 + .loading-text { @apply text-lg; }
.w-16.h-16 + .loading-text { @apply text-xl; }

/* 颜色变体 */
.border-blue-500 { border-top-color: #3b82f6; }
.border-green-500 { border-top-color: #10b981; }
.border-red-500 { border-top-color: #ef4444; }
.border-yellow-500 { border-top-color: #f59e0b; }
.border-purple-500 { border-top-color: #8b5cf6; }
.border-gray-500 { border-top-color: #6b7280; }
.border-white { border-top-color: #ffffff; }
</style>
