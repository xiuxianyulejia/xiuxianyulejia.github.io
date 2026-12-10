<script setup lang="ts">
defineProps<{ title?: string }>()
</script>

<template>
  <section class="wb-roadmap">
    <div v-if="title" class="wb-roadmap__title">{{ title }}</div>
    <div class="wb-roadmap__track"><slot /></div>
  </section>
</template>

<style scoped>
.wb-roadmap { margin: 24px 0; }
.wb-roadmap__title {
  margin-bottom: 12px;
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 700;
}
.wb-roadmap__track {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0;
  border: 1px solid var(--vp-c-divider);
}
@media (max-width: 720px) {
  .wb-roadmap__track { grid-template-columns: 1fr; }
}
</style>
