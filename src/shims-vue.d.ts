// Declara componentes .vue para servidores de TypeScript que não usam a extensão Vue (Volar).
// O vue-tsc e a extensão Vue continuam checando os tipos reais de cada componente.
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}
