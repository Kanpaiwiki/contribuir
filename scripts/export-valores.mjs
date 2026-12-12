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

const response = await fetch(URL)
if (!response.ok) {
  console.error(`No se pudo leer ${URL}: HTTP ${response.status}`)
  process.exit(1)
}

const data = await response.json()
const valores = {}

for (const key of KEYS) {
  if (!Array.isArray(data[key])) {
    console.error(`La API no devuelve «${key}»`)
    process.exit(1)
  }
  // Solo lo que se muestra: nombre interno, texto y ejemplo si lo hay
  valores[key] = data[key].map(({ name, label, example }) => ({
    name,
    ...(label ? { label } : {}),
    ...(example ? { example } : {}),
  }))
}

await mkdir(dirname(OUT), { recursive: true })
await writeFile(OUT, `${JSON.stringify(valores, null, 2)}\n`)

console.log(`valores.json actualizado: ${KEYS.length} diccionarios desde ${URL}`)
