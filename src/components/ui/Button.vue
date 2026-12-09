<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'primary' | 'outline' | 'ghost'

const props = withDefaults(defineProps<{ variant?: Variant }>(), { variant: 'primary' })

const variantClasses: Record<Variant, string> = {
  primary: 'bg-destaque text-fundo hover:opacity-80',
  outline: 'border border-borda text-texto hover:border-muted',
  ghost: 'text-muted hover:text-texto',
}

const classes = computed(() => variantClasses[props.variant])
</script>

<template>
  <button
    class="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition disabled:opacity-50"
    :class="classes"
  >
    <slot />
  </button>
</template>
