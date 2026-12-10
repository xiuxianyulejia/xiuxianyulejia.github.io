<script setup lang="ts">
defineProps<{ title: string; kind?: 'note' | 'evidence' | 'warning' }>()
</script>

<template>
  <aside class="wb-info" :class="`wb-info--${kind ?? 'note'}`">
    <div class="wb-info__title">{{ title }}</div>
    <div class="wb-info__body"><slot /></div>
  </aside>
</template>

<style scoped>
.wb-info {
  margin: 22px 0;
  border: 1px solid var(--vp-c-border);
  border-left: 3px solid var(--vp-c-brand-1);
  background: var(--vp-c-bg-elv);
}
.wb-info--evidence { border-left-color: #2c7d5b; }
.wb-info--warning { border-left-color: #a4463c; }
.wb-info__title {
  padding: 9px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
}
.wb-info--evidence .wb-info__title { color: #2c7d5b; }
.wb-info--warning .wb-info__title { color: #a4463c; }
.wb-info__body {
  padding: 14px 16px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.7;
}
.wb-info__body > :first-child { margin-top: 0; }
.wb-info__body > :last-child { margin-bottom: 0; }
</style>
