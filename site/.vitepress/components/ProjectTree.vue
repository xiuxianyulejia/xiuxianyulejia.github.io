<script setup lang="ts">
import project from '../../../project.config'
</script>

<template>
  <section class="wb-tree">
    <div class="wb-tree__head">
      <span class="wb-mono">PROJECT TREE / 层级一览</span>
      <span class="wb-tree__line" />
    </div>
    <div class="wb-tree__body">
      <div v-for="p in project.projects" :key="p.slug" class="wb-tree__group">
        <a class="wb-tree__top" :href="project.base + 'projects/' + p.slug + '/'">
          <span class="wb-tree__code">{{ p.code }}</span>
          <strong>{{ p.name }}</strong>
          <span class="wb-tree__hint">大项目</span>
        </a>
        <a
          v-for="s in p.subprojects"
          :key="s.slug"
          class="wb-tree__sub"
          :href="project.base + 'projects/' + p.slug + '/' + s.slug + '/'"
        >
          <span class="wb-tree__elbow">└</span>
          <span class="wb-tree__code">{{ s.code }}</span>
          <span class="wb-tree__name">{{ s.name }}</span>
          <span class="wb-tree__status">{{ s.status }}</span>
        </a>
      </div>
    </div>
    <p class="wb-tree__note">一个大项目是一条主线，小项目是可以单独读完的支线；读到哪一页，都能从顶部路径看清自己在树上的位置。</p>
  </section>
</template>

<style scoped>
.wb-tree { margin: 56px 0; }
.wb-tree__head { display: flex; align-items: center; gap: 16px; margin-bottom: 18px; }
.wb-tree__line { flex: 1; height: 1px; background: var(--vp-c-divider); }
.wb-tree__body {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv);
}
.wb-tree__group {
  padding: 18px 20px;
  border-right: 1px solid var(--vp-c-divider);
}
.wb-tree__group:last-child { border-right: 0; }
.wb-tree__top {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--vp-c-divider);
  color: inherit;
  text-decoration: none;
}
.wb-tree__top strong { color: var(--vp-c-text-1); font-size: 14px; }
.wb-tree__hint { margin-left: auto; color: var(--vp-c-text-3); font-size: 10px; }
.wb-tree__code {
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-mono);
  font-size: 11px;
  font-weight: 700;
}
.wb-tree__sub {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 9px 0 0 12px;
  color: inherit;
  text-decoration: none;
}
.wb-tree__sub:hover .wb-tree__name { color: var(--vp-c-brand-1); }
.wb-tree__elbow { color: var(--vp-c-text-4); font-family: var(--vp-font-mono); font-size: 11px; }
.wb-tree__name { flex: 1; color: var(--vp-c-text-2); font-size: 13px; }
.wb-tree__status { color: var(--vp-c-text-4); font-family: var(--vp-font-mono); font-size: 9px; }
.wb-tree__note {
  margin: 16px 0 0;
  padding-left: 14px;
  border-left: 2px solid var(--vp-c-brand-1);
  color: var(--vp-c-text-2);
  font-size: 14px;
  font-style: italic;
}
@media (max-width: 960px) { .wb-tree__body { grid-template-columns: 1fr; } }
</style>
