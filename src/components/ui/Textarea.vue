<script setup lang="ts">
const model = defineModel<string>({ default: '' })
</script>

<template>
  <textarea
    v-model="model"
    rows="5"
    class="w-full resize-none rounded-xl border border-borda bg-fundo px-4 py-3 text-sm text-texto placeholder:text-muted focus:border-muted focus:outline-none"
  />
</template>
