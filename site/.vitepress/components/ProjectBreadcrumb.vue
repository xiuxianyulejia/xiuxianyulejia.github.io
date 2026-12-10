<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'
import project from '../../../project.config'

interface Crumb {
  text: string
  link?: string
}

const route = useRoute()
const { page } = useData()

const crumbs = computed<Crumb[]>(() => {
  const base = project.base.replace(/\/$/, '')
  const clean = route.path
    .slice(base.length)
    .replace(/\.html$/, '')
    .replace(/\/+$/, '')
  const segs = clean.split('/').filter(Boolean)
  if (!segs.length) return []

  if (segs[0] === 'projects') {
    const list: Crumb[] = [{ text: '项目地图', link: '/projects/' }]
    const p = project.projects.find((x) => x.slug === segs[1])
    if (p) {
      list.push({ text: `${p.code} ${p.name}`, link: `/projects/${p.slug}/` })
      const s = p.subprojects.find((x) => x.slug === segs[2])
      if (s) list.push({ text: `${s.code} ${s.name}`, link: `/projects/${p.slug}/${s.slug}/` })
    }
    if (segs.length > (p && p.subprojects.some((x) => x.slug === segs[2]) ? 3 : 2)) {
      list.push({ text: page.value.title || segs[segs.length - 1] })
    }
    return list
  }

  if (segs[0] === 'notes') {
    return [{ text: '工程笔记', link: '/notes/' }, { text: page.value.title || segs[segs.length - 1] }]
  }
  if (segs[0] === 'about') {
    return [{ text: '关于', link: '/about/' }, { text: page.value.title || '本站' }]
  }
  return []
})
</script>

<template>
  <nav v-if="crumbs.length > 1" class="wb-crumbs" aria-label="当前位置">
    <template v-for="(c, i) in crumbs" :key="c.text + i">
      <span v-if="i" class="wb-crumbs__sep">/</span>
      <a v-if="c.link && i < crumbs.length - 1" :href="c.link">{{ c.text }}</a>
      <span v-else class="wb-crumbs__now">{{ c.text }}</span>
    </template>
  </nav>
</template>

<style scoped>
.wb-crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0 0 18px;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-mono);
  font-size: 11px;
}
.wb-crumbs a {
  color: var(--vp-c-text-2);
  text-decoration: none;
}
.wb-crumbs a:hover { color: var(--vp-c-brand-1); }
.wb-crumbs__sep { color: var(--vp-c-text-4); }
.wb-crumbs__now { color: var(--vp-c-brand-1); }
</style>
