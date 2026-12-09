<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { locales } from '@/i18n'
import BrandLogo from './BrandLogo.vue'

const { t, locale } = useI18n()
const menuOpen = ref(false)
const scrolled = ref(false)

const links = [
  { href: '#sobre', key: 'about' },
  { href: '#experiencia', key: 'experience' },
  { href: '#habilidades', key: 'skills' },
  { href: '#projetos', key: 'projects' },
  { href: '#contato', key: 'contact' },
] as const

function onScroll() {
  scrolled.value = window.scrollY > 40
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') menuOpen.value = false
}

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) window.addEventListener('keydown', onKeydown)
  else window.removeEventListener('keydown', onKeydown)
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition-all duration-300"
    :class="scrolled ? 'border-borda/60 bg-fundo/75 backdrop-blur-md' : 'border-transparent bg-transparent'"
  >
    <nav class="flex items-center justify-between px-[3vw] py-5">
      <a href="#inicio" class="text-destaque" aria-label="Início">
        <BrandLogo />
      </a>

      <div class="flex items-center gap-3 sm:gap-6">
        <div class="flex items-center gap-2 text-xs text-muted">
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" />
          </svg>
          <button
            v-for="l in locales"
            :key="l.code"
            type="button"
            class="transition"
            :class="locale === l.code ? 'font-semibold text-destaque' : 'hover:text-texto'"
            @click="locale = l.code"
          >
            {{ l.label }}
          </button>
        </div>

        <button
          type="button"
          class="flex items-center gap-2 text-sm font-semibold text-destaque"
          :aria-expanded="menuOpen"
          @click="menuOpen = true"
        >
          Menu <span class="text-lg leading-none">+</span>
        </button>
      </div>
    </nav>
  </header>

  <Teleport to="body">
    <Transition name="menu">
      <div v-if="menuOpen" class="fixed inset-0 z-[60] flex flex-col bg-fundo/95 px-6 py-6 backdrop-blur-sm">
        <div class="mx-auto flex w-full max-w-6xl items-center justify-between">
          <BrandLogo />
          <button type="button" class="flex items-center gap-2 text-sm font-semibold text-destaque" @click="menuOpen = false">
            {{ t('menu.close') }} <span class="text-lg leading-none">×</span>
          </button>
        </div>

        <ul class="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-4">
          <li v-for="link in links" :key="link.key">
            <a
              :href="link.href"
              class="text-5xl font-bold text-destaque transition hover:text-muted md:text-7xl"
              @click="menuOpen = false"
            >
              {{ t(`nav.${link.key}`) }}
            </a>
          </li>
        </ul>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.35s ease;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}
</style>
