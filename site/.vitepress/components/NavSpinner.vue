<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const active = ref(false)

watch(
  () => route.path,
  async () => {
    active.value = true
    await new Promise((r) => setTimeout(r, 320))
    active.value = false
  },
)
</script>

<template>
  <span v-if="active" class="wb-nav-spinner" aria-hidden="true" />
</template>

<style scoped>
.wb-nav-spinner {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  width: 40%;
  background: var(--vp-c-brand-1);
  animation: wb-slide 0.7s ease-in-out infinite alternate;
}
@keyframes wb-slide {
  from { transform: translateX(-100%); }
  to { transform: translateX(250%); }
}
</style>
