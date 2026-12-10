---
title: 一个被推翻的判断
description: 曾被写进教程的"前端噪声"结论，今天被证明是电源纹波。
---

<PageHeader code="S-01 / 01" title="一个被推翻的判断" meta="2026-04-20 · 复盘">
  <template #status><StatusTag status="blocked" text="原结论已撤回" /></template>
</PageHeader>

4 月 17 日的笔记里，我把 −96 dBm 的噪声底归因为"前端放大器自身噪声"。今天把放大器旁路掉，噪声底只降了 0.3 dB；换线性电源后再测，降到 −104 dBm。

所以原来的判断错了。真实原因是采集板上的开关电源纹波耦合进了模拟地。

~~前端放大器是主要噪声源。~~ ← 保留划线，不删除。

<InfoCard title="处理动作" kind="warning">

1. 主线教程里相关句子改成"噪声源需逐项分离"。
2. 故障复盘新增本条，当前状态：部分完成，还没写完整消除路径。
3. 4 月 17 日笔记不改写，只在文末加一行指向本页。

</InfoCard>

<ChapterNav>
  <ChapterLink href="/wavebench/projects/lab-rack/power" dir="prev">S-01 供电与噪声</ChapterLink>
  <ChapterLink href="/wavebench/projects/lab-rack/network" dir="next">S-02 网络与时钟分发</ChapterLink>
</ChapterNav>
