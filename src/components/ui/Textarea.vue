<script setup lang="ts">
import { useId } from 'vue'

// O campo sempre tem um label ligado a ele pelo id (acessibilidade: leitores de tela anunciam o campo).
// Atributos como placeholder e rows vão direto para o <textarea>.
defineOptions({ inheritAttrs: false })

const props = defineProps<{ label: string; id?: string }>()
const model = defineModel<string>({ default: '' })

const textareaId = props.id ?? useId()
</script>

<template>
  <div class="flex flex-col gap-2">
    <label :for="textareaId" class="text-sm text-muted">{{ label }}</label>
    <textarea
      :id="textareaId"
      v-model="model"
      rows="5"
      v-bind="$attrs"
      class="w-full resize-none rounded-xl border border-borda bg-fundo px-4 py-3 text-sm text-texto placeholder:text-muted focus:border-muted focus:outline-none"
    />
  </div>
</template>
