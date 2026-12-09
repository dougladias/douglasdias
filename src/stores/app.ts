import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', () => {
  const loaded = ref(false)

  function finishLoading() {
    loaded.value = true
  }

  return { loaded, finishLoading }
})
