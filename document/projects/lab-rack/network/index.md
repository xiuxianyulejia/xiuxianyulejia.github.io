---
title: 网络与时钟分发
code: S-02
description: 多设备共参考、时间戳对齐与远程采集。
---

<PageHeader code="P-02 / S-02" title="网络与时钟分发" meta="家庭实验室下的小项目">
  <template #status><StatusTag status="paused" text="暂停" /></template>
</PageHeader>

**单独解决什么**：让两台设备落在同一把时间尺上。

目前暂停，原因不是做完了，而是优先级让给了主线的数据可信度。已有的结论先留在这里，避免下次重做时从头猜。

<InfoCard title="暂停原因" kind="note">

远程采集会引入新的不确定度来源（网络抖动、软件打点延迟），在当前阶段会稀释主线证据的清晰度。等主线的证据包流程稳定后再恢复。

</InfoCard>

## 文章

- [多设备时间对齐的三种时间](./01-time-sync.md) — 采样时钟、参考时钟、时间戳别混为一谈。

<ChapterNav>
  <ChapterLink href="/wavebench/projects/lab-rack/power" dir="prev">S-01 供电与噪声</ChapterLink>
  <ChapterLink href="/wavebench/projects/lab-rack/network/01-time-sync" dir="next">多设备时间对齐的三种时间</ChapterLink>
</ChapterNav>
