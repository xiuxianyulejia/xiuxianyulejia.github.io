---
title: 数据与落盘
code: S-02
description: 环形缓冲、原始样本与元数据同目录归档。
---

<PageHeader code="P-01 / S-02" title="数据与落盘" meta="WaveBench 下的小项目">
  <template #status><StatusTag status="active" text="进行中" /></template>
</PageHeader>

**单独解决什么**：把一串样本变成半年后还能复核的证据包。

这里的关键不是写文件，而是决定**什么不许改**：原始数据一旦落盘就不做事后平滑；参数改动不覆盖旧配置，而是新建目录。

<InfoCard title="目录约定" kind="note">

```text
runs/<date>-<topic>/
├── config.yaml      输入参数，写完不改
├── raw.bin          int16 小端，无头
├── meta.json        实际采样率 / 参考状态 / 时钟读数 / 版本
└── figures/         由 raw.bin 直接生成的图
```

</InfoCard>

## 文章

- [落盘格式定版](./01-storage-format.md) — 为什么元数据不塞进二进制头。

<ChapterNav>
  <ChapterLink href="/wavebench/projects/wavebench" dir="prev">P-01 项目首页</ChapterLink>
  <ChapterLink href="/wavebench/projects/wavebench/pipeline/01-storage-format" dir="next">落盘格式定版</ChapterLink>
</ChapterNav>
