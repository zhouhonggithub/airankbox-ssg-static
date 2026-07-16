<template>
  <div 
    class="floating-scroll-container"
    :style="{
      position: 'sticky',
      top: `${topOffset}px`,
      zIndex: '20'
    }"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  /** 顶部偏移量 */
  topOffset?: number
}

const props = withDefaults(defineProps<Props>(), {
  topOffset: 20
})
</script>

<style scoped>
.floating-scroll-container {
  /* CSS sticky positioning - 简单可靠 */
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  background: white;
  border: 1px solid rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease-in-out;
}

.dark .floating-scroll-container {
  background: rgb(31, 41, 55); /* gray-800 */
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

/* 在小屏移动端禁用sticky效果 */
@media (max-width: 768px) {
  .floating-scroll-container {
    position: relative !important;
    top: auto !important;
    box-shadow: none;
    background: transparent;
    border: none;
  }
}
</style>