<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { locales, saveLocale } from '@/i18n'
import LoadingScreen from '@/components/layout/LoadingScreen.vue'
import MistBackground from '@/components/layout/MistBackground.vue'
import DotField from '@/components/layout/DotField.vue'
import CustomCursor from '@/components/layout/CustomCursor.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'

const { locale } = useI18n()

// ao recarregar, o navegador tentava voltar à posição de rolagem anterior (no meio da página)
onMounted(() => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
})

watch(
  locale,
  (code) => {
    document.documentElement.lang = code
    saveLocale(code as (typeof locales)[number]['code'])
  },
  { immediate: true },
)
</script>

<template>
  <MistBackground />
  <DotField />
  <LoadingScreen />
  <CustomCursor />
  <AppHeader />
  <RouterView />
  <AppFooter />
</template>
