// desativa a restauração automática da rolagem antes da página carregar (no celular ela deixava o site no meio)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import i18n from './i18n'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')
