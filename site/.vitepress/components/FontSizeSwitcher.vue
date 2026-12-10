<script setup lang="ts">
import { onMounted, ref } from 'vue'

const LEVELS = [
  { key: 's', label: '小' },
  { key: 'm', label: '较小' },
  { key: 'l', label: '标准' },
  { key: 'xl', label: '较大' },
  { key: 'xxl', label: '大' },
]

const index = ref(2)

onMounted(() => {
  const saved = localStorage.getItem('wb-font-size')
  const i = LEVELS.findIndex((l) => l.key === saved)
  if (i >= 0) index.value = i
})

function step(delta: number) {
  index.value = Math.max(0, Math.min(LEVELS.length - 1, index.value + delta))
  const key = LEVELS[index.value].key
  document.documentElement.setAttribute('data-font-size', key)
  localStorage.setItem('wb-font-size', key)
}
</script>

<template>
  <div class="wb-font-switcher" :title="`正文字号：${LEVELS[index].label}（五档，整页缩放）`">
    <button type="button" aria-label="缩小字号" :disabled="index === 0" @click="step(-1)">A−</button>
    <button type="button" aria-label="放大字号" :disabled="index === LEVELS.length - 1" @click="step(1)">A+</button>
  </div>
</template>

<style scoped>
button:disabled {
  opacity: 0.35;
  cursor: default;
}
</style>
