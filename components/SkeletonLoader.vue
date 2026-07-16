<template>
  <div
    :class="[
      'skeleton-loader',
      {
        'rounded': rounded,
        'rounded-lg': roundedLg,
        'rounded-full': roundedFull
      },
      className
    ]"
    :style="{ width: computedWidth, height: computedHeight }"
  ></div>
</template>

<script setup lang="ts">
interface Props {
  width?: string | number
  height?: string | number
  rounded?: boolean
  roundedLg?: boolean
  roundedFull?: boolean
  className?: string
  animate?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  width: '100%',
  height: '1rem',
  rounded: false,
  roundedLg: false,
  roundedFull: false,
  className: '',
  animate: true
})

const computedWidth = computed(() => {
  return typeof props.width === 'number' ? `${props.width}px` : props.width
})

const computedHeight = computed(() => {
  return typeof props.height === 'number' ? `${props.height}px` : props.height
})
</script>

<style scoped>
@keyframes shimmer {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
}

.skeleton-loader {
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e0e0e0 50%,
    #f0f0f0 75%
  );
  background-size: 200px 100%;
  animation: shimmer 1.5s ease-in-out infinite;
  /* 性能优化 */
  will-change: background-position;
  transform: translateZ(0);
  backface-visibility: hidden;
  /* 减少重绘 */
  contain: layout style paint;
}

.dark .skeleton-loader {
  background: linear-gradient(
    90deg,
    #374151 25%,
    #4b5563 50%,
    #374151 75%
  );
  background-size: 200px 100%;
}

/* 当用户偏好减少动画时，禁用动画 */
@media (prefers-reduced-motion: reduce) {
  .skeleton-loader {
    animation: none;
    background: #f0f0f0;
  }
  
  .dark .skeleton-loader {
    background: #374151;
  }
}

.rounded {
  border-radius: 0.25rem;
}

.rounded-lg {
  border-radius: 0.5rem;
}

.rounded-full {
  border-radius: 9999px;
}

/* 渐入效果 */
.skeleton-loader {
  opacity: 0;
  animation: shimmer 1.5s ease-in-out infinite, fadeIn 0.3s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>