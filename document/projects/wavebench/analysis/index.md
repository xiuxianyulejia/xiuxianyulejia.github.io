---
title: 谱分析
code: S-03
description: FFT 窗函数、分辨率与泄漏的取舍。
---

<PageHeader code="P-01 / S-03" title="谱分析" meta="WaveBench 下的小项目">
  <template #status><StatusTag status="maintenance" text="维护中" /></template>
</PageHeader>

**单独解决什么**：不靠默认参数把谱算对。

采样拿到的只是数字。从这里开始要回答：窗函数为什么选它、FFT 点数够不够、看不见的峰是真没有还是被旁瓣埋了。

<InfoCard title="这条小项目的边界" kind="note">

只记录"怎么把谱算对"，不记录"怎么看谱猜设备"。后者需要领域知识，另开主线。

</InfoCard>

## 文章

- [窗函数选错导致的误判](./01-window-choice.md) — 两个相距 8 kHz 的峰被矩形窗旁瓣盖住。

<ChapterNav>
  <ChapterLink href="/wavebench/projects/wavebench/pipeline" dir="prev">S-02 数据与落盘</ChapterLink>
  <ChapterLink href="/wavebench/projects/wavebench/analysis/01-window-choice" dir="next">窗函数选错导致的误判</ChapterLink>
</ChapterNav>
