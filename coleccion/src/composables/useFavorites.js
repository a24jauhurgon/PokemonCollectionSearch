import { ref, computed } from 'vue'

const favorites = ref([])

// Cargar favoritos del localStorage al iniciar
const loadFavorites = () => {
  const stored = localStorage.getItem('pokemon-favorites')
  if (stored) {
    favorites.value = JSON.parse(stored)
  }
}

// Guardar favoritos en localStorage
const saveFavorites = () => {
  localStorage.setItem('pokemon-favorites', JSON.stringify(favorites.value))
}

// Inicializar favoritos
loadFavorites()

export function useFavorites() {
  const isFavorite = (name) => {
    return favorites.value.some(fav => fav.name === name)
  }

  const toggleFavorite = (pokemon) => {
    const index = favorites.value.findIndex(fav => fav.name === pokemon.name)
    if (index >= 0) {
      // Quitar de favoritos
      favorites.value.splice(index, 1)
    } else {
      // Añadir a favoritos
      favorites.value.push(pokemon)
    }
    saveFavorites()
  }

  const getFavorites = computed(() => favorites.value)

  return {
    favorites: getFavorites,
    isFavorite,
    toggleFavorite
  }
}
