<script setup lang="ts">
import project from '../../../project.config'
import HomeHeroVisual from './HomeHeroVisual.vue'

const base = project.base
</script>

<template>
  <div class="wb-hero">
    <div class="wb-hero__body">
      <span class="wb-hero__eyebrow">GITHUB / XIUXIANYULEJIA · PERSONAL ARCHIVE</span>
      <h1>xiuxianyulejia</h1>
      <p class="wb-hero__lead">
        <a href="https://github.com/xiuxianyulejia" target="_blank" rel="noreferrer">github.com/xiuxianyulejia</a>
        的技术档案。把做过的项目，记成能复核的树。
      </p>
      <p class="wb-hero__sub">
        这里不是文章流。一个大项目是一条主线，主线下面拆成能单独读完的小项目。每页顶部都有路径，读到这里时你在树上的位置一目了然。
      </p>
      <div class="wb-hero__actions">
        <a :href="base + 'projects/'">看项目地图</a>
        <a :href="base + 'projects/wavebench/'">进入 P-01</a>
        <a :href="base + 'about/'">关于本站</a>
      </div>
    </div>
    <HomeHeroVisual />
  </div>
</template>
