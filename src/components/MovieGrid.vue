<script setup>
import MovieCard from './MovieCard.vue'

defineProps({
  movies: { type: Array, default: () => [] },
  reviewTo: { type: Function, default: null },
})
</script>

<template>
  <div v-if="movies.length" class="movie-grid">
    <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" :review-to="reviewTo ? reviewTo(movie) : null" />
  </div>
  <slot v-else name="empty"><p class="collection-empty">No movies in this collection yet.</p></slot>
</template>
