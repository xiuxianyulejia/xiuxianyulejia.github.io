---
title: 一个被推翻的判断
description: 曾被写进教程的"前端噪声"结论，今天被证明是电源纹波。
---

<PageHeader code="NOTE / 02" title="一个被推翻的判断" meta="2026-04-20 · 归属 P-02 / S-01">
  <template #status><StatusTag status="blocked" text="已撤回" /></template>
</PageHeader>

4 月 17 日的笔记里，我把 −96 dBm 的噪声底归因为"前端放大器自身噪声"。今天把放大器旁路掉，噪声底只降了 0.3 dB；换线性电源后再测，降到 −104 dBm。

~~前端放大器是主要噪声源。~~ ← 保留划线，不删除。

被推翻的判断留档，比只留正确结论更能让人相信后面的结论。完整的复盘放在 [家庭实验室 / 供电与噪声](../projects/lab-rack/power/01-ripple.md)。

<ChapterNav>
  <ChapterLink href="/wavebench/notes/01-2026-04-17-first-spectrum" dir="prev">第一次看到干净的谱线</ChapterLink>
  <ChapterLink href="/wavebench/about" dir="next">关于本站</ChapterLink>
</ChapterNav>
