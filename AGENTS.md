# AGENTS.md — 技术文档站「外壳 + UI 分割」生成规范

## 0. 本文件什么时候生效

当 AI 被要求在本仓库新建一个**个人技术博客 / 项目档案类文档站**时，按本文件执行。内容按「大项目 → 小项目」组织成树，不按内容类型堆成单专栏。
目标是产出一个**布局骨架、UI 分割、交互机制与参考站同构**的网站，但**视觉表达与内容必须原创**。

参考站（仅用于理解结构，禁止复制其文案与素材）：
`https://awesome-embedded-learning-studio.github.io/rk-forge/`
源码仓库：`Awesome-Embedded-Learning-Studio/rk-forge`

---

## 1. 硬边界：相似什么，不照抄什么

### 1.1 必须同构（这是"外壳"的定义）

- 技术栈与构建方式：VitePress 静态站 + 单一配置源驱动 + 文档与站点框架目录分离。
- 页面分割：顶栏 / 左侧卷导航 / 中间正文 / 右侧大纲，四区各司其职。
- 首页骨架：左文右视觉的 Hero → 阅读入口横幅 → 编号式 Feature 网格 → 分层系统图 → 页脚构建印记。
- 交互机制：阅读进度条、左右侧栏可拖拽并持久化、正文字号多档整页缩放。
- Markdown 内可用的自定义组件体系（状态标签、步骤流、路线图、章节导航、信息卡）。
- 本地搜索、代码高亮、代码折叠、GitHub 编辑链接。
- CI 双流程：站点部署 + 文档 PDF 导出。

### 1.2 必须原创（明确禁止）

- **品牌与文案**：不得出现 `RK-Forge`、`FIELD MANUAL`、`ROCKCHIP`、三块板名称、参考站的任何章节标题或正文句子。站名、标语、导航文案、卡片标题全部自己写。
- **配色取值**：不得照抄参考站的氧化橙 `#C84B2F`、骨白 `#F3F0E8`、深炭 `#20231F` 及暗色对应值。自定一套同气质的配色，并写进本仓库的 `DESIGN.md`（见 §7.1）。
- **首页视觉素材**：不得复制那张"板卡验证记录卡"的 SVG 内容（板卡、SoC、LPDDR、UART 115200、VOP2/DSI2、三行 PASS）。只借鉴它的**结构模式**：一张带页眉/网格底纹/引线标注/底部三行结论的"记录卡"。换成你自己的主题物件（例如频谱图、示波器截图、封装引脚图、协议时序卡）。
- **内容**：教程正文、笔记、参数、日志一律自己产；不要搬运参考站内容做占位。
- **页脚版权文字**：自己写。

### 1.3 可以复用（属于技术约定，不算照抄）

localStorage 键名、CSS 变量名、组件接口名、构建脚本结构、目录命名——这些是工程约定，允许沿用，但要在 `DESIGN.md` 里记录你的选择。

---

## 2. 技术栈（固定，不要换成其他生成器）

- **VitePress 1.6.x** + **Vue 3.5** + **TypeScript**
- **pnpm**（workspace + lockfile）
- `minisearch`（本地离线搜索）、`shiki`（代码高亮）
- GitHub Actions 部署到 GitHub Pages

`package.json` 只有三条脚本：`dev` / `build` / `preview`，分别对应 `vitepress dev|build|preview site`。

---

## 3. 目录结构（固定骨架）

