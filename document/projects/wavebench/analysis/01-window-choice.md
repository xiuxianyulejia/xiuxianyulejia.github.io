---
title: 窗函数选错导致的误判
description: 两个相差很近的峰被矩形窗的旁瓣盖住了。
---

<PageHeader code="S-03 / 01" title="窗函数选错导致的误判" meta="2026-04-18 · 分析台">
  <template #status><StatusTag status="verified" /></template>
</PageHeader>

用矩形窗看两个相距 8 kHz 的载波，图上只有一个峰。一度以为是其中一路没输出。

换成 Hann 窗、把 FFT 点数从 4096 提到 16384 后，两个峰分开了。原因不是硬件，是默认窗函数的旁瓣把弱信号埋了。

<InfoCard title="写进教程的一句话" kind="note">

**看不到第二个峰，不等于没有第二个信号。** 先换窗、再加点数，最后才去查硬件。

</InfoCard>

代价是频率分辨率与幅值精度不可兼得。记录里把两次参数都留下，不删前一次——被推翻的判断留档，比只留正确结论更能让人相信后面的结论。

<ChapterNav>
  <ChapterLink href="/wavebench/projects/wavebench/analysis" dir="prev">S-03 谱分析</ChapterLink>
  <ChapterLink href="/wavebench/projects/lab-rack" dir="next">P-02 家庭实验室</ChapterLink>
</ChapterNav>
