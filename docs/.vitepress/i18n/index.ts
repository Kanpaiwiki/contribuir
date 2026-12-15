import { useData } from 'vitepress'
import es from './es'
import en from './en'

export type Messages = typeof es

// Idioma de VitePress (`lang`) → sus textos. Para añadir uno: copiar es.ts,
// traducirlo, añadirlo aquí y en `locales` de config.mts, copiar las páginas
// en su carpeta (docs/en/…) y añadirlo a LOCALES de scripts/export-valores.mjs.
export const MESSAGES: Record<string, Messages> = {
  [es.lang]: es,
  [en.lang]: en,
}

export const DEFAULT_MESSAGES = es

/** Textos del idioma de la página actual (para componentes del tema) */
export function useMessages() {
  const { lang } = useData()
  return () => MESSAGES[lang.value] ?? DEFAULT_MESSAGES
}
