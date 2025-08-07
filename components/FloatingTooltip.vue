<template>
  <div ref="referenceRef" @mouseenter="show" @mouseleave="hide">
    <slot />
  </div>
  
  <ClientOnly>
    <Teleport to="body">
      <div
        v-if="isVisible"
        ref="floatingRef"
        :style="{
          position: strategy,
          top: `${y ?? 0}px`,
          left: `${x ?? 0}px`,
          zIndex: 9999,
          maxWidth: maxWidth
        }"
        class="clean-tooltip"
      >
        <!-- 箭头 -->
        <div
          v-if="middlewareData.arrow"
          ref="arrowRef"
          :style="{
            position: 'absolute',
            left: middlewareData.arrow.x != null ? `${middlewareData.arrow.x}px` : '',
            top: middlewareData.arrow.y != null ? `${middlewareData.arrow.y}px` : '',
            [staticSide]: '-4px'
          }"
          class="floating-arrow"
        />
        
        <!-- 内容 -->
        <div class="clean-content">
          {{ content }}
        </div>
      </div>
    </Teleport>
  </ClientOnly>
</template>

<script setup lang="ts">
import { useFloating, autoUpdate, offset, flip, shift, arrow, type Placement } from '@floating-ui/vue'

interface Props {
  content: string
  placement?: Placement
  maxWidth?: string
  delay?: number
}

const props = withDefaults(defineProps<Props>(), {
  placement: 'top',
  maxWidth: '280px',
  delay: 300
})

const isVisible = ref(false)
const referenceRef = ref<HTMLElement>()
const floatingRef = ref<HTMLElement>()
const arrowRef = ref<HTMLElement>()

let showTimer: NodeJS.Timeout | undefined
let hideTimer: NodeJS.Timeout | undefined

const { floatingStyles, placement, middlewareData, x, y, strategy } = useFloating(
  referenceRef,
  floatingRef,
  {
    placement: props.placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(8),
      flip(),
      shift({ padding: 10 }),
      arrow({ element: arrowRef, padding: 8 })
    ]
  }
)

// 计算箭头的静态边（用于定位箭头在提示框的哪一边）
const staticSide = computed(() => {
  const side = placement.value.split('-')[0]
  return {
    top: 'bottom',
    right: 'left', 
    bottom: 'top',
    left: 'right'
  }[side]
})

const show = () => {
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = undefined
  }
  
  showTimer = setTimeout(() => {
    isVisible.value = true
  }, props.delay)
}

const hide = () => {
  if (showTimer) {
    clearTimeout(showTimer)
    showTimer = undefined
  }
  
  hideTimer = setTimeout(() => {
    isVisible.value = false
  }, 100)
}

onUnmounted(() => {
  if (showTimer) clearTimeout(showTimer)
  if (hideTimer) clearTimeout(hideTimer)
})
</script>

<style scoped>
.clean-tooltip {
  animation: fadeIn 0.2s ease-out;
  pointer-events: none;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.clean-content {
  background-color: rgba(17, 24, 39, 0.95);
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 13px;
  line-height: 1.4;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(75, 85, 99, 0.3);
  word-wrap: break-word;
  max-height: 150px;
  overflow-y: auto;
}

.dark .clean-content {
  background-color: rgba(243, 244, 246, 0.95);
  color: rgb(17, 24, 39);
  border-color: rgba(156, 163, 175, 0.3);
}

.floating-arrow {
  width: 8px;
  height: 8px;
  background: rgba(17, 24, 39, 0.95);
  transform: rotate(45deg);
  border: 1px solid rgba(75, 85, 99, 0.3);
}

.dark .floating-arrow {
  background: rgba(243, 244, 246, 0.95);
  border-color: rgba(156, 163, 175, 0.3);
}

/* 滚动条 */
.clean-content::-webkit-scrollbar {
  width: 3px;
}

.clean-content::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 3px;
}

.clean-content::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

.clean-content::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
</style>