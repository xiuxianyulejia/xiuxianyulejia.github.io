<script setup lang="ts">
import project from '../../../project.config'

const props = withDefaults(defineProps<{ text?: string; href: string; label?: string }>(), {
  text: project.homeBanner['zh-CN'],
  label: '从这里开始',
})
</script>

<template>
  <a class="wb-banner" :href="href">
    <span class="wb-banner__mark">FIRST STOP</span>
    <span class="wb-banner__text">{{ text }}</span>
    <span class="wb-banner__go">{{ label ?? '从这里开始' }} <b>→</b></span>
  </a>
</template>

<style scoped>
.wb-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
  padding: 16px 20px;
  border: 1px solid var(--vp-c-border);
  border-left: 3px solid var(--vp-c-brand-1);
  border-radius: 3px;
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-decoration: none;
}
.wb-banner:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.wb-banner__mark {
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
}
.wb-banner__text {
  flex: 1 1 380px;
  color: var(--vp-c-text-1);
  font-size: 14px;
}
.wb-banner__go {
  color: var(--vp-c-brand-1);
  font-size: 13px;
  white-space: nowrap;
}
.wb-banner__go b {
  font-weight: 700;
}
</style>
