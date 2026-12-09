<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { siNestjs, siNextdotjs, siNodedotjs, siDocker, siReact, siTypescript, type SimpleIcon } from 'simple-icons'

const { t } = useI18n()

const orbitIcons: SimpleIcon[] = [siReact, siTypescript, siNodedotjs, siNestjs, siDocker, siNextdotjs]
const RADIUS = 46 // em % do tamanho do container

// Ícone preto some no fundo escuro, então usamos um tom claro
function brandColor(hex: string) {
  return hex === '000000' ? '#f4f4f5' : `#${hex}`
}

function orbitStyle(index: number) {
  const angle = (index / orbitIcons.length) * 360
  return { transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${RADIUS}%) ` }
}
</script>

<template>
  <div class="relative mx-auto w-full max-w-2xl sm:aspect-square" aria-hidden="true">
    <!-- órbitas -->
    <span class="absolute left-1/2 top-1/2 hidden h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-borda sm:block" />
    <span class="absolute left-1/2 top-1/2 hidden h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-borda/50 sm:block" />

    <!-- ícones girando na órbita -->
    <div class="orbit absolute inset-0 hidden sm:block">
      <div
        v-for="(icon, i) in orbitIcons"
        :key="icon.title"
        class="absolute left-1/2 top-1/2"
        :style="orbitStyle(i)"
      >
        <div class="counter flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-superficie/60 backdrop-blur-md">
          <svg viewBox="0 0 24 24" class="h-6 w-6" :style="{ fill: brandColor(icon.hex) }">
            <path :d="icon.path" />
          </svg>
        </div>
      </div>
    </div>

    <!-- janela de código com vidro -->
    <div class="relative w-full overflow-hidden rounded-2xl sm:absolute sm:left-1/2 sm:top-1/2 sm:w-[78%] sm:-translate-x-1/2 sm:-translate-y-1/2 border border-white/10 bg-superficie/60 shadow-2xl backdrop-blur-xl">
      <div class="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span class="ml-3 font-mono text-sm text-muted">portfolio.ts</span>
      </div>
      <pre class="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed sm:p-6 sm:text-sm md:text-base lg:text-lg"><code><span class="text-destaque">const</span> <span class="text-texto">portfolio</span> = {
  <span class="text-muted">nome</span>: <span class="text-[#a8d8b9]">"Douglas Dias"</span>,
  <span class="text-muted">foco</span>: <span class="text-[#a8d8b9]">"Full Stack"</span>,
  <span class="text-muted">stack</span>: [<span class="text-[#a8d8b9]">"React"</span>, <span class="text-[#a8d8b9]">"NestJS"</span>, <span class="text-[#a8d8b9]">"AWS"</span>],
  <span class="text-muted">local</span>: <span class="text-[#a8d8b9]">"Campo Grande, MS"</span>,
};</code></pre>
    </div>

    <!-- cartão de localização -->
    <div class="relative mt-5 flex w-fit items-center gap-3 rounded-2xl sm:absolute sm:bottom-[6%] sm:left-[2%] sm:mt-0 border border-white/10 bg-superficie/70 px-4 py-3 shadow-xl backdrop-blur-xl">
      <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-destaque/10 text-destaque">
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      </span>
      <div>
        <p class="text-sm font-semibold text-texto sm:text-base md:text-lg">Campo Grande, MS</p>
        <p class="text-xs text-muted sm:text-sm md:text-base">{{ t('about.education') }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.orbit {
  animation: spin 42s linear infinite;
}
.counter {
  animation: spin 42s linear infinite reverse;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .orbit,
  .counter {
    animation: none;
  }
}
</style>
