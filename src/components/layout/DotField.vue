<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const canvas = ref<HTMLCanvasElement | null>(null)

const SPACING = 28 // distância entre os pontos
const INFLUENCE = 180 // raio de influência do cursor
const PUSH = 14 // quanto os pontos são empurrados

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const pointer = { x: -9999, y: -9999 }

let ctx: CanvasRenderingContext2D | null = null
let width = 0
let height = 0
let raf = 0

// versão leve só para celular: pontos mais espaçados, resolução menor e 30 quadros por segundo
let light = false
let spacing = SPACING
let lastFrame = 0

function draw(time: number) {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)

  const cols = Math.ceil(width / spacing) + 1
  const rows = Math.ceil(height / spacing) + 1

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let x = c * spacing
      let y = r * spacing

      const dx = x - pointer.x
      const dy = y - pointer.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      const influence = Math.max(0, 1 - dist / INFLUENCE)

      // pontos perto do cursor são empurrados para longe dele
      if (influence > 0 && dist > 0) {
        const push = influence * influence * PUSH
        x += (dx / dist) * push
        y += (dy / dist) * push
      }

      // onda lenta que atravessa a malha
      const wave = (Math.sin(c * 0.3 + r * 0.22 + time * 0.0011) + 1) / 2

      const alpha = 0.1 + wave * 0.12 + influence * 0.6
      const radius = 1 + influence * 2.2

      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(242, 240, 234, ${alpha})`
      ctx.fill()
    }
  }
}

function resize() {
  const el = canvas.value
  if (!el) return
  light = window.matchMedia('(max-width: 767px)').matches
  spacing = light ? 40 : SPACING
  const dpr = light ? Math.min(window.devicePixelRatio || 1, 1.25) : window.devicePixelRatio || 1
  width = window.innerWidth
  height = window.innerHeight
  el.width = width * dpr
  el.height = height * dpr
  el.style.width = `${width}px`
  el.style.height = `${height}px`
  ctx = el.getContext('2d')
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  if (reduceMotion) draw(0)
}

function onPointerMove(e: PointerEvent) {
  pointer.x = e.clientX
  pointer.y = e.clientY
  if (reduceMotion) draw(0)
}

function onPointerLeave() {
  pointer.x = -9999
  pointer.y = -9999
}

function loop(time: number) {
  raf = requestAnimationFrame(loop)
  if (light && time - lastFrame < 1000 / 30) return
  lastFrame = time
  draw(time)
}

onMounted(() => {
  resize()
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onPointerMove)
  document.addEventListener('mouseleave', onPointerLeave)
  if (!reduceMotion) raf = requestAnimationFrame(loop)
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
  window.removeEventListener('pointermove', onPointerMove)
  document.removeEventListener('mouseleave', onPointerLeave)
})
</script>

<template>
  <canvas ref="canvas" class="pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />
</template>
