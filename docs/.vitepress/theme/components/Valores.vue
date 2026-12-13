<script setup lang="ts">
// Lista de valores de un diccionario de la API (docs/datos/valores.json, lo
// genera `npm run valores`). En tabla con el nombre interno, o en línea.
import { computed } from 'vue'
import valores from '../../../datos/valores.json'
import { useMessages } from '../../i18n'

type Valor = { name: string; label?: string; example?: string }

const props = defineProps<{
  clave: keyof typeof valores
  // En línea: solo los textos, separados por comas (listas largas sin interés en el nombre interno)
  inline?: boolean
}>()

const items = computed<Valor[]>(() => (valores as Record<string, Valor[]>)[props.clave] ?? [])
const messages = useMessages()
const m = computed(() => messages().values)
const conEjemplo = computed(() => items.value.some((v) => v.example))
</script>

<template>
  <p v-if="inline" class="valores-inline">
    {{ items.map((v) => v.label ?? v.name).join(' · ') }}
  </p>
  <table v-else>
    <thead>
      <tr>
        <th>{{ m.value }}</th>
        <th>{{ m.internalName }}</th>
        <th v-if="conEjemplo">{{ m.example }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="v in items" :key="v.name">
        <td>{{ v.label ?? v.name }}</td>
        <td><code>{{ v.name }}</code></td>
        <td v-if="conEjemplo">{{ v.example }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.valores-inline {
  line-height: 1.9;
}
</style>
