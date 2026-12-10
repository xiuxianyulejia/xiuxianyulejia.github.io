<script setup lang="ts">
defineProps<{
  code: string
  title: string
  state?: 'done' | 'active' | 'todo'
  detail?: string
}>()
</script>

<template>
  <div class="wb-phase" :class="`wb-phase--${state ?? 'todo'}`">
    <span class="wb-phase__code">{{ code }}</span>
    <strong>{{ title }}</strong>
    <span v-if="detail" class="wb-phase__detail">{{ detail }}</span>
    <span class="wb-phase__mark">{{ state === 'done' ? '●' : state === 'active' ? '◐' : '○' }}</span>
  </div>
</template>

<style scoped>
.wb-phase {
  position: relative;
  min-height: 116px;
  padding: 16px 18px;
  border-right: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
}
.wb-phase:last-child { border-right: 0; }
.wb-phase--active { background: var(--vp-c-brand-soft); }
.wb-phase__code {
  display: block;
  margin-bottom: 10px;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-mono);
  font-size: 11px;
}
.wb-phase strong {
  display: block;
  color: var(--vp-c-text-1);
  font-size: 14px;
}
.wb-phase__detail {
  display: block;
  margin-top: 8px;
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.6;
}
.wb-phase__mark {
  position: absolute;
  top: 14px;
  right: 14px;
  color: var(--vp-c-brand-1);
  font-size: 12px;
}
@media (max-width: 720px) {
  .wb-phase { min-height: 0; border-right: 0; border-bottom: 1px solid var(--vp-c-divider); }
}
</style>
