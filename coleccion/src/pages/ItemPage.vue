<template>
  <div>
    <h1>Detalls del Pokémon</h1>
    <p>Mirant el detall de {{ $route.params.id }}</p>
    
    <div v-if="loading">Carregant...</div>
    <div v-else-if="pokemon">
      <h2>{{ pokemon.name }}</h2>
      <img :src="pokemon.sprites.front_default" :alt="pokemon.name" />
      <p>Alçada: {{ pokemon.height }}</p>
      <p>Pes: {{ pokemon.weight }}</p>
      <p>Tipus: {{ pokemon.types.map(t => t.type.name).join(', ') }}</p>
      <h3>Habilitats:</h3>
      <ul>
        <li v-for="ability in pokemon.abilities" :key="ability.ability.name">
          {{ ability.ability.name }}
        </li>
      </ul>
    </div>
    <div v-else>
      No s'ha trobat el Pokémon
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import apiClient from '../service/communicationManager.js'

const route = useRoute()
const pokemon = ref(null)
const loading = ref(true)

const loadPokemon = async (id) => {
  loading.value = true
  try {
    const data = await apiClient.get(`api/v2/pokemon/${id}`)
    pokemon.value = data
  } catch (error) {
    console.error('Error carregant pokémon:', error)
    pokemon.value = null
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadPokemon(route.params.id)
})

watch(() => route.params.id, (newId) => {
  if (newId) loadPokemon(newId)
})
</script>