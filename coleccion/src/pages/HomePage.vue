<template>
  <div>
    <div v-if="loading">Carregant...</div>
    <div v-else>
      <div class="pokemon-grid">
        <PokemonCard
          v-for="pokemon in pokemons"
          :key="pokemon.name"
          :pokemon="pokemon"
          :is-favorite="isFavorite(pokemon.name)"
          @toggle-favorite="toggleFavorite"
        />
      </div>
      
      <PaginationControls
        :current-page="currentPage"
        :total-pages="totalPages"
        @previous="previousPage"
        @next="nextPage"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import apiClient from '../service/communicationManager.js'
import { useFavoritesStore } from '../stores/favoritesStore.js'
import PokemonCard from '../components/PokemonCard.vue'
import PaginationControls from '../components/PaginationControls.vue'

const pokemons = ref([])
const loading = ref(true)
const currentPage = ref(1)
const itemsPerPage = 20
const totalCount = ref(0)
const favoritesStore = useFavoritesStore()

const { isFavorite, toggleFavorite } = favoritesStore

const totalPages = computed(() => Math.ceil(totalCount.value / itemsPerPage))

const loadPage = async (page) => {
  loading.value = true
  try {
    const offset = (page - 1) * itemsPerPage
    const data = await apiClient.get(`api/v2/pokemon?limit=${itemsPerPage}&offset=${offset}`)
    totalCount.value = data.count
    
    // Cargar detalles de cada Pokémon para obtener la imagen
    const pokemonDetails = await Promise.all(
      data.results.map(async (pokemon) => {
        const details = await apiClient.get(`api/v2/pokemon/${pokemon.name}`)
        return {
          name: pokemon.name,
          image: details.sprites.front_default
        }
      })
    )
    pokemons.value = pokemonDetails
    
    // Scroll hacia arriba al cambiar de página
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (error) {
    console.error('Error carregant pokémons:', error)
  } finally {
    loading.value = false
  }
}

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    loadPage(currentPage.value)
  }
}

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    loadPage(currentPage.value)
  }
}

onMounted(() => {
  loadPage(1)
})
</script>

<style scoped>
/* Sin estilos adicionales - todos los estilos comunes están en main.css */
</style>