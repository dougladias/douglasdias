<script setup lang="ts">
import { ref } from 'vue'
import { gsap } from 'gsap'

const props = defineProps<{ text: string }>()

const root = ref<HTMLElement | null>(null)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const MAGNET_RADIUS = 180 // distância em que a letra começa a ser atraída
const MAGNET_STRENGTH = 14 // quanto a letra se desloca no máximo

const gradient = 'radial-gradient(circle 260px at var(--mx, 50%) var(--my, 50%), #ffffff 0%, #f2f0ea 35%, #3d4048 85%)'

function onMove(e: PointerEvent) {
  const h = root.value
  if (!h) return

  // foco de luz dentro das letras
  const rect = h.getBoundingClientRect()
  h.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  h.style.setProperty('--my', `${e.clientY - rect.top}px`)

  if (reduceMotion) return

  // atração magnética: usa offsetLeft/offsetWidth, que não mudam com o transform
  h.querySelectorAll<HTMLElement>('.letter').forEach((el) => {
    const cx = rect.left + el.offsetLeft + el.offsetWidth / 2
    const cy = rect.top + el.offsetTop + el.offsetHeight / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.hypot(dx, dy) || 1
    const force = Math.max(0, 1 - dist / MAGNET_RADIUS)

    gsap.to(el, {
      x: (dx / dist) * force * MAGNET_STRENGTH,
      y: (dy / dist) * force * MAGNET_STRENGTH,
      duration: 0.5,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  })
}

function onLeave() {
  const h = root.value
  if (!h) return
  h.style.setProperty('--mx', '-999px')
  h.style.setProperty('--my', '-999px')
  h.querySelectorAll<HTMLElement>('.letter').forEach((el) => {
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' })
  })
}
</script>

<template>
  <h1
    ref="root"
    :aria-label="props.text"
    class="relative inline-flex flex-wrap pb-[0.2em] -mb-[0.2em] text-transparent bg-clip-text"
    :style="{ backgroundImage: gradient, WebkitBackgroundClip: 'text' }"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <span
      v-for="(letter, i) in props.text.split('')"
      :key="i"
      aria-hidden="true"
      class="letter inline-block whitespace-pre"
    >{{ letter }}</span>
  </h1>
</template>
