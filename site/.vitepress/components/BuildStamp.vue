<script setup lang="ts">
// 构建印记在 config/index.ts 里由 build-info.ts 生成并注入，
// 组件本身不引用任何 Node 侧模块。
declare const __WB_STAMP__: string
const stamp = typeof __WB_STAMP__ === 'string' ? __WB_STAMP__ : 'BUILT BY XIUXIANYULEJIA / dev'
</script>

<template>
  <footer class="wb-stamp">
    <span>{{ stamp }}</span>
    <span>XIUXIANYULEJIA / PERSONAL TECHNICAL ARCHIVE</span>
  </footer>
</template>

<style scoped>
.wb-stamp {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  margin-top: 56px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
}
</style>
