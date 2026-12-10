---
title: 第一次看到干净的谱线
description: 外部参考接上以后，14.25 MHz 的峰终于稳定了。
---

<PageHeader code="NOTE / 01" title="第一次看到干净的谱线" meta="2026-04-17 · 归属 P-01 / S-01">
  <template #status><StatusTag status="verified" /></template>
</PageHeader>

上午把参考跳线从 `INT` 换到 `EXT`，`pll lock` 第一次变成 `true`。信号源设 14.25 MHz，−20 dBm，接 30 dB 衰减。

```text
[link]  reference source ........ external-10mhz
[link]  pll lock ................ true
[spec]  peak .................... 14.2496 MHz
[spec]  noise floor ............. -96.2 dBm
```

峰值比设定低 400 Hz。第一反应是晶振偏差，后来发现是信号源面板上两位小数被我读成了整数——它本来就是 14.2496 MHz。

**今天学会的**：先把仪器面板抄进记录，再怀疑世界。

<ChapterNav>
  <ChapterLink href="/wavebench/notes" dir="prev">工程笔记</ChapterLink>
  <ChapterLink href="/wavebench/projects/wavebench/front-end/02-clock" dir="next">S-01 / 时钟没有锁定</ChapterLink>
</ChapterNav>
