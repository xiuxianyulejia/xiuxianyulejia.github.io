<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

const DEFAULTS = { left: 272, right: 256 }
const LIMITS = { left: [240, 480], right: [180, 360] }
const KEYS = { left: 'wb-sidebar-width', right: 'wb-aside-width' }
const PROPS = { left: '--vp-sidebar-width', right: '--vp-aside-width' }

type Side = keyof typeof DEFAULTS
const cleanups: Array<() => void> = []
let leftEl: HTMLElement | null = null
let observer: MutationObserver | null = null

function currentWidth(side: Side): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(PROPS[side]).trim()
  const n = Number.parseFloat(raw)
  return Number.isFinite(n) ? n : DEFAULTS[side]
}

function bind(el: HTMLElement, side: Side) {
  let startX = 0
  let startW = 0
  let current = 0
  let dragging = false

  const down = (e: MouseEvent) => {
    if (e.button !== 0) return
    e.preventDefault()
    dragging = true
    startX = e.clientX
    startW = currentWidth(side)
    current = startW
    el.classList.add('is-dragging')
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }

  const move = (e: MouseEvent) => {
    if (!dragging) return
    const [min, max] = LIMITS[side]
    const delta = e.clientX - startX
    // 位移法：宽屏居中布局下不能用绝对坐标
    current = Math.min(max, Math.max(min, startW + (side === 'left' ? delta : -delta)))
    document.documentElement.style.setProperty(PROPS[side], `${current}px`)
  }

  const up = () => {
    if (!dragging) return
    dragging = false
    el.classList.remove('is-dragging')
    document.body.style.cursor = ''
    document.body.style.userSelect = ''
    localStorage.setItem(KEYS[side], String(Math.round(current)))
  }

  const dbl = () => {
    document.documentElement.style.setProperty(PROPS[side], `${DEFAULTS[side]}px`)
    localStorage.removeItem(KEYS[side])
  }

  el.addEventListener('mousedown', down)
  el.addEventListener('dblclick', dbl)
  window.addEventListener('mousemove', move)
  window.addEventListener('mouseup', up)
  cleanups.push(() => {
    el.removeEventListener('mousedown', down)
    el.removeEventListener('dblclick', dbl)
    window.removeEventListener('mousemove', move)
    window.removeEventListener('mouseup', up)
    el.remove()
  })
}

function injectRight() {
  const aside = document.querySelector('.VPDoc .aside') as HTMLElement | null
  if (!aside || aside.querySelector('.wb-resizer--right')) return
  const handle = document.createElement('div')
  handle.className = 'wb-resizer wb-resizer--right'
  handle.title = '拖拽调整右大纲宽度，双击重置'
  aside.appendChild(handle)
  bind(handle, 'right')
}

onMounted(() => {
  leftEl = document.createElement('div')
  leftEl.className = 'wb-resizer wb-resizer--left'
  leftEl.title = '拖拽调整左栏宽度，双击重置'
  document.body.appendChild(leftEl)
  bind(leftEl, 'left')

  injectRight()
  observer = new MutationObserver(injectRight)
  observer.observe(document.body, { childList: true, subtree: true })
})

onUnmounted(() => {
  observer?.disconnect()
  cleanups.forEach((fn) => fn())
  cleanups.length = 0
})
</script>

<template><span aria-hidden="true" /></template>
