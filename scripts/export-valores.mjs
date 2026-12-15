// Trae los diccionarios de la API (formatos, estados, géneros, roles…) y los
// guarda en docs/datos/valores.json, que pintan las páginas con <Valores>.
// Así las listas de la guía son las mismas que ofrecen los formularios.
//
// Uso (con el entorno de desarrollo de KanpaiWiki levantado):
//   npm run valores
//   VALORES_URL=https://api.kanpaiwiki.com/api/v1/dictionaries npm run valores
//
// Se commitea: cuando cambie un diccionario en la API, se vuelve a lanzar.

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const URL = process.env.VALORES_URL ?? 'http://api.kanpaiwiki.localdev/api/v1/dictionaries'
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../docs/datos/valores.json')

// Diccionarios que salen en la guía. Del resto (temas de perfil, sistemas de
// puntuación, estados de lista…) no hace falta saber nada para contribuir.
const KEYS = [
  'mediaTypes',
  'formatsAnime',
  'formatsManga',
  'formatsSerie',
  'statusesAnime',
  'statusesManga',
  'sources',
  'demographies',
  'genres',
  'seasons',
  'relationTypes',
  'characterRoles',
  'staffOccupations',
  'occupations',
  'genresPeople',
  'groupMemberRoles',
  'musicGenres',
  'titleLanguages',
  'nameLanguages',
  'countriesAnimeManga',
  'countriesSerieMovie',
  'externalLinks',
]

// Idiomas de la guía: el primero es el base (`label`); los demás van en
// `labels` solo si cambian. La API elige el idioma con Accept-Language.
const LOCALES = ['es', 'en']

async function fetchDictionaries(locale) {
  const response = await fetch(URL, { headers: { 'Accept-Language': locale } })
  if (!response.ok) {
    console.error(`No se pudo leer ${URL} (${locale}): HTTP ${response.status}`)
    process.exit(1)
  }
  return response.json()
}

const [base, ...others] = await Promise.all(LOCALES.map(fetchDictionaries))
const valores = {}

for (const key of KEYS) {
  if (!Array.isArray(base[key])) {
    console.error(`La API no devuelve «${key}»`)
    process.exit(1)
  }
  // Solo lo que se muestra: nombre interno, texto (por idioma) y ejemplo si lo hay
  valores[key] = base[key].map(({ name, label, example }) => {
    const labels = {}
    others.forEach((data, i) => {
      const other = data[key]?.find((v) => v.name === name)?.label
      if (other && other !== label) labels[LOCALES[i + 1]] = other
    })
    return {
      name,
      ...(label ? { label } : {}),
      ...(Object.keys(labels).length ? { labels } : {}),
      ...(example ? { example } : {}),
    }
  })
}

await mkdir(dirname(OUT), { recursive: true })
await writeFile(OUT, `${JSON.stringify(valores, null, 2)}\n`)

console.log(`valores.json actualizado: ${KEYS.length} diccionarios desde ${URL}`)
