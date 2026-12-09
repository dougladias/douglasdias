<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { projects } from '@/data/projects'
import { skills } from '@/data/skills'

const { t } = useI18n()

const pad = (n: number) => String(n).padStart(2, '0')

// Ícone da tecnologia, quando a biblioteca tiver
function iconFor(tag: string) {
  return skills.find((s) => s.name === tag)?.icon
}

// Ícones pretos (ex.: Next.js) somem no fundo escuro, então usamos um tom claro
function brandColor(hex: string) {
  return hex === '000000' ? '#f4f4f5' : `#${hex}`
}
</script>

<template>
  <section id="projetos" class="reveal px-[7vw] py-16 md:py-24">
    <div class="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <h2 class="text-3xl font-semibold leading-tight text-destaque sm:text-4xl md:text-5xl xl:text-6xl">
        {{ t('projects.title') }}<br />
        <span class="text-destaque/55">{{ t('projects.titleAccent') }}</span>
      </h2>
      <p class="max-w-md text-justify text-base leading-relaxed text-muted md:text-lg">{{ t('projects.intro') }}</p>
    </div>

    <div class="mt-12 h-px w-full bg-borda" aria-hidden="true" />

    <div class="mt-16 flex flex-col gap-16 md:gap-24">
      <article
        v-for="(project, i) in projects"
        :key="project.slug"
        class="reveal grid min-w-0 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20"
      >
        <!-- janela do projeto -->
        <div class="min-w-0" :class="i % 2 ? 'lg:order-2' : ''">
          <div class="overflow-hidden rounded-2xl border border-borda bg-superficie shadow-2xl">
            <div class="flex items-center gap-2 border-b border-borda px-4 py-3">
              <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span class="min-w-0 flex-1 truncate rounded-md bg-fundo px-4 py-1 text-center font-mono text-xs text-muted">
                {{ project.live ?? project.slug }}
              </span>
            </div>
            <img
              v-if="project.image"
              :src="project.image"
              :alt="project.title"
              class="block h-auto w-full"
              loading="lazy"
            />
            <div v-else class="flex aspect-video items-center justify-center text-3xl font-semibold text-muted">
              {{ project.title }}
            </div>
          </div>
        </div>

        <!-- texto do projeto -->
        <div class="min-w-0" :class="i % 2 ? 'lg:order-1' : ''">
          <p class="font-mono text-xs text-muted">
            <span class="text-destaque">{{ pad(i + 1) }}</span>
            · {{ t(`projects.items.${project.key}.meta`) }}
          </p>

          <h3 class="mt-4 text-4xl font-semibold text-destaque md:text-5xl">{{ project.title }}</h3>

          <p class="mt-6 text-base leading-relaxed text-muted md:text-lg">
            {{ t(`projects.items.${project.key}.description`) }}
          </p>

          <ul class="mt-6 flex flex-wrap gap-2">
            <li
              v-for="tag in project.tags"
              :key="tag"
              class="inline-flex items-center gap-2 rounded-full border border-borda bg-superficie px-3 py-1.5 text-xs text-texto"
            >
              <svg
                v-if="iconFor(tag)"
                viewBox="0 0 24 24"
                class="h-3.5 w-3.5"
                :style="{ fill: brandColor(iconFor(tag)!.hex) }"
                aria-hidden="true"
              >
                <path :d="iconFor(tag)!.path" />
              </svg>
              {{ tag }}
            </li>
          </ul>

          <div v-if="project.code || project.live || project.download" class="mt-8 flex flex-wrap items-center gap-6">
            <a
              v-if="project.download"
              :href="project.download"
              target="_blank"
              rel="noopener noreferrer"
              download
              class="group inline-flex items-center gap-2 rounded-full border border-destaque/40 bg-superficie/60 px-6 py-3 text-sm font-semibold text-texto backdrop-blur-md transition duration-300 hover:border-destaque hover:bg-destaque hover:text-fundo"
            >
              {{ t('projects.viewDownload') }}
            </a>
            <p v-if="project.download" class="basis-full text-xs text-muted">{{ t('projects.downloadNote') }}</p>
            <a
              v-if="project.code"
              :href="project.code"
              target="_blank"
              rel="noopener noreferrer"
              class="group inline-flex items-center gap-2 rounded-full border border-destaque/40 bg-superficie/60 px-6 py-3 text-sm font-semibold text-texto backdrop-blur-md transition duration-300 hover:border-destaque hover:bg-destaque hover:text-fundo"
            >
              {{ t('projects.viewCode') }} <span aria-hidden="true">↗</span>
            </a>
            <a
              v-if="project.live"
              :href="project.live"
              target="_blank"
              rel="noopener noreferrer"
              class="group inline-flex items-center gap-2 rounded-full border border-destaque/40 bg-superficie/60 px-6 py-3 text-sm font-semibold text-texto backdrop-blur-md transition duration-300 hover:border-destaque hover:bg-destaque hover:text-fundo"
            >
              {{ t('projects.viewLive') }} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
