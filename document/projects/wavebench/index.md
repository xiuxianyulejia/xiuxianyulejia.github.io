---
title: 项目首页
code: P-01
description: 从探头到分析脚本，搭一条能写进报告的采样链路。
---

<PageHeader code="P-01 / PROJECT" title="WaveBench 信号实验台" meta="主线项目 · 2026-04 至今">
  <template #status><StatusTag status="active" text="进行中" /></template>
</PageHeader>

**一句话**：从探头到分析脚本，搭一条能写进报告的采样链路。

这条主线不追求"跑通一个 demo"。它假设最终要把一台采样站交到别人手里，对方能照文档重做，并且知道哪些数字可以写进报告、哪些只能留在日志里。

<InfoCard title="主线的完成标准" kind="evidence">

- 原始样本、配置、元数据同目录归档。
- 每个结论都能追溯到一次可复现的测量。
- 画出波形不算测对信号——这是本项目最常提醒自己的一句话。

</InfoCard>

## 小项目

| 编号 | 小项目 | 单独解决什么 | 状态 |
|---|---|---|---|
| S-01 | 前端与参考时钟 | 让进到 ADC 的信号和时钟是可信的 | 进行中 |
| S-02 | 数据与落盘 | 把样本变成可长期复核的证据包 | 进行中 |
| S-03 | 谱分析 | 不靠默认参数把谱算对 | 维护中 |

<ProjectTree />

## 从哪开始

<StepFlow title="推荐阅读顺序">

<StepItem>

先读 [前端与参考时钟](./front-end/) 的小项目首页，理解"锁定"为什么是前置条件。

</StepItem>

<StepItem>

再按 [第一次点亮](./front-end/01-first-light.md) 走一遍，把第一串样本画成图。

</StepItem>

<StepItem>

最后进 [谱分析](./analysis/)，看窗函数与分辨率怎么影响结论。

</StepItem>

</StepFlow>

<ChapterNav>
  <ChapterLink href="/wavebench/projects/" dir="prev">项目地图</ChapterLink>
  <ChapterLink href="/wavebench/projects/wavebench/front-end" dir="next">S-01 前端与参考时钟</ChapterLink>
</ChapterNav>
