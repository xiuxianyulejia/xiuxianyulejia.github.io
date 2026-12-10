<script setup lang="ts">
defineProps<{ title?: string }>()
</script>

<template>
  <div class="wb-steps">
    <div v-if="title" class="wb-steps__title">{{ title }}</div>
    <div class="wb-steps__body"><slot /></div>
  </div>
</template>

<style scoped>
.wb-steps {
  margin: 22px 0;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
}
.wb-steps__title {
  padding: 10px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
}
.wb-steps__body {
  counter-reset: wbstep;
  padding: 6px 16px;
}
</style>
