---
title: 项目地图
description: 三个大项目，各自一条主线；点进去再按小项目逐层阅读。
---

<PageHeader code="MAP / 00" title="项目地图" meta="个人技术档案 · 按项目组织">
  <template #status><StatusTag status="verified" text="结构已整理" /></template>
</PageHeader>

本站不再按「教程 / 笔记 / 故障」把文章摊成一片。所有主线内容都挂在项目上：**大项目回答"我在做什么"，小项目回答"这一块具体怎么解决"**。

<InfoCard title="怎么读" kind="note">

从上往下扫一眼项目网格，选一条主线点进去；进入大项目后，先看它的首页，再挑一个小项目往下读。每页顶部的路径会告诉你当前位置。

</InfoCard>

<ProjectGrid />

## 层级规则

| 层级 | 编号 | 回答什么 | 例子 |
|---|---|---|---|
| 大项目 | `P-01` | 这是一条什么主线 | WaveBench 信号实验台 |
| 小项目 | `S-01` | 主线里这一块解决什么 | 前端与参考时钟 |
| 文章 | 无编号 | 这一次具体做了什么、证据在哪 | 第一次点亮、噪声底测量 |

<ProjectTree />

<ChapterNav>
  <ChapterLink href="/wavebench/" dir="prev">回到首页</ChapterLink>
  <ChapterLink href="/wavebench/projects/wavebench" dir="next">P-01 WaveBench 信号实验台</ChapterLink>
</ChapterNav>
