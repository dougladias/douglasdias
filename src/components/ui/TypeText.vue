<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'

// Texto digitado letra por letra, com cursor em bloco piscando.
// Roda quando `start` ficar verdadeiro, depois de `delay` ms. Tocar no texto repete a digitação.
const props = withDefaults(defineProps<{ text: string; start?: boolean; delay?: number }>(), {
  start: false,
  delay: 0,
})

const TYPE_MS = 45
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const shown = ref('')
let typing: number | undefined
let waiting: number | undefined

function type() {
  window.clearInterval(typing)
  if (reduceMotion) {
    shown.value = props.text
    return
  }
  shown.value = ''
  let i = 0
  typing = window.setInterval(() => {
    i++
    shown.value = props.text.slice(0, i)
    if (i >= props.text.length) window.clearInterval(typing)
  }, TYPE_MS)
}

watch(
  () => props.start,
  (ready) => {
    if (!ready) return
    window.clearTimeout(waiting)
    waiting = window.setTimeout(type, props.delay)
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  window.clearInterval(typing)
  window.clearTimeout(waiting)
})
</script>

<template>
  <p class="cursor-pointer select-none" @click="type">
    <span class="sr-only">{{ text }}</span>
    <span aria-hidden="true">
      <span class="text-muted">&gt; </span>{{ shown }}<span class="type-cursor" />
    </span>
  </p>
</template>

<style scoped>
.type-cursor {
  display: inline-block;
  width: 0.5em;
  height: 0.95em;
  margin-left: 0.1em;
  vertical-align: -0.12em;
  background: #f2f0ea;
  animation: type-blink 1s step-end infinite;
}
@keyframes type-blink {
  50% {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .type-cursor {
    animation: none;
  }
}
</style>
