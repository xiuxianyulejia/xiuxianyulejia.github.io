import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import CustomLayout from '../components/Layout.vue'

import HomeHero from '../components/HomeHero.vue'
import HomeHeroVisual from '../components/HomeHeroVisual.vue'
import HomeBanner from '../components/HomeBanner.vue'
import FeatureGrid from '../components/FeatureGrid.vue'
import SystemMap from '../components/SystemMap.vue'
import BuildStamp from '../components/BuildStamp.vue'
import ProjectGrid from '../components/ProjectGrid.vue'
import ProjectTree from '../components/ProjectTree.vue'
import ProjectBreadcrumb from '../components/ProjectBreadcrumb.vue'

import StatusTag from '../components/StatusTag.vue'
import StepFlow from '../components/StepFlow.vue'
import StepItem from '../components/StepItem.vue'
import RoadMap from '../components/RoadMap.vue'
import RoadMapPhase from '../components/RoadMapPhase.vue'
import ChapterNav from '../components/ChapterNav.vue'
import ChapterLink from '../components/ChapterLink.vue'
import PageHeader from '../components/PageHeader.vue'
import InfoCard from '../components/InfoCard.vue'

import './custom.css'
import './interactive.css'
import './article-code.css'
import './article-quote.css'

const theme: Theme = {
  extends: DefaultTheme,
  Layout: CustomLayout,
  enhanceApp({ app }) {
    // 首页骨架组件
    app.component('HomeHero', HomeHero)
    app.component('HomeHeroVisual', HomeHeroVisual)
    app.component('HomeBanner', HomeBanner)
    app.component('FeatureGrid', FeatureGrid)
    app.component('SystemMap', SystemMap)
    app.component('BuildStamp', BuildStamp)
    app.component('ProjectGrid', ProjectGrid)
    app.component('ProjectTree', ProjectTree)
    app.component('ProjectBreadcrumb', ProjectBreadcrumb)
    // Markdown 正文可用组件
    app.component('StatusTag', StatusTag)
    app.component('StepFlow', StepFlow)
    app.component('StepItem', StepItem)
    app.component('RoadMap', RoadMap)
    app.component('RoadMapPhase', RoadMapPhase)
    app.component('ChapterNav', ChapterNav)
    app.component('ChapterLink', ChapterLink)
    app.component('PageHeader', PageHeader)
    app.component('InfoCard', InfoCard)
  },
}

export default theme
