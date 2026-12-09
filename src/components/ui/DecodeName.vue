<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'

// Efeito de "decodificação": os caracteres trocam por símbolos até revelar o texto final.
// Funciona com toque (sem mouse) e roda de novo ao tocar no nome.
const props = defineProps<{ text: string; start?: boolean }>()

const CHARSET = '01<>/{}[]#%&*+=?$@'
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const FRAME_MS = 40

const chars = ref<string[]>([...props.text])
let timer: number | undefined

function randomChar() {
  return CHARSET[Math.floor(Math.random() * CHARSET.length)]!
}

function decode() {
  window.clearInterval(timer)
  const target = [...props.text]

  if (reduceMotion) {
    chars.value = target
    return
  }

  // cada letra resolve em um frame diferente, da esquerda para a direita
  const resolveAt = target.map((c, i) => (c === ' ' ? 0 : 5 + i * 3 + Math.floor(Math.random() * 4)))
  const last = Math.max(...resolveAt)
  let frame = 0

  timer = window.setInterval(() => {
    frame++
    chars.value = target.map((c, i) => {
      if (c === ' ') return ' '
      return frame >= resolveAt[i]! ? c : randomChar()
    })
    if (frame >= last) {
      window.clearInterval(timer)
      chars.value = target
    }
  }, FRAME_MS)
}

watch(
  () => props.start,
  (ready) => {
    if (ready) decode()
  },
  { immediate: true },
)

onBeforeUnmount(() => window.clearInterval(timer))
</script>

<template>
  <h1 class="cursor-pointer select-none" :aria-label="text" @click="decode">
    <span v-for="(c, i) in chars" :key="i" aria-hidden="true" class="inline-block">{{ c === ' ' ? ' ' : c }}</span>
  </h1>
</template>
