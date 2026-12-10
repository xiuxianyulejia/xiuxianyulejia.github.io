<script setup lang="ts">
interface Layer {
  name: string
  en: string
  stack: string
}
defineProps<{ layers: Layer[]; note: string; eyebrow?: string }>()
</script>

<template>
  <section class="wb-map">
    <div class="wb-map__head">
      <span class="wb-mono">{{ eyebrow ?? 'SYSTEM MAP / 采样站分层' }}</span>
      <span class="wb-map__line" />
    </div>
    <div class="wb-map__layers">
      <template v-for="(layer, i) in layers" :key="layer.name">
        <div class="wb-map__layer">
          <span class="wb-map__idx">{{ String(layers.length - i).padStart(2, '0') }}</span>
          <strong>{{ layer.name }}</strong>
          <span class="wb-map__en">{{ layer.en }}</span>
          <span class="wb-map__stack">{{ layer.stack }}</span>
        </div>
        <div v-if="i < layers.length - 1" class="wb-map__arrow">↓</div>
      </template>
    </div>
    <p class="wb-map__note">{{ note }}</p>
  </section>
</template>

<style scoped>
.wb-map { margin: 56px 0; }
.wb-map__head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
}
.wb-map__line { flex: 1; height: 1px; background: var(--vp-c-divider); }
.wb-map__layers { border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-elv); }
.wb-map__layer {
  display: grid;
  grid-template-columns: 44px minmax(100px, 0.8fr) minmax(100px, 1fr) 2fr;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
}
.wb-map__idx {
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-mono);
  font-size: 11px;
}
.wb-map__layer strong { color: var(--vp-c-text-1); font-size: 14px; }
.wb-map__en {
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
}
.wb-map__stack { color: var(--vp-c-text-2); font-size: 13px; }
.wb-map__arrow {
  padding-left: 30px;
  color: var(--vp-c-text-4);
  font-family: var(--vp-font-mono);
  font-size: 12px;
  line-height: 1;
}
.wb-map__note {
  margin: 16px 0 0;
  padding-left: 14px;
  border-left: 2px solid var(--vp-c-brand-1);
  color: var(--vp-c-text-2);
  font-size: 14px;
  font-style: italic;
}
@media (max-width: 720px) {
  .wb-map__layer { grid-template-columns: 32px 1fr; }
  .wb-map__en, .wb-map__stack { grid-column: 2; }
}
</style>
