<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AboutVisual from '@/components/sections/AboutVisual.vue'

const { t } = useI18n()
</script>

<template>
  <section id="sobre" class="reveal grid items-center gap-10 px-[7vw] pb-16 pt-6 md:pb-20 lg:grid-cols-2 lg:gap-16">
    <div>
      <h2 class="text-3xl font-semibold text-destaque sm:text-4xl md:text-5xl xl:text-6xl">{{ t('about.title') }}</h2>
      <p class="mt-5 max-w-2xl text-justify text-base leading-relaxed text-muted sm:mt-6 sm:text-lg md:text-xl xl:text-2xl">{{ t('about.text') }}</p>
    </div>
    <AboutVisual class="order-first lg:order-none" />
  </section>
</template>
