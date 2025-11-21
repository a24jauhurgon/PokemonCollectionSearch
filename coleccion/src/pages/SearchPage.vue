<template>
  <div>
    <SearchInput
      v-model="searchTerm"
      label="Benvingut a la pàgina de cerca"
      placeholder="Nom del Pokémon"
    />
    
    <div v-if="loading">Carregant...</div>
    <div v-else-if="paginatedResults.length > 0">
      <div class="pokemon-grid">
        <PokemonCard
          v-for="pokemon in paginatedResults"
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
    <div v-else-if="searched && searchTerm">
      No s'ha trobat cap Pokémon
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import apiClient from '../service/communicationManager.js'
import { useFavoritesStore } from '../stores/favoritesStore.js'
import PokemonCard from '../components/PokemonCard.vue'
import PaginationControls from '../components/PaginationControls.vue'
import SearchInput from '../components/SearchInput.vue'

const searchTerm = ref('')
const results = ref([])
const loading = ref(false)
const searched = ref(false)
const allPokemons = ref([])
const currentPage = ref(1)
const itemsPerPage = 20
const favoritesStore = useFavoritesStore()

const { isFavorite, toggleFavorite } = favoritesStore

const totalPages = computed(() => Math.ceil(results.value.length / itemsPerPage))

const paginatedResults = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return results.value.slice(start, end)
})

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

watch(searchTerm, () => {
  currentPage.value = 1
  searchPokemon()
})

const searchPokemon = async () => {
  if (!searchTerm.value) {
    results.value = []
    searched.value = false
    return
  }
  
  loading.value = true
  searched.value = false
  
  try {
    const searchValue = searchTerm.value.trim()
    
    // Comprobar si es un número (búsqueda por ID)
    if (/^\d+$/.test(searchValue)) {
      try {
        // Buscar por ID exacto
        const details = await apiClient.get(`api/v2/pokemon/${searchValue}`)
        results.value = [{
          name: details.name,
          image: details.sprites.front_default
        }]
      } catch (error) {
        // Si no existe el ID, no hay resultados
        results.value = []
      }
    } else {
      // Búsqueda por nombre
      // Si aún no tenemos todos los pokémon, cargarlos
      if (allPokemons.value.length === 0) {
        const data = await apiClient.get('api/v2/pokemon?limit=1000')
        allPokemons.value = data.results
      }
      
      // Filtrar pokémon que empiecen con el término de búsqueda
      const searchLower = searchValue.toLowerCase()
      const filtered = allPokemons.value.filter(p => 
        p.name.startsWith(searchLower)
      )
      
      // Cargar detalles de TODOS los pokémon filtrados (sin límite de 20)
      const pokemonDetails = await Promise.all(
        filtered.map(async (pokemon) => {
          const details = await apiClient.get(`api/v2/pokemon/${pokemon.name}`)
          return {
            name: pokemon.name,
            image: details.sprites.front_default
          }
        })
      )
      
      results.value = pokemonDetails
    }
  } catch (error) {
    console.error('Error cercant pokémon:', error)
    results.value = []
  } finally {
    loading.value = false
    searched.value = true
  }
}
</script>

<style scoped>
/* Estilos específicos movidos a SearchInput component */
</style>