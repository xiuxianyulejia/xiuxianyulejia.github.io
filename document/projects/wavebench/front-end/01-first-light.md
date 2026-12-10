---
title: 第一次点亮
description: 从空目录到第一串可信样本，全程留下可复核的原始输出。
---

<PageHeader code="S-01 / 01" title="第一次点亮" meta="预计 90 分钟 · 需要采集卡与信号源">
  <template #status><StatusTag status="verified" /></template>
</PageHeader>

目标很小：让 ADC 连续输出 8192 个点，画成一条曲线，并且能说清楚曲线为什么可信。先别接天线，先接一个已知信号源。

```sh
mkdir -p tools runs/first-light
cd runs/first-light
```

<InfoCard title="为什么先不接真实天线" kind="warning">

真实天线的信号无法预知，你没法判断一条奇怪的曲线是"世界本来如此"还是"你接错了"。先用已知信号把链路误差量出来。

</InfoCard>

```yaml title="runs/first-light/config.yaml" fold
device: virtual-adc-8
sample_rate: 2400000
points: 8192
reference: internal-10mhz
window: hann
source: signal-generator
```

```bash fold title="展开完整命令与输出"
$ python3 tools/capture.py --config runs/first-light/config.yaml
[link]   reference check ............... LOCKED
[adc]    stream start .................. 2.400 MSPS
[adc]    samples ....................... 8192 / 8192
[write]  runs/first-light/raw.bin ...... 16384 bytes
```

看到 `LOCKED` 才算通过。程序没有报错不代表链路成立——它只是把"名义采样率"当成了"实际采样率"。

## 这一步的证据

<InfoCard title="交付清单" kind="evidence">

- `config.yaml`：本次测量的全部输入参数。
- `raw.bin`：untouched 的原始数据，不做事后平滑。
- `meta.json`：实际采样率、时钟状态、运行时间。
- `first-light.png`：由原始文件直接生成的图。

</InfoCard>

<ChapterNav>
  <ChapterLink href="/wavebench/projects/wavebench/front-end" dir="prev">S-01 前端与参考时钟</ChapterLink>
  <ChapterLink href="/wavebench/projects/wavebench/front-end/02-clock" dir="next">时钟没有锁定</ChapterLink>
</ChapterNav>
