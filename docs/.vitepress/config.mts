import { defineConfig } from 'vitepress'

const REPO = 'https://github.com/Kanpaiwiki/contribuir'

export default defineConfig({
  lang: 'es-ES',
  title: 'Guía para contribuir',
  titleTemplate: ':title · KanpaiWiki',
  description: 'Qué datos se admiten en KanpaiWiki y con qué criterio se escriben',
  cleanUrls: true,
  lastUpdated: true,

  // Dev en Docker: el Caddy de desarrollo llega con este Host
  vite: {
    server: { allowedHosts: ['contribuir.kanpaiwiki.localdev'] },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#d75c77' }],
  ],

  themeConfig: {
    // Torii de la web: K oscura en modo claro, K clara en modo oscuro
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg', alt: 'KanpaiWiki' },
    siteTitle: 'Guía para contribuir',

    nav: [
      { text: 'Empezar', link: '/getting-started/', activeMatch: '^/getting-started/' },
      { text: 'Obras', link: '/works/', activeMatch: '^/works/' },
      { text: 'Fichas', link: '/entries/characters', activeMatch: '^/entries/' },
      { text: 'Valores', link: '/values' },
      { text: 'KanpaiWiki', link: 'https://kanpaiwiki.com' },
    ],

    // Un solo menú para todo el sitio: es corto y así se ve entero desde cualquier página
    sidebar: [
      {
        text: 'Empezar',
        items: [
          { text: 'Cómo funciona', link: '/getting-started/' },
          { text: 'Fuentes válidas', link: '/getting-started/sources' },
          { text: 'Qué no se admite', link: '/getting-started/not-allowed' },
        ],
      },
      {
        text: 'Obras',
        items: [
          { text: 'Qué obras se admiten', link: '/works/' },
          { text: 'Títulos y sinónimos', link: '/works/titles' },
          { text: 'Tipo, formato y estado', link: '/works/format' },
          { text: 'Fechas y emisión', link: '/works/dates' },
          { text: 'Episodios y capítulos', link: '/works/episodes' },
          { text: 'Personajes y staff', link: '/works/characters-staff' },
          { text: 'Relaciones y colecciones', link: '/works/relations' },
          { text: 'Enlaces externos', link: '/works/links' },
        ],
      },
      {
        text: 'Fichas',
        items: [
          { text: 'Personajes', link: '/entries/characters' },
          { text: 'Personas', link: '/entries/people' },
          { text: 'Compañías', link: '/entries/companies' },
          { text: 'Grupos y canciones', link: '/entries/groups-songs' },
        ],
      },
      {
        text: 'Referencia',
        items: [
          { text: 'Imágenes', link: '/images' },
          { text: 'Valores de los formularios', link: '/values' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: REPO, ariaLabel: 'GitHub' },
      { icon: 'discord', link: 'https://discord.com/invite/9WjnB3fWXu', ariaLabel: 'Discord' },
      { icon: 'x', link: 'https://x.com/kanpaiwiki', ariaLabel: 'X' },
    ],

    editLink: {
      pattern: `${REPO}/edit/main/docs/:path`,
      text: 'Proponer un cambio en GitHub',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
          modal: {
            displayDetails: 'Mostrar detalles',
            resetButtonTitle: 'Borrar búsqueda',
            backButtonTitle: 'Cerrar búsqueda',
            noResultsText: 'Sin resultados para',
            footer: {
              selectText: 'seleccionar',
              navigateText: 'moverse',
              closeText: 'cerrar',
            },
          },
        },
      },
    },

    footer: {
      message: 'Criterios para contribuir a <a href="https://kanpaiwiki.com">KanpaiWiki</a> · <a href="https://kanpaiwiki.com/help">Centro de ayuda</a>',
    },

    // Textos de la interfaz en español
    outline: { label: 'En esta página', level: [2, 3] },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    lastUpdated: { text: 'Actualizado' },
    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Cambiar a modo claro',
    darkModeSwitchTitle: 'Cambiar a modo oscuro',
    sidebarMenuLabel: 'Menú',
    returnToTopLabel: 'Volver arriba',
    externalLinkIcon: true,
    notFound: {
      title: 'Página no encontrada',
      quote: 'Esta página no existe o ha cambiado de sitio.',
      linkLabel: 'Ir al inicio',
      linkText: 'Ir al inicio',
    },
  },
})
