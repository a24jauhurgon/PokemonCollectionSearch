<template>
  <div class="pokemon-card">
    <button 
      @click.stop="$emit('toggle-favorite', pokemon)" 
      class="favorite-btn"
      :class="{ active: isFavorite }"
      :title="isFavorite ? 'Treure de favorits' : 'Afegir a favorits'"
    >
      ★
    </button>
    <RouterLink :to="`/item/${pokemon.name}`" class="pokemon-link">
      <slot name="image" :pokemon="pokemon">
        <img :src="pokemon.image" :alt="pokemon.name" />
      </slot>
      <slot name="name" :pokemon="pokemon">
        <h3>{{ pokemon.name }}</h3>
      </slot>
    </RouterLink>
  </div>
</template>

<script setup>
defineProps({
  pokemon: {
    type: Object,
    required: true
  },
  isFavorite: {
    type: Boolean,
    default: false
  }
})

defineEmits(['toggle-favorite'])
</script>

<style scoped>
/* Los estilos están en main.css como globales */
</style>
