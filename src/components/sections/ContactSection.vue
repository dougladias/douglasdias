<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { siWhatsapp } from 'simple-icons'

const { t } = useI18n()

const whatsapp = {
  label: 'WhatsApp',
  href: 'https://wa.me/5567998297880',
}
</script>

<template>
  <section id="contato" class="reveal px-[7vw] py-16 md:py-24">
    <h2 class="text-3xl font-semibold text-destaque">{{ t('contact.title') }}</h2>
    <p class="mt-5 text-sm text-muted sm:mt-6 sm:text-base">{{ t('contact.text') }}</p>
    <a href="mailto:dougladias@hotmail.com" class="mt-2 inline-block text-base text-destaque underline underline-offset-4 sm:text-lg">
      dougladias@hotmail.com
    </a>

    <div class="mt-8">
      <a
        :href="whatsapp.href"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-11 items-center gap-2 rounded-sm border border-borda px-4 text-sm font-semibold text-texto transition hover:border-muted sm:h-13 sm:gap-3 sm:px-6 sm:text-base"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4 fill-current sm:h-5 sm:w-5" aria-hidden="true">
          <path :d="siWhatsapp.path" />
        </svg>
        {{ whatsapp.label }} · (67) 99829-7880
      </a>
    </div>
  </section>
</template>
