/// <reference types="vite/client" />

declare module '*.ce.vue' {
  import type { DefineCustomElement } from 'vue';
  const component: DefineCustomElement<{}, {}, {}>;
  export default component;
}