```
<repo>/
├── project.config.ts          # 单一配置源：站名/导航/侧栏/base/版权/插件开关
├── package.json               # 三条脚本 + 依赖
├── pnpm-workspace.yaml, pnpm-lock.yaml
├── document/                  # 全部正文 Markdown（写内容的人只碰这里）
│   ├── index.md               # 首页
│   ├── projects/              # 【主体】按项目组织，不按内容类型分栏
│   │   ├── index.md           # 项目地图（大项目总览）
│   │   ├── <大项目 slug>/
│   │   │   ├── index.md       # 大项目首页（目标 / 状态 / 小项目列表）
│   │   │   └── <小项目 slug>/
│   │   │       ├── index.md   # 小项目首页
│   │   │       └── *.md       # 该小项目下的文章
│   │   └── ...
│   ├── notes/                 # 跨项目的工程札记（可选卷）
│   └── about/                 # 关于本站
├── site/.vitepress/
│   ├── config/
│   │   ├── index.ts           # VitePress 入口：读 project.config.ts 生成完整配置
│   │   ├── schema.ts          # defineProject 类型定义
│   │   ├── sidebar.ts         # 扫 document/ 自动生成侧栏
│   │   ├── build-info.ts      # 页脚构建印记
│   │   └── article-code-theme.ts
│   ├── components/            # 全局 Vue 组件（见 §9）
│   ├── plugins/               # Markdown 插件（见 §10）
│   ├── public/                # favicon、字体、静态图
│   ├── theme/
│   │   ├── index.ts           # 主题入口：继承 DefaultTheme + 插槽注入 + 全局注册
│   │   ├── custom.css         # 品牌令牌、字体栈、明暗双主题
│   │   ├── interactive.css    # 字号档 + 拖拽手柄
│   │   ├── article-code.css   # 正文代码块
│   │   └── article-quote.css  # 正文引用块
│   └── cache/                 # 本地搜索索引（构建产物，不入库）
└── .github/workflows/
    ├── deploy.yml
    └── pdf-export.yml
```

关键约束：**正文只放 `document/`，站点代码只放 `site/`**。`srcDir` 指向 `document/`。不允许正文里写站点路径，也不允许主题代码里硬编码章节内容。

---

## 4. 单一配置源 `project.config.ts`

AI 必须把用户可改的东西收敛到这一个文件，用 `defineProject()` 做类型约束。至少包含：

```ts
export default defineProject({
  name: 'your-site',
  title: { 'zh-CN': '...' },
  description: { 'zh-CN': '...' },
  base: '/your-site/',
  copyright: '...',
  documentsDir: 'document',
  siteDir: 'site',
  locales: [{ code: 'zh-CN', label: '中文', default: true }],
  nav: { 'zh-CN': [/* 顶栏，用下拉收拢项目入口 */] },
  // 【核心】大项目 → 小项目的树：侧栏卷、首页项目网格、项目树、面包屑都从这里生成
  projects: [
    {
      slug: 'wavebench', code: 'P-01', name: '...', summary: '...', status: 'active',
      subprojects: [
        { slug: 'front-end', code: 'S-01', name: '...', summary: '...', status: 'active' },
      ],
    },
  ],
  sidebar: {
    // 这里只放非项目卷（notes / about）；项目卷由 generateSidebar() 自动生成
    volumes: [/* { name, srcDir, urlPrefix } */],
    extra: { '/page': [/* 特定页的补充侧栏 */] },
  },
  github: { owner, repo, branch: 'main', documentsPath: 'document' },
  build: { concurrency: 4, rootPages: ['index.md'] },
  plugins: { codeFold: true, kbd: true, math: false },
  favicon: '/your-site/favicon.ico',
  homeBanner: { 'zh-CN': '...' },
})
```

`site/.vitepress/config/index.ts` 读它并生成：locales、nav、`editLink.pattern`、`ignoreDeadLinks` 白名单、`head` 内联防闪脚本、`cleanUrls`、`lastUpdated`。**新增导航/卷时只改 `project.config.ts`**，不要在 config 里另写一份。

侧栏由 `sidebar.ts` 扫描生成；笔记数量多时用 `chunkFlatFiles: 20` 按编号分段，当前段自动展开，避免侧栏被上百篇笔记撑爆。

---

## 5. UI 分割（按此布局实现）

```
┌──────────────────────────────────────────────────────────────┐
│ 顶栏：站名 │ 主导航 │ 搜索 │ 字号切换 │ 外观 │ GitHub │ 汉堡   │ 64px
├──────────────┬───────────────────────────────┬───────────────┤
│ 左侧栏        │ 正文                          │ 右大纲 (TOC)  │
│ 卷 → 章树     │ 页头 + 步骤流 + 状态标签 +     │ 当前页标题树  │
│ 可拖拽 240–480│ 代码块 + 引用 + 章节导航       │ 可拖拽 180–360│
│ (默认 272)    │ 最大阅读宽度约 760px           │ (默认 256)    │
└──────────────┴───────────────────────────────┴───────────────┘
```

