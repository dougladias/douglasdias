<script setup lang="ts">
const model = defineModel<string>({ default: '' })
</script>

<template>
  <input
    v-model="model"
    class="w-full rounded-xl border border-borda bg-fundo px-4 py-3 text-sm text-texto placeholder:text-muted focus:border-muted focus:outline-none"
  />
</template>
