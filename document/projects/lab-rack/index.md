---
title: 项目首页
code: P-02
description: 机柜、供电、网络与时钟分发：让设备在同一把尺子上工作。
---

<PageHeader code="P-02 / PROJECT" title="家庭实验室" meta="主线项目 · 基础设施">
  <template #status><StatusTag status="active" text="进行中" /></template>
</PageHeader>

**一句话**：把桌上的设备从"各自能开"变成"在同一把尺子上工作"。

这一条主线不直接产出波形，但它决定了前面那条主线的测量值能不能被信任。供电纹波、参考分发、网络时间同步，都是看起来像环境问题、实际会改写结论的东西。

<InfoCard title="这条主线的边界" kind="note">

只记录与测量置信度直接相关的基础设施。纯粹的稳定性改造（机柜理线、散热风道）不单独立项，只在影响读数时才写进来。

</InfoCard>

## 小项目

| 编号 | 小项目 | 单独解决什么 | 状态 |
|---|---|---|---|
| S-01 | 供电与噪声 | 找出开关电源纹波怎么进入模拟地 | 进行中 |
| S-02 | 网络与时钟分发 | 多设备共参考、时间戳对齐与远程采集 | 暂停 |

## 从哪开始

先看 [供电与噪声](./power/) 的失败复盘：它被推翻过一次结论，正好说明为什么证据要留原始文件。

<ChapterNav>
  <ChapterLink href="/wavebench/projects/" dir="prev">项目地图</ChapterLink>
  <ChapterLink href="/wavebench/projects/lab-rack/power" dir="next">S-01 供电与噪声</ChapterLink>
</ChapterNav>
