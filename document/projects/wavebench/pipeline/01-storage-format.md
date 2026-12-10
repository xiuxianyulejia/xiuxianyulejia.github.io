---
title: 落盘格式定版
description: 原始样本和元数据必须同目录、同版本号，缺一不收。
---

<PageHeader code="S-02 / 01" title="落盘格式定版" meta="2026-04-19 · 讨论记录">
  <template #status><StatusTag status="partial" text="目录结构暂定" /></template>
</PageHeader>

争论了半小时：要不要把元数据塞进二进制头。结论是不塞。

理由很简单——头部格式一改，旧文件全废；独立的 `meta.json` 可以随版本演进，旧文件照样能读。

| 文件 | 角色 | 是否可变 |
|---|---|---|
| `config.yaml` | 输入参数 | 写完不改 |
| `raw.bin` | 原始样本 | 永不修改 |
| `meta.json` | 实际状态 | 字段可增，旧文件不回填 |
| `figures/` | 由样本生成的图 | 可重生成 |

<InfoCard title="暂定" kind="warning">

这里的"定版"只指目录结构，不指字段集合。字段变动记在当次笔记里，不回填旧文件。

</InfoCard>

<ChapterNav>
  <ChapterLink href="/wavebench/projects/wavebench/pipeline" dir="prev">S-02 数据与落盘</ChapterLink>
  <ChapterLink href="/wavebench/projects/wavebench/analysis" dir="next">S-03 谱分析</ChapterLink>
</ChapterNav>
