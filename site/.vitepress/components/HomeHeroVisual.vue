<script setup lang="ts">
// 原创视觉：频谱记录卡。借用「记录卡」的结构模式（页眉 / 网格 / 引线 / 底部三行结论），
// 主题物件、标注、数值、文字全部为本站自造，不复用参考站任何素材。
const gridX = [88, 152, 216, 280, 344, 408, 472]
const gridY = [104, 140, 176, 212, 248]
const spectrum =
  '60,244 76,240 92,236 108,231 124,226 140,220 156,214 172,208 188,203 204,198 220,192 236,187 252,181 268,176 284,171 300,167 316,162 332,158 348,153 364,149 380,146 396,150 412,158 428,168 444,174 460,178 476,181 492,184 508,186'
</script>

<template>
  <div class="wb-record">
    <svg viewBox="0 0 560 380" role="img" aria-label="原创频谱记录卡：14.25 兆赫载波的采样记录">
      <rect x="18" y="14" width="524" height="352" rx="2" fill="var(--vp-c-bg-elv)" stroke="var(--vp-c-border)" />
      <line x1="18" y1="62" x2="542" y2="62" stroke="var(--vp-c-border)" />

      <text x="38" y="42" fill="var(--vp-c-text-1)" font-size="14" font-weight="700" letter-spacing="2">SPECTRUM RECORD</text>
      <text x="524" y="42" text-anchor="end" fill="var(--vp-c-text-3)" font-size="11" font-family="var(--vp-font-mono)">CAL-2026-0417</text>

      <g stroke="var(--vp-c-divider)" stroke-width="1">
        <line v-for="x in gridX" :key="'x' + x" :x1="x" y1="76" :x2="x" y2="260" />
        <line v-for="y in gridY" :key="'y' + y" x1="60" :y1="y" x2="526" :y2="y" />
      </g>

      <g fill="var(--vp-c-text-3)" font-size="10" font-family="var(--vp-font-mono)">
        <text x="60" y="74">0</text>
        <text x="200" y="74">5 MHz</text>
        <text x="352" y="74">10 MHz</text>
        <text x="500" y="74">15 MHz</text>
        <text x="20" y="108">−40</text>
        <text x="20" y="180">−70</text>
        <text x="20" y="252">−100</text>
      </g>

      <polyline :points="spectrum" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="2" stroke-linejoin="round" />
      <path :d="`${spectrum} 508,260 60,260 Z`" fill="var(--vp-c-brand-soft)" opacity="0.55" />

      <circle cx="380" cy="146" r="4" fill="var(--vp-c-brand-1)" />
      <path d="M380 146 L412 112 L470 112" fill="none" stroke="var(--vp-c-brand-1)" stroke-width="1" />
      <text x="474" y="116" fill="var(--vp-c-text-1)" font-size="11">载波 14.25 MHz</text>

      <circle cx="150" cy="215" r="3" fill="var(--vp-c-text-3)" />
      <path d="M150 215 L118 234 L60 234" fill="none" stroke="var(--vp-c-text-3)" stroke-width="1" />
      <text x="64" y="228" fill="var(--vp-c-text-2)" font-size="11">噪声底 −96 dBm</text>

      <line x1="18" y1="278" x2="542" y2="278" stroke="var(--vp-c-border)" />
      <g font-size="12" font-family="var(--vp-font-mono)">
        <text x="38" y="302" fill="var(--vp-c-text-3)">01 / 前端</text>
        <text x="222" y="302" fill="var(--vp-c-text-1)">LOCKED</text>
        <line x1="38" y1="312" x2="522" y2="312" stroke="var(--vp-c-divider)" />

        <text x="38" y="330" fill="var(--vp-c-text-3)">02 / 参考时钟</text>
        <text x="222" y="330" fill="var(--vp-c-text-1)">10.00 MHz</text>
        <line x1="38" y1="340" x2="522" y2="340" stroke="var(--vp-c-divider)" />

        <text x="38" y="356" fill="var(--vp-c-text-3)">03 / 输出流</text>
        <text x="222" y="356" fill="var(--vp-c-text-1)">2.40 MSPS</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.wb-record {
  width: 100%;
  max-width: 560px;
}
svg {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 12px 26px rgb(0 0 0 / 6%));
}
</style>
