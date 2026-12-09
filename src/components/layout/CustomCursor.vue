<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'

const ring = ref<HTMLElement | null>(null)
let cleanup: (() => void) | undefined

onMounted(() => {
  const el = ring.value
  // só em dispositivos com mouse de verdade (com hover); em toque o cursor padrão não existe
  if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  document.documentElement.classList.add('custom-cursor')

  // começa invisível: só aparece quando um mouse se mexe de fato
  gsap.set(el, { opacity: 0 })
  let visible = false

  const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
  const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })

  const show = () => {
    if (visible) return
    visible = true
    gsap.to(el, { opacity: 1, duration: 0.2 })
  }
  const hide = () => {
    visible = false
    gsap.to(el, { opacity: 0, duration: 0.2 })
  }

  const onPointerMove = (e: PointerEvent) => {
    // ignora toques e canetas, que também geram movimentos
    if (e.pointerType !== 'mouse') return
    show()
    xTo(e.clientX)
    yTo(e.clientY)
  }
  const onOver = (e: Event) => {
    if ((e.target as HTMLElement).closest('a, button')) gsap.to(el, { scale: 1.8, duration: 0.3 })
  }
  const onOut = (e: Event) => {
    if ((e.target as HTMLElement).closest('a, button')) gsap.to(el, { scale: 1, duration: 0.3 })
  }

  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('touchstart', hide, { passive: true })
  document.documentElement.addEventListener('mouseleave', hide)
  document.addEventListener('mouseover', onOver)
  document.addEventListener('mouseout', onOut)

  cleanup = () => {
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('touchstart', hide)
    document.documentElement.removeEventListener('mouseleave', hide)
    document.removeEventListener('mouseover', onOver)
    document.removeEventListener('mouseout', onOut)
    document.documentElement.classList.remove('custom-cursor')
  }
})

onUnmounted(() => cleanup?.())
</script>

<template>
  <div
    ref="ring"
    class="pointer-events-none fixed left-0 top-0 z-90 -ml-4.5 -mt-4.5 h-9 w-9 rounded-full border border-dashed border-destaque/80 opacity-0"
  />
</template>
