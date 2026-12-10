<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import ReadingProgress from './ReadingProgress.vue'
import SidebarResizers from './SidebarResizers.vue'
import FontSizeSwitcher from './FontSizeSwitcher.vue'
import NavSpinner from './NavSpinner.vue'
import ProjectBreadcrumb from './ProjectBreadcrumb.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #layout-top>
      <ReadingProgress />
      <SidebarResizers />
    </template>
    <template #nav-bar-content-before>
      <NavSpinner />
    </template>
    <template #doc-before>
      <ProjectBreadcrumb />
    </template>
    <template #nav-bar-content-after>
      <FontSizeSwitcher />
    </template>
    <template #nav-screen-content-after>
      <FontSizeSwitcher />
    </template>
  </Layout>
</template>
