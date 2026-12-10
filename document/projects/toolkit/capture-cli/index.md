---
title: 采集命令行
code: S-01
description: 一条命令跑完锁定检查、采样与落盘。
---

<PageHeader code="P-03 / S-01" title="采集命令行" meta="工具箱下的小项目">
  <template #status><StatusTag status="active" text="进行中" /></template>
</PageHeader>

**单独解决什么**：把"先检查锁定、再采样、最后写元数据"从人的记忆变成程序的固定顺序。

它不提供图形界面，也不替你做判断。它只保证：不该产出文件的时候，不产出文件。

## 文章

- [第一条命令](./01-first-command.md) — 从配置到 `raw.bin` 的最小闭环。

<ChapterNav>
  <ChapterLink href="/wavebench/projects/toolkit" dir="prev">P-03 项目首页</ChapterLink>
  <ChapterLink href="/wavebench/projects/toolkit/capture-cli/01-first-command" dir="next">第一条命令</ChapterLink>
</ChapterNav>
