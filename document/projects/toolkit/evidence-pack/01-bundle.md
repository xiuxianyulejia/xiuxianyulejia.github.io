---
title: 一个包该装什么
description: 配置、原始样本、元数据、由样本直接生成的图，四样缺一不可。
---

<PageHeader code="S-02 / 01" title="一个包该装什么" meta="归档清单">
  <template #status><StatusTag status="partial" text="维护中" /></template>
</PageHeader>

<InfoCard title="最小证据包" kind="evidence">

- `config.yaml`：输入参数，写完不改。
- `raw.bin`：原始样本，永不修改。
- `meta.json`：实际采样率、参考状态、运行时钟读数。
- `figures/`：由 `raw.bin` 直接生成的图。

</InfoCard>

少了原始文件，图就只是图；少了元数据，数字就没有条件；少了配置，别人无法重做。四样一起打包，才叫证据。

<ChapterNav>
  <ChapterLink href="/wavebench/projects/toolkit/evidence-pack" dir="prev">S-02 证据归档器</ChapterLink>
  <ChapterLink href="/wavebench/notes" dir="next">工程笔记</ChapterLink>
</ChapterNav>
