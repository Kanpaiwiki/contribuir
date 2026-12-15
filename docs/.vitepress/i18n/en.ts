// Textos en inglés (británico) de la interfaz; mismas claves que es.ts. Las
// páginas en inglés van en docs/en/.
import type { Messages } from './index'

export default {
  lang: 'en-GB',
  label: 'English',
  title: 'Contributor guide',
  titleTemplate: ':title · KanpaiWiki',
  description: 'What data KanpaiWiki accepts and how it should be written',

  nav: {
    start: 'Getting started',
    works: 'Works',
    entries: 'Entries',
    values: 'Values',
  },

  sidebar: {
    start: 'Getting started',
    howItWorks: 'How it works',
    sources: 'Valid sources',
    notAllowed: 'What isn’t accepted',
    works: 'Works',
    worksAllowed: 'Which works are accepted',
    titles: 'Titles and synonyms',
    format: 'Type, format and status',
    dates: 'Dates and airing',
    episodes: 'Episodes and chapters',
    staff: 'Characters and staff',
    relations: 'Relations and collections',
    links: 'External links',
    entries: 'Entries',
    characters: 'Characters',
    people: 'People',
    companies: 'Companies',
    groups: 'Groups and songs',
    reference: 'Reference',
    images: 'Images',
    values: 'Form values',
  },

  editLink: 'Suggest a change on GitHub',
  footer: 'Guidelines for contributing to <a href="https://kanpaiwiki.com/en">KanpaiWiki</a> · <a href="https://kanpaiwiki.com/en/help">Help centre</a>',
  outline: 'On this page',
  docFooter: { prev: 'Previous', next: 'Next' },
  lastUpdated: 'Updated',
  darkModeSwitchLabel: 'Theme',
  lightModeSwitchTitle: 'Switch to light mode',
  darkModeSwitchTitle: 'Switch to dark mode',
  sidebarMenuLabel: 'Menu',
  returnToTopLabel: 'Back to top',
  langMenuLabel: 'Change language',
  notFound: {
    title: 'Page not found',
    quote: 'This page doesn’t exist or has moved.',
    linkLabel: 'Go to the home page',
    linkText: 'Go to the home page',
  },

  search: {
    button: { buttonText: 'Search', buttonAriaLabel: 'Search' },
    modal: {
      displayDetails: 'Show details',
      resetButtonTitle: 'Clear search',
      backButtonTitle: 'Close search',
      noResultsText: 'No results for',
      footer: {
        selectText: 'select',
        navigateText: 'navigate',
        closeText: 'close',
      },
    },
  },

  // Componente <Valores> (cabeceras de la tabla)
  values: {
    value: 'Value',
    internalName: 'Internal name',
    example: 'Example',
  },
} satisfies Messages
