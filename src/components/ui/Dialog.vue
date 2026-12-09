<script setup lang="ts">
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from 'reka-ui'

const open = defineModel<boolean>('open', { default: false })

withDefaults(defineProps<{ title: string; closeLabel?: string }>(), { closeLabel: 'Fechar' })
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger as-child>
      <slot name="trigger" />
    </DialogTrigger>

    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" />
      <DialogContent
        class="fixed left-1/2 top-1/2 z-50 w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-borda bg-superficie p-6 shadow-xl focus:outline-none"
      >
        <DialogTitle class="pr-8 text-xl font-semibold text-destaque">{{ title }}</DialogTitle>
        <DialogDescription as="div" class="mt-4 text-sm text-muted">
          <slot />
        </DialogDescription>
        <DialogClose
          class="absolute right-4 top-4 text-muted transition hover:text-texto"
          :aria-label="closeLabel"
        >
          ✕
        </DialogClose>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
