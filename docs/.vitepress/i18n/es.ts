// Textos en español de la interfaz de la guía para contribuir (menú, barra
// lateral, buscador, componentes). El contenido va en las páginas .md: otro
// idioma = otra copia de las páginas en su carpeta (/ca/...) + un fichero como este.
export default {
  lang: 'es-ES',
  label: 'Español',
  title: 'Guía para contribuir',
  titleTemplate: ':title · KanpaiWiki',
  description: 'Qué datos se admiten en KanpaiWiki y con qué criterio se escriben',

  nav: {
    start: 'Empezar',
    works: 'Obras',
    entries: 'Fichas',
    values: 'Valores',
  },

  sidebar: {
    start: 'Empezar',
    howItWorks: 'Cómo funciona',
    sources: 'Fuentes válidas',
    notAllowed: 'Qué no se admite',
    works: 'Obras',
    worksAllowed: 'Qué obras se admiten',
    titles: 'Títulos y sinónimos',
    format: 'Tipo, formato y estado',
    dates: 'Fechas y emisión',
    episodes: 'Episodios y capítulos',
    staff: 'Personajes y staff',
    relations: 'Relaciones y colecciones',
    links: 'Enlaces externos',
    entries: 'Fichas',
    characters: 'Personajes',
    people: 'Personas',
    companies: 'Compañías',
    groups: 'Grupos y canciones',
    reference: 'Referencia',
    images: 'Imágenes',
    values: 'Valores de los formularios',
  },

  editLink: 'Proponer un cambio en GitHub',
  footer: 'Criterios para contribuir a <a href="https://kanpaiwiki.com">KanpaiWiki</a> · <a href="https://kanpaiwiki.com/help">Centro de ayuda</a>',
  outline: 'En esta página',
  docFooter: { prev: 'Anterior', next: 'Siguiente' },
  lastUpdated: 'Actualizado',
  darkModeSwitchLabel: 'Tema',
  lightModeSwitchTitle: 'Cambiar a modo claro',
  darkModeSwitchTitle: 'Cambiar a modo oscuro',
  sidebarMenuLabel: 'Menú',
  returnToTopLabel: 'Volver arriba',
  langMenuLabel: 'Cambiar idioma',
  notFound: {
    title: 'Página no encontrada',
    quote: 'Esta página no existe o ha cambiado de sitio.',
    linkLabel: 'Ir al inicio',
    linkText: 'Ir al inicio',
  },

  search: {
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

  // Componente <Valores> (cabeceras de la tabla)
  values: {
    value: 'Valor',
    internalName: 'Nombre interno',
    example: 'Ejemplo',
  },
}
