---
title: 第一条命令
description: 从配置到 raw.bin 的最小闭环，并用退出码表达失败。
---

<PageHeader code="S-01 / 01" title="第一条命令" meta="命令设计记录">
  <template #status><StatusTag status="verified" /></template>
</PageHeader>

一条命令要做三件事：检查锁定、采样、写元数据。任何一步失败，退出码非零，且不留下看起来成功的空文件。

```sh fold title="展开命令与输出"
$ python3 tools/capture.py --config runs/first-light/config.yaml
[link]   reference check ............... LOCKED
[adc]    stream start .................. 2.400 MSPS
[adc]    samples ....................... 8192 / 8192
[write]  runs/first-light/raw.bin ...... 16384 bytes
[meta]   runs/first-light/meta.json .... ok
```

<InfoCard title="设计原则" kind="note">

失败要发生在最前面。未锁定时直接退出，比事后在分析报告里写"这次数据可能有问题"有用得多。

</InfoCard>

命令的快捷键约定写进文档：按 [[Ctrl]] + [[Shift]] + [[P]] 打开终端后再运行。

<ChapterNav>
  <ChapterLink href="/wavebench/projects/toolkit/capture-cli" dir="prev">S-01 采集命令行</ChapterLink>
  <ChapterLink href="/wavebench/projects/toolkit/evidence-pack" dir="next">S-02 证据归档器</ChapterLink>
</ChapterNav>
