<script setup lang="ts">
import { onMounted, onUnmounted, ref, nextTick, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const width = ref(0)

function update() {
  const doc = document.documentElement
  const range = doc.scrollHeight - window.innerHeight
  width.value = range > 0 ? Math.min(100, Math.max(0, (window.scrollY / range) * 100)) : 0
}

let frame = 0
function onScroll() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(update)
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

watch(
  () => route.path,
  () => nextTick(update),
)

onUnmounted(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <div class="wb-progress" :style="{ width: width + '%' }" aria-hidden="true" />
</template>
