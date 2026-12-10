<script setup lang="ts"></script>

<template>
  <div class="wb-step">
    <span class="wb-step__no" />
    <div class="wb-step__body"><slot /></div>
  </div>
</template>

<style scoped>
.wb-step {
  display: flex;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px dashed var(--vp-c-divider);
}
.wb-step:last-child { border-bottom: 0; }
.wb-step__no {
  flex: 0 0 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 2px;
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-mono);
  font-size: 11px;
}
.wb-step__no::before {
  counter-increment: wbstep;
  content: counter(wbstep, decimal-leading-zero);
}
.wb-step__body {
  flex: 1;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.7;
}
.wb-step__body > :first-child { margin-top: 0; }
.wb-step__body > :last-child { margin-bottom: 0; }
</style>
