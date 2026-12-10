---
title: 前端与参考时钟
code: S-01
description: 探头、增益、阻抗匹配、参考与锁定。
---

<PageHeader code="P-01 / S-01" title="前端与参考时钟" meta="WaveBench 下的小项目">
  <template #status><StatusTag status="active" text="进行中" /></template>
</PageHeader>

**单独解决什么**：让进入 ADC 的信号和时钟是可信的，然后才谈得上采样与分析。

这是整条主线的前置条件。没有锁定，采样率只是配置文件里的一个愿望；前端接错，后面所有谱线都要重新解释。

<StepFlow title="这个小项目的固定动作">

<StepItem>

上电后先确认参考锁定，未锁定直接退出，不产出文件。

</StepItem>

<StepItem>

用已知频率、已知幅度的信号源点亮链路，先不接真实天线。

</StepItem>

<StepItem>

把实际参考源、锁定状态与时钟读数写进 `meta.json`。

</StepItem>

</StepFlow>

## 文章

- [第一次点亮](./01-first-light.md) — 从空目录到第一串能画成图的样本。
- [时钟没有锁定](./02-clock.md) — 链路看似工作，实际输出没有时间基准。

<ChapterNav>
  <ChapterLink href="/wavebench/projects/wavebench" dir="prev">P-01 项目首页</ChapterLink>
  <ChapterLink href="/wavebench/projects/wavebench/front-end/01-first-light" dir="next">第一次点亮</ChapterLink>
</ChapterNav>
