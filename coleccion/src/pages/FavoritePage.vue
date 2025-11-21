<template>
  <div>
    <h1>Els meus favorits</h1>
    <div v-if="favoritesStore.favorites.length === 0" class="empty-message">
      <slot name="empty-state">
        No tens cap Pokémon favorit. Afegeix-ne alguns des de la pàgina principal!
      </slot>
    </div>
    <div v-else>
      <div class="pokemon-grid">
        <PokemonCard
          v-for="pokemon in paginatedFavorites"
          :key="pokemon.name"
          :pokemon="pokemon"
          :is-favorite="true"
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
import { ref, computed, watch } from 'vue'
import { useFavoritesStore } from '../stores/favoritesStore.js'
import PokemonCard from '../components/PokemonCard.vue'
import PaginationControls from '../components/PaginationControls.vue'

const favoritesStore = useFavoritesStore()
const { toggleFavorite } = favoritesStore
const currentPage = ref(1)
const itemsPerPage = 20

const totalPages = computed(() => Math.ceil(favoritesStore.favorites.length / itemsPerPage))

const paginatedFavorites = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return favoritesStore.favorites.slice(start, end)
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

// Reset a la página 1 si cambian los favoritos y la página actual ya no existe
watch(totalPages, (newTotal) => {
  if (currentPage.value > newTotal && newTotal > 0) {
    currentPage.value = newTotal
  }
})
</script>

<style scoped>
/* Estilos específicos de FavoritePage */
h1 {
  text-align: center;
  margin-bottom: 2rem;
}

.empty-message {
  text-align: center;
  padding: 3rem;
  font-size: 1.2rem;
  color: #666;
}
</style>