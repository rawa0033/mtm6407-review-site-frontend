<script setup>
import MovieGrid from '../components/MovieGrid.vue'
defineProps({ movies: { type: Array, default: () => [] } })
</script>

<template>
  <section class="container reviews-page" aria-labelledby="reviews-heading">
    <div class="breadcrumb"><RouterLink to="/">Home</RouterLink><span aria-hidden="true">/</span><span>Movie reviews</span></div>
    <header class="collection-heading"><div><p class="eyebrow">THE MOVIE COLLECTION</p><h1 id="reviews-heading">Something for<br /><em>your next movie night.</em></h1></div><p>Big ideas. Quiet moments. Memorable stories.<br />A closer look at what makes a film worth your time.</p></header>
    <div class="collection-toolbar"><p><strong>{{ movies.length }}</strong> {{ movies.length === 1 ? 'movie' : 'movies' }} in the collection</p><span class="sample-label">Sample collection</span></div>
    <!-- Member 3 can add search controls above this grid and pass the filtered movies. -->
    <MovieGrid :movies="movies" />
  </section>
</template>
