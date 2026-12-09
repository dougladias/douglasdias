<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap } from 'gsap'
import { useAppStore } from '@/stores/app'

const { t } = useI18n()
const app = useAppStore()

const overlay = ref<HTMLElement | null>(null)
const logo = ref<SVGElement | null>(null)
const name = ref<HTMLElement | null>(null)
const counter = ref<HTMLElement | null>(null)
const bar = ref<HTMLElement | null>(null)

onMounted(() => {
  const el = overlay.value
  if (!el) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const progress = { value: 0 }
  const dur = (s: number) => (reduceMotion ? 0 : s)

  const tl = gsap.timeline({ onComplete: () => app.finishLoading() })

  // entrada: losango gira e surge, depois o nome aparece
  tl.from(logo.value, { scale: 0, rotate: -90, opacity: 0, duration: dur(0.8), ease: 'back.out(1.6)' })
    .from(name.value?.children ?? [], {
      y: 18,
      opacity: 0,
      duration: dur(0.5),
      stagger: 0.04,
      ease: 'power3.out',
    }, '-=0.3')
    // contagem e barra de progresso
    .to(progress, {
      value: 100,
      duration: dur(1.6),
      ease: 'power2.inOut',
      onUpdate: () => {
        if (counter.value) counter.value.textContent = String(Math.round(progress.value)).padStart(3, '0')
        if (bar.value) bar.value.style.transform = `scaleX(${progress.value / 100})`
      },
    }, '-=0.4')
    // saída: a tela sobe
    .to(el, { yPercent: -100, duration: dur(0.9), ease: 'power4.inOut' })
    .set(el, { display: 'none' })
})
</script>

<template>
  <div
    ref="overlay"
    class="fixed inset-0 z-100 flex flex-col items-center justify-center bg-fundo bg-[radial-gradient(rgba(242,240,234,0.14)_1px,transparent_1px)] bg-[length:28px_28px]"
  >
    <!-- losango da marca -->
    <svg ref="logo" viewBox="0 0 24 24" class="h-16 w-16" aria-hidden="true">
      <polygon points="12,1 23,12 12,23 1,12" fill="#f2f0ea" />
      <polygon points="12,7 17,12 12,17 7,12" fill="#0c0d10" />
    </svg>

    <p ref="name" class="mt-6 flex gap-[0.02em] text-3xl font-semibold tracking-tight text-texto md:text-4xl">
      <span v-for="(letter, i) in 'douglasdias'" :key="i" class="inline-block">{{ letter }}</span>
    </p>

    <!-- barra de progresso -->
    <div class="mt-10 h-px w-[min(60vw,240px)] bg-borda">
      <div ref="bar" class="h-full origin-left bg-destaque" style="transform: scaleX(0)" />
    </div>

    <div class="mt-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-muted">
      <span>{{ t('loader.label') }}</span>
      <span ref="counter" class="tabular-nums text-destaque">000</span>
    </div>
  </div>
</template>
