---
title: 多设备时间对齐的三种时间
description: 采样率数字本身不能保证两台设备落在同一把尺子上。
---

<PageHeader code="S-02 / 01" title="多设备时间对齐的三种时间" meta="概念记录">
  <template #status><StatusTag status="partial" text="暂停前结论" /></template>
</PageHeader>

采样率写着 2.4 MSPS，不代表两秒后你采到的就是第 4,800,000 个点。晶振有偏差、时间戳有延迟、触发有抖动。

| 名称 | 回答什么 | 常见坑 |
|---|---|---|
| 采样时钟 | 下一个点什么时候采 | 用接口描述符里的理论值代替实测 |
| 参考时钟 | 两台设备的时间尺是否同一把 | 各用各的内部晶振，事后硬对齐 |
| 时间戳 | 这个点对应外部世界的哪一刻 | 把软件打点时间当成模拟量到达时间 |

<InfoCard title="先测再算" kind="note">

拿频率计量参考输入，把读数写进 `meta.json`。不要用配置里写的 10.00 MHz 去反推结果——那是愿望，不是测量。

</InfoCard>

<ChapterNav>
  <ChapterLink href="/wavebench/projects/lab-rack/network" dir="prev">S-02 网络与时钟分发</ChapterLink>
  <ChapterLink href="/wavebench/projects/toolkit" dir="next">P-03 工具箱</ChapterLink>
</ChapterNav>
