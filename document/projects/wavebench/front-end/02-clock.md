---
title: 时钟没有锁定
description: 采样链路看似在工作，实际输出的是一串没有时间基准的数字。
---

<PageHeader code="S-01 / 02" title="时钟没有锁定" meta="故障复盘 · 时序">
  <template #status><StatusTag status="verified" /></template>
</PageHeader>

## 现象

采集程序正常退出，`raw.bin` 大小正确，画出来的图看起来"有点周期"。换一个信号源，图几乎不变。

## 触发条件

- 外部参考接到了前端板，但采集卡的参考输入仍选内部晶振。
- 配置里写了 `reference: external-10mhz`，硬件跳线却还在 `INT` 一侧。

## 证据

```text fold title="展开当次原始日志"
[link]  reference source ........ internal (requested: external)
[link]  pll lock ................... false
[adc]   stream start ............... 2.400 MSPS (nominal)
[adc]   samples .................... 8192 / 8192
```

## 消除路径

<StepFlow title="已固化为检查项">

<StepItem>

采集脚本启动阶段读取锁定寄存器，未锁定直接退出。

</StepItem>

<StepItem>

实际参考源与锁定状态写进 `meta.json`，与样本同目录归档。

</StepItem>

<StepItem>

在「第一次点亮」章节加入这条前置检查。

</StepItem>

</StepFlow>

<InfoCard title="残余风险" kind="warning">

锁定寄存器读取依赖固件版本。固件太旧可能永远返回 `false`——这类情况标记为受阻，不做软件绕过。

</InfoCard>

<ChapterNav>
  <ChapterLink href="/wavebench/projects/wavebench/front-end/01-first-light" dir="prev">第一次点亮</ChapterLink>
  <ChapterLink href="/wavebench/projects/wavebench/pipeline" dir="next">S-02 数据与落盘</ChapterLink>
</ChapterNav>
