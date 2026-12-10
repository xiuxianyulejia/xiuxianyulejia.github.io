import type { ProjectConfig } from '../config/schema'

type Md = any

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

/** 代码折叠：fence info 里写 fold 或 title="..." */
function codeFoldPlugin(md: Md): void {
  const original = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens: any[], idx: number, options: any, env: any, self: any) => {
    const token = tokens[idx]
    const info = token.info || ''
    if (!/\bfold\b/.test(info)) {
      return original ? original(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options)
    }
    token.info = info.replace(/\bfold\b/, '').trim()
    const title = (info.match(/title="([^"]+)"/) || [])[1] || '展开代码'
    const html = original ? original(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options)
    return `<details class="wb-code-fold"><summary>${escapeHtml(title)}</summary>${html}</details>`
  }
}

/** kbd：[[Ctrl]] → <kbd>Ctrl</kbd> */
function kbdPlugin(md: Md): void {
  md.inline.ruler.after('text', 'wb_kbd', (state: any, silent: boolean) => {
    const start = state.pos
    if (state.src.slice(start, start + 2) !== '[[') return false
    const end = state.src.indexOf(']]', start + 2)
    if (end < 0) return false
    if (!silent) {
      const token = state.push('wb_kbd_open', 'kbd', 1)
      token.tag = 'kbd'
      const text = state.push('text', '', 0)
      text.content = state.src.slice(start + 2, end)
      const close = state.push('wb_kbd_close', 'kbd', -1)
      close.tag = 'kbd'
    }
    state.pos = end + 2
    return true
  })
  md.renderer.rules.wb_kbd_open = () => '<kbd>'
  md.renderer.rules.wb_kbd_close = () => '</kbd>'
}

/** C++ 模板参数加类，便于等宽对齐；不改变语义 */
function cppTemplatePlugin(md: Md): void {
  const original = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens: any[], idx: number, options: any, env: any, self: any) => {
    const token = tokens[idx]
    const lang = (token.info || '').trim().split(/\s+/)[0].toLowerCase()
    const html = original ? original(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options)
    if (!['cpp', 'c++', 'cc'].includes(lang)) return html
    return html.replace(/&lt;([A-Za-z_][\w:<>, *&amp;]*)&gt;/g, '<span class="wb-tpl">&lt;$1&gt;</span>')
  }
}

/** 站内指向仓库源码资源的相对链接改写成 GitHub URL */
function githubLinkPlugin(md: Md, project: ProjectConfig): void {
  const base = `https://github.com/${project.github.owner}/${project.github.repo}/blob/${project.github.branch}/${project.github.documentsPath}/`
  md.core.ruler.before('normalize', 'wb_github_link', (state: any) => {
    state.src = state.src.replace(
      /\]\((\.{1,2}\/[^)\s]+\.(?:patch|py|sh|txt))\)/g,
      (_m: string, p: string) => `](${base}${p.replace(/^\.\.?\//, '')})`,
    )
  })
}

/** 语言别名：把 sh 统一显示为 bash */
function languageAliasPlugin(md: Md): void {
  const alias: Record<string, string> = { sh: 'bash', shell: 'bash', zsh: 'bash', js: 'javascript', ts: 'typescript', py: 'python' }
  const original = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens: any[], idx: number, options: any, env: any, self: any) => {
    const token = tokens[idx]
    const parts = (token.info || '').trim().split(/\s+/)
    if (alias[parts[0].toLowerCase()]) {
      token.info = [alias[parts[0].toLowerCase()], ...parts.slice(1)].join(' ')
    }
    return original ? original(tokens, idx, options, env, self) : self.renderToken(tokens, idx, options)
  }
}

/** 所有插件按固定顺序注册，后注册的 fence 包装先注册的 */
export function markdownPlugins(md: Md, project: ProjectConfig): void {
  const p = project.plugins
  if (p.githubLinkRewrite) githubLinkPlugin(md, project)
  if (p.codeFold) codeFoldPlugin(md)
  if (p.cppTemplateEscape) cppTemplatePlugin(md)
  if (p.kbd) kbdPlugin(md)
  languageAliasPlugin(md)
}