- 左栏宽度用 `--vp-sidebar-width`（VitePress 全链路消费，改一个变量联动侧栏/正文 padding/顶栏对齐）。
- 右栏宽度用自定义 `--vp-aside-width`，覆盖 `.VPDoc.has-aside .aside` 的 `max-width`，`.aside-container` 用 `calc(var(--vp-aside-width) - 32px)`。
- 拖拽手柄：`8px` 透明命中热区，中间 `1px` 细线，hover/拖拽时 `2px` 品牌色；左 handle `fixed`，右 handle 运行时注入 `.aside`（`absolute`），路由切换后用 `MutationObserver` 重新注入。
- **宽度计算用位移法**（`e.clientX - startX`），不要用绝对坐标；宽屏居中布局下绝对坐标会把居中偏移算进去导致宽度暴涨。
- 双击手柄重置；宽度写 `localStorage`；首屏防闪由 `config/index.ts` 的 `head` 内联脚本在 hydration 前注入变量。
- 断点：`<960px` 左栏沉为抽屉并隐藏手柄；`<1280px` 隐藏右大纲；右 handle 仅 `≥1280px` 显示。
- 顶栏挂 `NavSpinner`（路由切换指示）、`ReadingProgress`；正文字号切换器同时挂在 desktop 与 mobile 导航。

---

## 6. 首页骨架（顺序固定）

1. **Hero**：左侧多行标题 + 一句话副标题 + 3 个按钮；右侧一张"记录卡"视觉（见 §1.2 的原创要求）。
2. **阅读入口横幅**：一句话告诉新读者第一站去哪，带箭头链接。
3. **项目网格**：每个大项目一张细线卡片，含 `P-01` 编号、项目名、一句话说明、状态与小项目数。数据来自 `project.config.ts` 的 `projects`，**不要在首页手写卡片**。不用彩色大卡片。
4. **项目树**：把 `projects` 渲染成两层树——大项目为粗行，小项目缩进一层，每行带 `S-01` 编号、名称和状态。层级靠缩进 + 编号 + 细线表达，不靠颜色；末端一句自己的态度句。
5. **页脚**：构建印记（生成器 + 版本 + 提交号）+ 版权。

---

## 7. 视觉系统

### 7.1 先写 `DESIGN.md`

动手写 CSS 前，先建 `DESIGN.md` 记录：母题（换一个，不要再叫"工程档案"）、强调色/底色/文字色/暗色对应值、字体栈、每条设计决策的一句话理由。**禁止在未定义令牌前直接写样式。**

### 7.2 令牌结构（同构，取值自己定）

```
--vp-c-brand-1 / 2 / 3, --vp-c-brand-soft / soft-2   # 强调色，只用于边框/进度/hover/链接，不通篇铺
--vp-c-bg, --vp-c-bg-soft, --vp-c-bg-soft-up, --vp-c-bg-elv
--vp-c-text-1 / 2 / 3
--vp-c-divider, --vp-c-border
--vp-sidebar-width, --vp-aside-width
字体栈：system-ui, -apple-system, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei', ...
终端独立配色：--term-bg-from, --term-bg-to, --term-cmd, --term-ok, --term-out ...
```

规则：暖中性底 + 深墨色文字 + 单一强调色；明暗两套都要读得舒服；**暗色沿用同一强调色系，不要切成霓虹蓝**；代码块始终深色，不随站点明暗切换。

`custom.css` 的导入顺序：`custom.css` → `interactive.css` → `article-code.css` → `article-quote.css`（后两者要覆盖基础规则）。

### 7.3 字号五档

`FontSizeSwitcher` 切 `documentElement.dataset.fontSize`，用 **CSS `zoom`** 整页缩放：`0.85 / 0.92 / 1 / 1.08 / 1.16`，不要只放大正文（会造成正文与组件割裂）。首屏内联脚本提前设值防闪。

---

## 8. 交互机制清单

- 阅读进度条（`layout-top` 插槽）。
- 左右侧栏拖拽 + 双击重置 + localStorage 持久化 + 首屏防闪。
- 字号五档 + 持久化 + 防闪。
- 本地搜索：minisearch 建索引，搜索按钮显示快捷键提示。
- 代码折叠（用 `<details>` 或插件）、代码语言标签、C++ 模板转义、kbd 键帽、语言别名。
- GitHub 链接重写：站内指向仓库源码/补丁的相对链接改成 GitHub URL；`ignoreDeadLinks` 给 `.patch/.py/.sh/.txt` 等非页面资源开白名单。
- GitHub 编辑链接：`editLink.pattern` 由 `project.config.ts` 的 `github` 拼出。

