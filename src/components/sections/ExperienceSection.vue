<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experience } from '@/data/experience'

gsap.registerPlugin(ScrollTrigger)

const { t } = useI18n()
const section = ref<HTMLElement | null>(null)
const active = ref(0)
const total = experience.length
const current = computed(() => experience[active.value] ?? experience[0]!)

// No desktop a seção fica fixa e troca o conteúdo com a rolagem.
// No celular, a fixação captura o toque e esconde o conteúdo, então mostramos a lista normal.
const mql = window.matchMedia('(min-width: 1024px)')
const isDesktop = ref(mql.matches)

const pad = (n: number) => String(n).padStart(2, '0')

let ctx: gsap.Context | undefined

function buildPinned() {
  ctx?.revert()
  ctx = undefined
  if (!isDesktop.value || !section.value) return
  ctx = gsap.context(() => {
    // a troca começa assim que a seção entra pela parte de baixo da tela
    ScrollTrigger.create({
      trigger: section.value,
      start: 'top bottom',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        active.value = Math.min(total - 1, Math.floor(self.progress * total))
      },
    })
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
    v-if="isDesktop"
    id="experiencia"
    ref="section"
    class="relative"
    :style="{ height: `${total * 100}vh` }"
  >
    <div class="sticky top-0 flex h-screen items-center overflow-hidden px-[7vw]">
      <div class="grid w-full items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <!-- lado esquerdo: número grande, empresa e progresso -->
        <div>
          <p class="text-xs uppercase tracking-widest text-muted">{{ t('experience.title') }}</p>

          <div class="mt-4 flex items-end gap-3">
            <span class="text-[clamp(7rem,16vw,15rem)] font-bold leading-none tabular-nums text-destaque">
              {{ pad(active + 1) }}
            </span>
            <span class="mb-6 font-mono text-base text-muted">/ {{ pad(total) }}</span>
          </div>

          <p class="mt-4 flex items-center gap-2 text-xl font-semibold text-texto">
            <span class="h-2 w-2 rounded-full bg-[#28c840]" aria-hidden="true" />
            {{ current.company }}
          </p>

          <div class="mt-6 flex gap-2" aria-hidden="true">
            <span
              v-for="i in total"
              :key="i"
              class="h-0.5 w-16 rounded-full transition-colors duration-500"
              :class="i - 1 <= active ? 'bg-destaque' : 'bg-borda'"
            />
          </div>
        </div>

        <!-- lado direito: detalhes da experiência atual -->
        <Transition name="exp" mode="out-in">
          <div :key="active">
            <p class="font-mono text-xs text-muted">{{ pad(active + 1) }} · {{ current.period }}</p>

            <h3 class="mt-4 text-6xl font-semibold leading-tight text-destaque xl:text-7xl">
              {{ t(`experience.${current.key}.role`) }}
            </h3>

            <ul class="mt-8 flex flex-wrap gap-2">
              <li
                v-for="tag in current.tags"
                :key="tag"
                class="rounded-full border border-borda bg-superficie px-4 py-1.5 text-sm text-muted"
              >
                {{ tag }}
              </li>
            </ul>

            <ul class="mt-8 max-w-2xl space-y-3 text-justify text-lg leading-relaxed text-muted">
              <li v-for="n in current.bullets" :key="n">{{ t(`experience.${current.key}.b${n}`) }}</li>
            </ul>
          </div>
        </Transition>
      </div>
    </div>
  </section>

  <!-- celular: lista normal, sem fixar a seção -->
  <section v-else id="experiencia" class="px-[7vw] py-16">
    <p class="text-xs uppercase tracking-widest text-muted">{{ t('experience.title') }}</p>

    <div class="mt-10 flex flex-col gap-14">
      <article v-for="(item, i) in experience" :key="item.key" class="reveal">
        <p class="font-mono text-xs text-muted">{{ pad(i + 1) }} · {{ item.period }}</p>

        <h3 class="mt-3 text-3xl font-semibold leading-tight text-destaque">
          {{ t(`experience.${item.key}.role`) }}
        </h3>

        <p class="mt-2 flex items-center gap-2 text-base font-semibold text-texto">
          <span class="h-2 w-2 rounded-full bg-[#28c840]" aria-hidden="true" />
          {{ item.company }}
        </p>

        <ul class="mt-4 flex flex-wrap gap-2">
          <li
            v-for="tag in item.tags"
            :key="tag"
            class="rounded-full border border-borda bg-superficie px-3 py-1 text-xs text-muted"
          >
            {{ tag }}
          </li>
        </ul>

        <ul class="mt-5 space-y-2 text-justify text-sm leading-relaxed text-muted">
          <li v-for="n in item.bullets" :key="n">{{ t(`experience.${item.key}.b${n}`) }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.exp-enter-active,
.exp-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.exp-enter-from {
  opacity: 0;
  transform: translateY(24px);
}
.exp-leave-to {
  opacity: 0;
  transform: translateY(-24px);
}
</style>
