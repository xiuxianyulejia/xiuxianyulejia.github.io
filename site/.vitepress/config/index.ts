import { defineConfig } from 'vitepress'
import project from '../../../project.config'
import { generateSidebar } from './sidebar'
import { buildInfo } from './build-info'
import { articleCodeTheme } from './article-code-theme'
import { markdownPlugins } from '../plugins'

const locale = project.locales.find((l) => l.default) ?? project.locales[0]
const lang = locale.code
const nav = (project.nav[lang] ?? []) as any[]
const sidebar = generateSidebar(project)

// 首屏防闪：在 hydration 之前写入字号档与两侧栏宽度
const antiFlash = `(function(){try{
var d=document.documentElement;
var f=localStorage.getItem('wb-font-size'); if(f) d.setAttribute('data-font-size',f);
var l=localStorage.getItem('wb-sidebar-width'); if(l) d.style.setProperty('--vp-sidebar-width',l+'px');
var a=localStorage.getItem('wb-aside-width'); if(a) d.style.setProperty('--vp-aside-width',a+'px');
}catch(e){}})()`

export default defineConfig({
  // 正文与站点框架分离：所有 Markdown 只在 document/
  srcDir: '../document',
  base: project.base,
  lang,
  title: project.title[lang],
  description: project.description[lang],
  lastUpdated: true,
  cleanUrls: false,
  ignoreDeadLinks: [/\.(patch|py|sh|txt|svg|ico|json)$/],
  vite: {
    define: { __WB_STAMP__: JSON.stringify(buildInfo) },
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: project.favicon }],
    ['script', {}, antiFlash],
  ],
  locales: {
    root: {
      lang,
      title: project.title[lang],
      description: project.description[lang],
    },
  },
  markdown: {
    theme: articleCodeTheme,
    lineNumbers: true,
    config: (md) => {
      markdownPlugins(md, project)
    },
  },
  themeConfig: {
    nav,
    sidebar,
    search: {
      provider: 'local',
      options: { translations: { button: { buttonText: '搜索文档' } } },
    },
    editLink: {
      pattern: `https://github.com/${project.github.owner}/${project.github.repo}/edit/${project.github.branch}/${project.github.documentsPath}/:path`,
      text: '在源码仓库中编辑此页',
    },
    lastUpdated: { text: '最后更新' },
    footer: {
      message: buildInfo,
      copyright: project.copyright,
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一章', next: '下一章' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到明亮模式',
    darkModeSwitchTitle: '切换到暗色模式',
  } as any,
})
