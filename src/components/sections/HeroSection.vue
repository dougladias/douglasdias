<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { gsap } from 'gsap'
import { siGithub, siNestjs, siNextdotjs, siNodedotjs, siOpenjdk, siReact, siTypescript } from 'simple-icons'
import { useAppStore } from '@/stores/app'
import DecodeName from '@/components/ui/DecodeName.vue'
import TypeText from '@/components/ui/TypeText.vue'

const { t } = useI18n()
const { loaded } = storeToRefs(useAppStore())
const section = ref<HTMLElement | null>(null)

// ícones que giram em volta da foto
// ícones da órbita
const orbitIcons: { title: string; hex: string; path?: string }[] = [
  siReact,
  siTypescript,
  siNodedotjs,
  siNestjs,
  siOpenjdk,
  siNextdotjs,
]

// Ícone preto some no fundo escuro, então usamos um tom claro
function brandColor(hex: string) {
  return hex === '000000' ? '#f4f4f5' : `#${hex}`
}

// Os itens começam escondidos (senão aparecem antes da animação) e entram só depois do loader
function reveal() {
  if (!section.value) return
  gsap.to(section.value.querySelectorAll('.hero-item'), {
    opacity: 1,
    y: 0,
    duration: 0.9,
    stagger: 0.15,
    ease: 'power3.out',
  })
}

onMounted(() => {
  if (section.value) gsap.set(section.value.querySelectorAll('.hero-item'), { opacity: 0, y: 40 })
  if (loaded.value) reveal()
})

watch(loaded, (ready) => {
  if (ready) reveal()
})
</script>

<template>
  <section
    id="inicio"
    ref="section"
    class="relative flex min-h-[78vh] flex-col justify-start px-[7vw] pb-16 pt-[20vh]"
  >
    <DecodeName
      :start="loaded"
      class="hero-item text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-tight text-destaque"
      text="Douglas Dias"
    />
    <TypeText
      :text="t('hero.role')"
      :start="loaded"
      :delay="1600"
      class="hero-item mt-4 text-xl font-bold text-texto sm:text-[clamp(1.5rem,2.4vw,2.4rem)]"
    />
    <p class="hero-item mt-4 max-w-xl text-sm text-muted sm:mt-5 sm:text-base">{{ t('hero.tagline') }}</p>

    <div class="hero-item mt-10 flex flex-nowrap items-center gap-2 sm:mt-12 sm:flex-wrap sm:gap-6">
      <a
        href="/cv-douglas-dias.pdf"
        download
        class="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-destaque px-2 text-sm font-semibold text-destaque transition hover:bg-destaque hover:text-fundo sm:h-13 sm:flex-none sm:gap-3 sm:px-8 sm:text-base"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {{ t('hero.downloadCv') }}
      </a>

      <span class="block h-8 w-px shrink-0 bg-white/25" aria-hidden="true" />

      <a
        href="https://github.com/dougladias"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-sm border border-borda px-2 text-sm font-semibold text-texto transition hover:border-muted sm:h-13 sm:flex-none sm:gap-3 sm:px-6 sm:text-base"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4 fill-current sm:h-5 sm:w-5" aria-hidden="true">
          <path :d="siGithub.path" />
        </svg>
        GitHub
      </a>

      <span class="block h-8 w-px shrink-0 bg-white/25" aria-hidden="true" />

      <a
        href="https://www.linkedin.com/in/douglas--dias"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-sm border border-borda px-2 text-sm font-semibold text-texto transition hover:border-muted sm:h-13 sm:flex-none sm:gap-3 sm:px-6 sm:text-base"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
        LinkedIn
      </a>
    </div>

    <!-- foto com borda circular e anel tracejado -->
    <div
      class="hero-item order-first relative mx-auto mb-10 h-56 w-56 self-center sm:h-64 sm:w-64 md:absolute md:right-[16vw] md:top-[22vh] md:mx-0 md:mb-0 md:block lg:top-[20vh] lg:h-[26rem] lg:w-[26rem] xl:right-[18vw] xl:h-[30rem] xl:w-[30rem] md:order-none"
    >
      <!-- anel tracejado da órbita -->
      <span class="absolute inset-0 rounded-full border border-dashed border-borda" aria-hidden="true" />

      <!-- ícones girando na órbita, cada um com um contra-giro para ficar em pé -->
      <div class="hero-orbit absolute inset-0" aria-hidden="true">
        <div
          v-for="(icon, i) in orbitIcons"
          :key="icon.title"
          class="absolute inset-0"
          :style="{ transform: `rotate(${(i / orbitIcons.length) * 360}deg)` }"
        >
          <div class="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
            <div class="hero-counter flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-superficie/60 shadow-xl backdrop-blur-md lg:h-12 lg:w-12">
              <svg v-if="icon.path" viewBox="0 0 24 24" class="h-5 w-5 lg:h-6 lg:w-6" :style="{ fill: brandColor(icon.hex) }">
                <path :d="icon.path" />
              </svg>
              <span v-else class="text-[10px] font-bold tracking-wider text-texto lg:text-xs">{{ icon.title }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- foto com borda circular -->
      <img
        src="/douglas.jpeg"
        alt="Douglas Dias"
        width="320"
        height="320"
        class="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 md:h-48 md:w-48 rounded-full border border-destaque/40 object-cover shadow-2xl lg:h-72 lg:w-72 xl:h-80 xl:w-80"
      />
    </div>

    <span class="absolute inset-x-0 bottom-0 h-px bg-borda md:bottom-[11%]" aria-hidden="true" />

    <a
      href="#sobre"
      class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted transition hover:text-texto"
      aria-label="Rolar para baixo"
    >
      <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </a>
  </section>
</template>

<style scoped>
.hero-orbit {
  animation: hero-spin 42s linear infinite;
}
.hero-counter {
  animation: hero-spin 42s linear infinite reverse;
}
@keyframes hero-spin {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .hero-orbit,
  .hero-counter {
    animation: none;
  }
}
</style>
