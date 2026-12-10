import { defineProject } from './site/.vitepress/config/schema'

/**
 * xiuxianyulejia 的唯一配置源。
 * 新增大项目/小项目只改 projects 数组：侧栏树、首页项目网格、项目树、面包屑都会跟着变。
 */
export default defineProject({
  name: 'xiuxianyulejia',
  title: { 'zh-CN': 'xiuxianyulejia · 个人技术档案' },
  description: {
    'zh-CN': 'xiuxianyulejia 的技术档案：按项目记录，一个大项目是一条主线，下面拆成可独立阅读的小项目。',
  },
  base: '/wavebench/',
  copyright: 'xiuxianyulejia · 个人技术档案 · 记录过程，也记录结论是怎么来的',
  documentsDir: 'document',
  siteDir: 'site',

  locales: [{ code: 'zh-CN', label: '简体中文', default: true }],

  nav: {
    'zh-CN': [
      {
        text: '项目',
        items: [
          { text: '项目地图', link: '/projects/' },
          { text: 'P-01 WaveBench 信号实验台', link: '/projects/wavebench/' },
          { text: 'P-02 家庭实验室', link: '/projects/lab-rack/' },
          { text: 'P-03 工具箱', link: '/projects/toolkit/' },
        ],
      },
      { text: '工程笔记', link: '/notes/' },
      { text: '关于', link: '/about/' },
    ],
  },

  /** 大项目 → 小项目。顺序即侧栏顺序。 */
  projects: [
    {
      slug: 'wavebench',
      code: 'P-01',
      name: 'WaveBench 信号实验台',
      summary: '从探头到分析脚本，搭一条能写进报告的采样链路。',
      status: 'active',
      subprojects: [
        {
          slug: 'front-end',
          code: 'S-01',
          name: '前端与参考时钟',
          summary: '探头、增益、阻抗匹配、参考与锁定。',
          status: 'active',
        },
        {
          slug: 'pipeline',
          code: 'S-02',
          name: '数据与落盘',
          summary: '环形缓冲、原始样本与元数据同目录归档。',
          status: 'active',
        },
        {
          slug: 'analysis',
          code: 'S-03',
          name: '谱分析',
          summary: 'FFT 窗函数、分辨率与泄漏的取舍。',
          status: 'maintenance',
        },
      ],
    },
    {
      slug: 'lab-rack',
      code: 'P-02',
      name: '家庭实验室',
      summary: '机柜、供电、网络与时钟分发：让设备在同一把尺子上工作。',
      status: 'active',
      subprojects: [
        {
          slug: 'power',
          code: 'S-01',
          name: '供电与噪声',
          summary: '开关电源纹波如何耦合进模拟地，以及怎么量出来。',
          status: 'active',
        },
        {
          slug: 'network',
          code: 'S-02',
          name: '网络与时钟分发',
          summary: '多设备共参考、时间戳对齐与远程采集。',
          status: 'paused',
        },
      ],
    },
    {
      slug: 'toolkit',
      code: 'P-03',
      name: '工具箱',
      summary: '把重复劳动变成命令：采集、归档、复现检查。',
      status: 'maintenance',
      subprojects: [
        {
          slug: 'capture-cli',
          code: 'S-01',
          name: '采集命令行',
          summary: '一条命令跑完锁定检查、采样与落盘。',
          status: 'active',
        },
        {
          slug: 'evidence-pack',
          code: 'S-02',
          name: '证据归档器',
          summary: '把配置、原始样本、图与元数据包成可复核目录。',
          status: 'maintenance',
        },
      ],
    },
  ],

  sidebar: {
    // 项目卷由 generateSidebar() 从 projects 自动生成；这里只放非项目卷。
    volumes: [
      { name: '工程笔记', srcDir: 'notes', urlPrefix: '/notes/', chunkFlatFiles: 20 },
      { name: '关于', srcDir: 'about', urlPrefix: '/about/' },
    ],
    extra: {},
  },

  github: {
    owner: 'xiuxianyulejia',
    repo: 'wavebench',
    branch: 'main',
    documentsPath: 'document',
  },

  build: {
    concurrency: 4,
    rootPages: ['index.md'],
  },

  plugins: {
    codeFold: true,
    kbd: true,
    math: false,
    codeTabs: true,
    cppTemplateEscape: true,
    githubLinkRewrite: true,
  },

  favicon: '/wavebench/favicon.svg',

  homeBanner: {
    'zh-CN':
      '第一次来？先看《项目地图》：三个大项目各自成线，点进去再按小项目读，不会被一长串文章列表淹掉。',
  },
})
