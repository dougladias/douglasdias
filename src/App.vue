<script setup lang="ts">
import { watch } from 'vue'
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
