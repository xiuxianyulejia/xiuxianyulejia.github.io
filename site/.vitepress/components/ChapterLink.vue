<script setup lang="ts">
defineProps<{ href: string; label?: string; dir?: 'prev' | 'next' }>()
</script>

<template>
  <a class="wb-chapterlink" :class="`wb-chapterlink--${dir ?? 'next'}`" :href="href">
    <span class="wb-chapterlink__label">{{ label ?? (dir === 'prev' ? '上一章' : '下一章') }}</span>
    <span class="wb-chapterlink__text"><slot /></span>
  </a>
</template>

<style scoped>
.wb-chapterlink {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 3px;
  color: inherit;
  text-decoration: none;
}
.wb-chapterlink:hover { border-color: var(--vp-c-brand-1); background: var(--vp-c-bg-soft); }
.wb-chapterlink__label {
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
}
.wb-chapterlink__text { color: var(--vp-c-brand-1); font-size: 14px; }
.wb-chapterlink--prev { align-items: flex-start; }
.wb-chapterlink--next { align-items: flex-end; text-align: right; }
</style>
