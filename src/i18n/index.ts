import { createI18n } from 'vue-i18n'
import ptBR from './locales/pt-BR'
import en from './locales/en'
import es from './locales/es'

export const locales = [
  { code: 'pt-BR', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
] as const

type LocaleCode = (typeof locales)[number]['code']

const STORAGE_KEY = 'portfolio-locale'

function initialLocale(): LocaleCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as LocaleCode | null
    if (saved && locales.some((l) => l.code === saved)) return saved
  } catch {
    // localStorage indisponível: usa o padrão
  }
  return 'pt-BR'
}

export function saveLocale(code: LocaleCode) {
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch {
    // ignora se não for possível salvar
  }
}

const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: 'pt-BR',
  messages: {
    'pt-BR': ptBR,
    en,
    es,
  },
})

export default i18n
