<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { categories, skills } from '@/data/skills'

gsap.registerPlugin(ScrollTrigger)

const { t } = useI18n()
const section = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)
const bar = ref<HTMLElement | null>(null)

// No desktop a seção fica fixa e a rolagem vertical vira horizontal.
// No celular, a fixação atrapalha o toque, então o usuário desliza os painéis com o dedo.
const mql = window.matchMedia('(min-width: 1024px)')
const isDesktop = ref(mql.matches)

const groups = computed(() =>
  categories.map((c) => ({ key: c, items: skills.filter((s) => s.category === c) })),
)

const pad = (n: number) => String(n).padStart(2, '0')

// Ícones pretos (ex.: Next.js) somem no fundo escuro, então usamos um tom claro
function brandColor(hex: string) {
  return hex === '000000' ? '#f4f4f5' : `#${hex}`
}

let ctx: gsap.Context | undefined

function buildPinned() {
  ctx?.revert()
  ctx = undefined
  if (!isDesktop.value || !section.value) return

  ctx = gsap.context(() => {
    const trackEl = track.value
    const sectionEl = section.value
    const barEl = bar.value
    if (!trackEl || !sectionEl) return

    // rolagem vertical vira movimento horizontal dos painéis
    gsap.to(trackEl, {
      x: () => -(trackEl.scrollWidth - window.innerWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: sectionEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true,
      },
    })

    if (barEl) {
      gsap.fromTo(
        barEl,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: sectionEl, start: 'top top', end: 'bottom bottom', scrub: true },
        },
      )
    }
  }, section.value)
}

async function onMediaChange(e: MediaQueryListEvent) {
  isDesktop.value = e.matches
  await nextTick()
  buildPinned()
}

onMounted(() => {
  buildPinned()
  mql.addEventListener('change', onMediaChange)
})

onUnmounted(() => {
  mql.removeEventListener('change', onMediaChange)
  ctx?.revert()
})
</script>

<template>
  <section
    ref="section"
    id="habilidades"
    class="relative py-16 lg:py-0"
    :style="isDesktop ? { height: `${groups.length * 100}vh` } : undefined"
  >
    <div class="lg:sticky lg:top-0 lg:h-[100dvh] lg:overflow-hidden">
      <h2
        class="relative mb-8 px-[7vw] text-sm font-semibold uppercase tracking-widest text-muted lg:absolute lg:left-[7vw] lg:top-[14vh] lg:z-10 lg:mb-0 lg:px-0"
      >
        {{ t('skills.title') }}
      </h2>

      <!-- celular: painéis lado a lado com deslize; desktop: track movido pelo GSAP -->
      <div
        ref="track"
        class="flex w-full snap-x snap-mandatory overflow-x-auto lg:h-full lg:w-max lg:snap-none lg:overflow-visible will-change-transform"
      >
        <div
          v-for="(g, i) in groups"
          :key="g.key"
          class="flex w-[88vw] shrink-0 snap-start flex-col items-start justify-center gap-8 px-[6vw] py-4 lg:h-full lg:w-auto lg:flex-row lg:items-center lg:gap-16 lg:py-0 lg:pl-[7vw] lg:pr-[12vw]"
        >
          <div class="shrink-0">
            <p class="font-mono text-xs text-muted">{{ pad(i + 1) }} — {{ pad(groups.length) }}</p>
            <h3
              class="mt-4 whitespace-nowrap text-4xl font-semibold leading-none tracking-tight text-destaque sm:text-[clamp(2.5rem,5.5vw,5.5rem)]"
            >
              {{ t(`skills.categories.${g.key}`) }}
            </h3>
            <p class="mt-6 max-w-sm text-base text-muted">{{ t(`skills.descriptions.${g.key}`) }}</p>
          </div>

          <ul class="grid grid-cols-4 items-start gap-3 sm:gap-6">
            <li v-for="s in g.items" :key="s.name" class="group flex w-14 shrink-0 flex-col items-center gap-2 sm:w-24 sm:gap-3">
              <div
                class="flex h-14 w-14 items-center justify-center rounded-2xl sm:h-20 sm:w-20 border border-white/10 bg-superficie/60 shadow-xl backdrop-blur-md transition duration-300 group-hover:-translate-y-1 group-hover:border-muted"
              >
                <svg
                  v-if="s.icon"
                  viewBox="0 0 24 24"
                  class="h-6 w-6 transition duration-300 group-hover:scale-110 sm:h-9 sm:w-9"
                  :style="{ fill: brandColor(s.icon.hex) }"
                  aria-hidden="true"
                >
                  <path :d="s.icon.path" />
                </svg>
                <span v-else class="text-sm font-bold tracking-wider text-muted">AWS</span>
              </div>
              <span class="text-center text-xs text-muted transition group-hover:text-texto">{{ s.name }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="absolute bottom-[10vh] left-1/2 hidden h-px w-[min(60vw,800px)] -translate-x-1/2 bg-borda lg:block">
        <div ref="bar" class="h-full origin-left bg-destaque" />
      </div>
    </div>
  </section>
</template>
