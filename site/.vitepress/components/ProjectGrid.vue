<script setup lang="ts">
import project from '../../../project.config'

const statusLabel: Record<string, string> = {
  active: '进行中',
  maintenance: '维护中',
  paused: '暂停',
  done: '已完成',
}
</script>

<template>
  <section class="wb-projects">
    <div class="wb-projects__head">
      <span class="wb-mono">PROJECT INDEX / 大项目</span>
      <span class="wb-projects__line" />
    </div>
    <div class="wb-projects__grid">
      <a
        v-for="p in project.projects"
        :key="p.slug"
        class="wb-project"
        :href="project.base + 'projects/' + p.slug + '/'"
      >
        <span class="wb-project__top">
          <span class="wb-project__code">{{ p.code }}</span>
          <span class="wb-project__status" :class="`is-${p.status}`">{{ statusLabel[p.status] }}</span>
        </span>
        <strong class="wb-project__name">{{ p.name }}</strong>
        <span class="wb-project__summary">{{ p.summary }}</span>
        <span class="wb-project__foot">
          {{ p.subprojects.length }} 个小项目
          <b>进入主线 →</b>
        </span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.wb-projects { margin: 48px 0; }
.wb-projects__head { display: flex; align-items: center; gap: 16px; margin-bottom: 18px; }
.wb-projects__line { flex: 1; height: 1px; background: var(--vp-c-divider); }
.wb-projects__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--vp-c-divider);
  border-left: 1px solid var(--vp-c-divider);
}
.wb-project {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 190px;
  padding: 20px;
  border-right: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  color: inherit;
  text-decoration: none;
}
.wb-project:hover { background: var(--vp-c-bg-soft); border-color: var(--vp-c-brand-1); }
.wb-project__top { display: flex; justify-content: space-between; align-items: center; }
.wb-project__code { color: var(--vp-c-brand-1); font-family: var(--vp-font-mono); font-size: 12px; font-weight: 700; }
.wb-project__status { color: var(--vp-c-text-3); font-family: var(--vp-font-mono); font-size: 10px; }
.wb-project__status.is-active { color: #2c7d5b; }
.wb-project__status.is-maintenance { color: #8a6a1f; }
.wb-project__status.is-paused { color: var(--vp-c-text-3); }
.wb-project__name { color: var(--vp-c-text-1); font-size: 16px; }
.wb-project__summary { flex: 1; color: var(--vp-c-text-2); font-size: 13px; line-height: 1.7; }
.wb-project__foot {
  display: flex;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px dashed var(--vp-c-divider);
  color: var(--vp-c-text-3);
  font-size: 11px;
}
.wb-project__foot b { color: var(--vp-c-brand-1); font-weight: 600; }
@media (max-width: 960px) { .wb-projects__grid { grid-template-columns: 1fr; } }
</style>
