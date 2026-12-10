/** 单一配置源的类型约束。config/index.ts 只认这里定义的结构。 */

export interface LocaleConfig {
  code: string
  label: string
  default?: boolean
}

export interface NavItem {
  text: string
  link?: string
  items?: NavItem[]
  target?: string
  rel?: string
}

export type ProjectStatus = 'active' | 'maintenance' | 'paused' | 'done'

export interface SubProject {
  /** 目录名，如 front-end */
  slug: string
  /** 显示编号，如 S-01 */
  code: string
  /** 显示名称 */
  name: string
  /** 一句话说明 */
  summary: string
  status: ProjectStatus
}

export interface Project {
  /** 目录名，如 wavebench */
  slug: string
  /** 显示编号，如 P-01 */
  code: string
  name: string
  summary: string
  status: ProjectStatus
  subprojects: SubProject[]
}

export interface Volume {
  /** 卷名，显示在侧栏分组标题 */
  name: string
  /** 相对 document/ 的源目录 */
  srcDir: string
  /** 该卷页面对应的 URL 前缀（相对于 base） */
  urlPrefix: string
  /** 平铺目录时每多少篇分一段，默认不分段 */
  chunkFlatFiles?: number
  /** 是否在初次进入时展开 */
  collapsed?: boolean
}

export interface ProjectConfig {
  name: string
  title: Record<string, string>
  description: Record<string, string>
  base: string
  copyright: string
  documentsDir: string
  siteDir: string
  locales: LocaleConfig[]
  nav: Record<string, NavItem[]>
  /** 大项目 → 小项目的树，是侧栏与首页项目区的唯一数据源 */
  projects: Project[]
  sidebar: {
    volumes: Volume[]
    extra?: Record<string, unknown[]>
  }
  github: {
    owner: string
    repo: string
    branch: string
    documentsPath: string
  }
  build: {
    concurrency: number
    rootPages: string[]
  }
  plugins: {
    codeFold: boolean
    kbd: boolean
    math: boolean
    codeTabs?: boolean
    cppTemplateEscape?: boolean
    githubLinkRewrite?: boolean
  }
  favicon: string
  homeBanner: Record<string, string>
}

export function defineProject(config: ProjectConfig): ProjectConfig {
  return config
}
