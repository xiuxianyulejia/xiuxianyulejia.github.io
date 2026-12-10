<script setup lang="ts">
defineProps<{ title: string; code?: string; meta?: string }>()
</script>

<template>
  <header class="wb-pageheader">
    <span v-if="code" class="wb-pageheader__code">{{ code }}</span>
    <h1>{{ title }}</h1>
    <div class="wb-pageheader__meta">
      <span v-if="meta">{{ meta }}</span>
      <slot name="status" />
    </div>
  </header>
</template>

<style scoped>
.wb-pageheader {
  margin: 0 0 26px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.wb-pageheader__code {
  display: block;
  margin-bottom: 10px;
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
}
.wb-pageheader h1 {
  margin: 0 0 12px;
  font-size: 28px;
  line-height: 1.3;
}
.wb-pageheader__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  color: var(--vp-c-text-3);
  font-size: 12px;
}
</style>
