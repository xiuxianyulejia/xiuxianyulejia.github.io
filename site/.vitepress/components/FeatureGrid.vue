<script setup lang="ts">
interface Feature {
  no: string
  title: string
  desc: string
  href?: string
}
defineProps<{ items: Feature[]; eyebrow?: string }>()
</script>

<template>
  <section class="wb-features">
    <div class="wb-features__head">
      <span class="wb-mono">{{ eyebrow ?? 'WHAT IS INSIDE / 内容结构' }}</span>
      <span class="wb-features__line" />
    </div>
    <div class="wb-features__grid">
      <a
        v-for="f in items"
        :key="f.no"
        class="wb-feature"
        :href="f.href"
        :style="{ cursor: f.href ? 'pointer' : 'default' }"
      >
        <span class="wb-feature__no">{{ f.no }}</span>
        <span class="wb-feature__body">
          <strong>{{ f.title }}</strong>
          <span>{{ f.desc }}</span>
        </span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.wb-features {
  margin: 56px 0;
}
.wb-features__head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
}
.wb-features__line {
  flex: 1;
  height: 1px;
  background: var(--vp-c-divider);
}
.wb-features__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--vp-c-divider);
  border-left: 1px solid var(--vp-c-divider);
}
.wb-feature {
  display: flex;
  gap: 14px;
  padding: 20px 18px;
  border-right: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  color: inherit;
  text-decoration: none;
}
.wb-feature:hover {
  background: var(--vp-c-bg-soft);
}
.wb-feature__no {
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-mono);
  font-size: 12px;
  font-weight: 700;
}
.wb-feature__body {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.wb-feature__body strong {
  color: var(--vp-c-text-1);
  font-size: 14px;
}
.wb-feature__body span {
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.6;
}
@media (max-width: 960px) {
  .wb-features__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 560px) {
  .wb-features__grid { grid-template-columns: 1fr; }
}
</style>
