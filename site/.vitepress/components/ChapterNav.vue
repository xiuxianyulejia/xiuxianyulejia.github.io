<script setup lang="ts"></script>

<template>
  <nav class="wb-chapternav"><slot /></nav>
</template>

<style scoped>
.wb-chapternav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 48px;
  padding-top: 20px;
  border-top: 1px solid var(--vp-c-divider);
}
@media (max-width: 640px) {
  .wb-chapternav { grid-template-columns: 1fr; }
}
</style>
