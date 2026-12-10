---
title: 供电与噪声
code: S-01
description: 开关电源纹波如何耦合进模拟地，以及怎么量出来。
---

<PageHeader code="P-02 / S-01" title="供电与噪声" meta="家庭实验室下的小项目">
  <template #status><StatusTag status="active" text="进行中" /></template>
</PageHeader>

**单独解决什么**：找出那些看起来像"前端性能有限"、实际是供电问题的读数异常。

这个小项目最值得记的不是成功，而是一次被推翻的结论：我们曾把噪声底归因为前端放大器，后来发现是开关电源纹波耦合进了模拟地。

## 文章

- [一个被推翻的判断](./01-ripple.md) — 从"前端噪声"到"电源纹波"的复盘。

<ChapterNav>
  <ChapterLink href="/wavebench/projects/lab-rack" dir="prev">P-02 项目首页</ChapterLink>
  <ChapterLink href="/wavebench/projects/lab-rack/power/01-ripple" dir="next">一个被推翻的判断</ChapterLink>
</ChapterNav>
