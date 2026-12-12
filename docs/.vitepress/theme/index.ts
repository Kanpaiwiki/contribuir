import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import '@fontsource/baloo-2/latin-600.css'
import '@fontsource/baloo-2/latin-700.css'
import './style.css'
import Valores from './components/Valores.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Valores', Valores)
  },
} satisfies Theme
