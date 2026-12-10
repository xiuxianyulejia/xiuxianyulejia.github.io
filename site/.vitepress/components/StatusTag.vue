<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    status: 'verified' | 'partial' | 'planned' | 'blocked' | 'active' | 'maintenance' | 'paused' | 'done'
    text?: string
  }>(),
  { text: '' },
)

const label = computed(
  () =>
    props.text ||
    ({
      verified: '已验证',
      partial: '部分完成',
      planned: '计划中',
      blocked: '受阻',
      active: '进行中',
      maintenance: '维护中',
      paused: '暂停',
      done: '已完成',
    } as const)[props.status],
)
</script>

<template>
  <span class="wb-status" :class="`wb-status--${status}`">
    <i />{{ label }}
  </span>
</template>

<style scoped>
.wb-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 8px;
  border: 1px solid currentColor;
  border-radius: 3px;
  font-family: var(--vp-font-mono);
  font-size: 11px;
  line-height: 1.5;
  white-space: nowrap;
}
.wb-status i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.wb-status--verified { color: #2c7d5b; background: #eaf5ee; }
.wb-status--partial { color: #8a6a1f; background: #f8f1dc; }
.wb-status--planned { color: #4b6b88; background: #eaf0f6; }
.wb-status--blocked { color: #a4463c; background: #f9eae7; }
.wb-status--active { color: #2c7d5b; background: #eaf5ee; }
.wb-status--maintenance { color: #8a6a1f; background: #f8f1dc; }
.wb-status--paused { color: #5f6c72; background: #edf0f1; }
.wb-status--done { color: #4b6b88; background: #eaf0f6; }
.dark .wb-status--verified { color: #79d2a3; background: #163026; }
.dark .wb-status--partial { color: #e2c46a; background: #332d18; }
.dark .wb-status--planned { color: #90b6d8; background: #1b2936; }
.dark .wb-status--blocked { color: #e59186; background: #38201e; }
.dark .wb-status--active { color: #79d2a3; background: #163026; }
.dark .wb-status--maintenance { color: #e2c46a; background: #332d18; }
.dark .wb-status--paused { color: #9aa8ad; background: #242c2f; }
.dark .wb-status--done { color: #90b6d8; background: #1b2936; }
</style>