---

## 9. Markdown 全局组件（在 `enhanceApp` 注册）

| 组件 | 用途 |
|---|---|
| `StatusTag` | 状态标签：证据四档 `verified / partial / planned / blocked` + 项目四档 `active / maintenance / paused / done`，每档一个稳定颜色 |
| `StepFlow` + `StepItem` | 把线性步骤包装成带序号的流程块 |
| `RoadMap` + `RoadMapPhase` | 阶段/路线总览，带进度标记 |
| `ChapterNav` + `ChapterLink` | 章末上一章/下一章导航 |
| `PageHeader` | 正文页头（标题、状态、元信息） |
| `InfoCard` | 提示/证据卡片 |
| `ProjectGrid` | 首页大项目网格，直接读 `projects` 配置 |
| `ProjectTree` | 首页两层项目树（大项目 → 小项目），直接读 `projects` 配置 |
| `ProjectBreadcrumb` | 自动显示「项目 / 大项目 / 小项目 / 当前页」路径，置于正文前 |

组件接口名可沿用；**组件里渲染的文案一律来自 Markdown 传入的 props，不许硬编码参考站内容**。

---

## 10. 部署

- `.github/workflows/deploy.yml`：pnpm install → `pnpm build` → 上传 `site/.vitepress/dist` → GitHub Pages，注意设置正确的 `base`。
- `.github/workflows/pdf-export.yml`：把 `document/` 编成 PDF，产物带生成时间与提交号。
- 页脚构建印记由 `build-info.ts` 生成，格式自定但必须含版本标识。

---

## 11. 执行顺序（AI 按此推进）

1. 读本文件 + 检查 `DESIGN.md` 是否存在；不存在就先写它（§7.1）。
2. 建目录骨架（§3）与 `package.json`（§2）。
3. 写 `project.config.ts` + `schema.ts`（§4）——**这是唯一配置源，先定它**。
4. 写 `site/.vitepress/config/index.ts` 与 `sidebar.ts`。
5. 写主题入口 + 四个 CSS（§5 / §7 / §8）。
6. 写交互组件（进度条、双栏拖拽、字号切换、首页视觉、横幅、系统图）。
7. 写全局组件与 Markdown 插件（§9 / §10）。
8. 写 CI（§10）。
9. 写三篇示例正文占位：`document/index.md`、`guide/01-roadmap.md`、`tutorial/01-start.md`，用来验证布局与组件，正文内容必须原创。
10. `pnpm install && pnpm build`，本地起 `pnpm dev` 自检。

---

## 12. 验收清单（交付前逐条核）

- [ ] 顶栏 / 左栏 / 正文 / 右大纲四区齐全，断点行为正确。
- [ ] 左右侧栏都能拖拽、能双击重置、刷新后宽度保持、首屏不闪。
- [ ] 字号五档切换后**整页**（含组件）一起缩放。
- [ ] 首页五段骨架齐全，视觉卡片是原创内容。
- [ ] 侧栏按卷自动分组，笔记多时按 20 篇分段。
- [ ] 本地搜索可用，代码块深色且可折叠，kbd/语言标签生效。
- [ ] 状态标签四档口径统一，颜色语义稳定。
- [ ] `project.config.ts` 是唯一配置源，改导航不需要动其他文件。
- [ ] `pnpm build` 通过，无死链报错。
- [ ] 全站搜索不到 `RK-Forge`、`FIELD MANUAL`、`ROCKCHIP` 等参考站品牌词， CSS 里没有照抄的色值。
- [ ] `DESIGN.md` 与设计令牌一致。
- [ ] 侧栏按「大项目 → 小项目」成树：每个大项目一个卷，小项目是带编号的分组，组内才是文章。
- [ ] 首页项目网格与项目树都来自 `projects` 配置，新增项目不需要改首页 Markdown。
- [ ] 正文页顶部有自动面包屑，能看出当前页属于哪个大项目、哪个小项目。
- [ ] 大项目首页有明确目标与小项目入口；小项目首页说明它单独解决什么问题。
