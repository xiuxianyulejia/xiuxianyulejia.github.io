import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { ProjectConfig, Volume } from './schema'

export interface SidebarEntry {
  text: string
  link?: string
  collapsed?: boolean
  items?: SidebarEntry[]
}

const documentRoot = fileURLToPath(new URL('../../../document/', import.meta.url))

function prettyName(name: string): string {
  return name.replace(/\.md$/, '').replace(/^\d+[-_.]?/, '').replace(/[-_]/g, ' ').trim() || name
}

/** 读取 index.md 的 title / code；目录分组靠它获得可读标题和编号 */
function readMeta(file: string, fallback: string): { title: string; code: string } {
  const out = { title: prettyName(fallback), code: '' }
  try {
    const head = fs.readFileSync(file, 'utf8').slice(0, 1600)
    const t = head.match(/^title:\s*(.+)$/m)
    const c = head.match(/^code:\s*(.+)$/m)
    if (t) out.title = t[1].trim().replace(/^['"]|['"]$/g, '')
    if (c) out.code = c[1].trim().replace(/^['"]|['"]$/g, '')
  } catch {
    /* ignore */
  }
  return out
}

function toRoute(urlPrefix: string, relPath: string): string {
  const noExt = relPath.replace(/\.md$/, '').replace(/\\/g, '/')
  if (noExt === 'index') return urlPrefix
  if (noExt.endsWith('/index')) return urlPrefix + noExt.slice(0, -'/index'.length) + '/'
  return urlPrefix + noExt
}

function buildTree(srcDir: string, urlPrefix: string, dirAbs: string, relDir: string): SidebarEntry[] {
  const entries = fs.readdirSync(dirAbs, { withFileTypes: true })
  const result: SidebarEntry[] = []

  const dirs = entries
    .filter((e) => e.isDirectory() && !e.name.startsWith('.'))
    .sort((a, b) => a.name.localeCompare(b.name))
  const files = entries
    .filter((e) => e.isFile() && e.name.endsWith('.md'))
    .sort((a, b) => a.name.localeCompare(b.name))

  // 子目录 = 小项目，作为有编号的分组
  for (const d of dirs) {
    const nextRel = relDir ? `${relDir}/${d.name}` : d.name
    const children = buildTree(srcDir, urlPrefix, path.join(dirAbs, d.name), nextRel)
    if (!children.length) continue
    const meta = readMeta(path.join(dirAbs, d.name, 'index.md'), d.name)
    const link = toRoute(urlPrefix, `${nextRel}/index.md`)
    result.push({
      text: meta.code ? `${meta.code} ${meta.title}` : meta.title,
      link: children.some((c) => c.link === link) ? link : undefined,
      collapsed: true,
      items: children,
    })
  }

  // 当前目录的文章；index.md 放在最前
  for (const f of files) {
    const relPath = relDir ? `${relDir}/${f.name}` : f.name
    const link = toRoute(urlPrefix, relPath)
    const meta = readMeta(path.join(dirAbs, f.name), f.name)
    if (f.name === 'index.md' && !relDir) {
      result.unshift({ text: meta.title, link })
      continue
    }
    if (f.name === 'index.md') continue
    result.push({ text: meta.title, link })
  }

  return result
}

function chunkFlat(items: SidebarEntry[], size: number): SidebarEntry[] {
  if (items.length <= size) return items
  const out: SidebarEntry[] = []
  for (let i = 0; i < items.length; i += size) {
    const part = items.slice(i, i + size)
    const a = String(i + 1).padStart(3, '0')
    const b = String(i + part.length).padStart(3, '0')
    out.push({
      text: `记录 ${a}–${b}`,
      collapsed: i + size < items.length,
      items: part,
    })
  }
  return out
}

function scanVolume(volume: Volume): SidebarEntry[] {
  const dir = path.join(documentRoot, volume.srcDir)
  if (!fs.existsSync(dir)) return []
  const items = buildTree(volume.srcDir, volume.urlPrefix, dir, '')
  return volume.chunkFlatFiles ? chunkFlat(items, volume.chunkFlatFiles) : items
}

/**
 * 侧栏结构：
 *   /projects/              项目地图（单条）
 *   /projects/<slug>/       一个大项目一卷，卷内是 S-01 小项目分组 → 文章
 *   /notes/ /about/         非项目卷，来自 project.config.ts 的 sidebar.volumes
 */
export function generateSidebar(project: ProjectConfig): Record<string, SidebarEntry[]> {
  const map: Record<string, SidebarEntry[]> = {
    '/projects/': [{ text: '项目地图', link: '/projects/' }],
  }

  for (const p of project.projects) {
    const dir = path.join(documentRoot, 'projects', p.slug)
    if (!fs.existsSync(dir)) continue
    const items = [
      { text: `${p.code} 项目首页`, link: `/projects/${p.slug}/` },
      ...scanVolume({
        name: p.name,
        srcDir: path.join('projects', p.slug),
        urlPrefix: `/projects/${p.slug}/`,
      }),
    ]
    map[`/projects/${p.slug}/`] = items
    map[`/projects/${p.slug}`] = items
  }

  for (const volume of project.sidebar.volumes) {
    const items = scanVolume(volume)
    map[volume.urlPrefix] = items
    if (volume.urlPrefix !== '/') map[volume.urlPrefix.replace(/\/$/, '')] = items
  }

  return map
}
