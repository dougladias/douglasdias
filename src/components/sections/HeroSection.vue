<script setup lang="ts">
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { gsap } from 'gsap'
import { siGithub } from 'simple-icons'
import { useAppStore } from '@/stores/app'
import SpotlightName from '@/components/ui/SpotlightName.vue'

const { t } = useI18n()
const { loaded } = storeToRefs(useAppStore())
const section = ref<HTMLElement | null>(null)

// Só anima depois que o loader terminar
watch(
  loaded,
  (ready) => {
    if (ready && section.value) {
      gsap.from(section.value.querySelectorAll('.hero-item'), {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
      })
    }
  },
  { immediate: true },
)
</script>

<template>
  <section
    id="inicio"
    ref="section"
    class="relative flex min-h-[78vh] flex-col justify-start px-[7vw] pb-16 pt-[20vh]"
  >
    <SpotlightName
      class="hero-item text-[clamp(3rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-tight"
      text="Douglas Dias"
    />
    <p class="hero-item mt-4 text-xl font-bold text-texto sm:text-[clamp(1.5rem,2.4vw,2.4rem)]">{{ t('hero.role') }}</p>
    <p class="hero-item mt-4 max-w-xl text-sm text-muted sm:mt-5 sm:text-base">{{ t('hero.tagline') }}</p>

    <div class="hero-item mt-10 flex flex-nowrap items-center gap-2 sm:mt-12 sm:flex-wrap sm:gap-6">
      <a
        href="/cv-douglas-dias.pdf"
        download
        class="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-sm border border-destaque px-2 text-sm font-semibold text-destaque transition hover:bg-destaque hover:text-fundo sm:h-13 sm:flex-none sm:gap-3 sm:px-8 sm:text-base"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {{ t('hero.downloadCv') }}
      </a>

      <span class="hidden h-8 w-px bg-borda sm:block" aria-hidden="true" />

      <a
        href="https://github.com/dougladias"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-sm border border-borda px-2 text-sm font-semibold text-texto transition hover:border-muted sm:h-13 sm:flex-none sm:gap-3 sm:px-6 sm:text-base"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4 fill-current sm:h-5 sm:w-5" aria-hidden="true">
          <path :d="siGithub.path" />
        </svg>
        GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/douglas--dias"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-sm border border-borda px-2 text-sm font-semibold text-texto transition hover:border-muted sm:h-13 sm:flex-none sm:gap-3 sm:px-6 sm:text-base"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
        LinkedIn
      </a>
    </div>

    <span class="absolute inset-x-0 bottom-[11%] h-px bg-borda" aria-hidden="true" />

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
