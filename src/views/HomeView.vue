<script setup>
import { computed } from 'vue'
import MovieGrid from '../components/MovieGrid.vue'
import { assetUrl } from '../assetUrl'

const props = defineProps({ movies: { type: Array, default: () => [] } })
const picks = computed(() => props.movies.slice(0, 4))
const featured = computed(() => props.movies.find(movie => movie.featured) || props.movies[0])
const heroUrl = computed(() => assetUrl(featured.value?.backdropUrl))
</script>

<template>
  <section class="home-intro container">
    <p class="eyebrow">THE BIG SCREEN. A CLOSER LOOK.</p>
    <div class="intro-heading"><h1>Your next great<br />movie night <em>starts here.</em></h1><p>From the films everyone’s talking about<br class="desktop-break" /> to the ones you almost missed.<br class="desktop-break" /> Find something worth watching.</p></div>
  </section>

  <section v-if="featured" class="hero-film container" aria-labelledby="featured-title">
    <div class="hero-image" :style="heroUrl ? { backgroundImage: `url('${heroUrl}')` } : {}"></div>
    <div class="hero-overlay"></div>
    <div class="hero-film-content">
      <div class="feature-label"><span class="small-star" aria-hidden="true">✳</span> IN THE SPOTLIGHT</div>
      <div class="feature-bottom"><div><p class="hero-genre">{{ featured.releaseYear }} <span aria-hidden="true">/</span> {{ featured.genres.join(' · ') }}</p><h2 id="featured-title">{{ featured.title }}</h2><p class="hero-deck">{{ featured.excerpt }}</p><RouterLink class="button button-light" to="/reviews">Explore the collection</RouterLink></div><div class="hero-rating"><span>OUR SAMPLE SCORE</span><strong>{{ Number(featured.rating).toFixed(1) }}<small>/10</small></strong></div></div>
    </div>
    <span class="hero-caption">SAMPLE COLLECTION · FILM ARTWORK BELONGS TO ITS OWNERS</span>
  </section>

  <section class="container picks-section" aria-labelledby="picks-heading">
    <div class="section-heading"><div><p class="eyebrow">PULL UP A SEAT</p><h2 id="picks-heading">A few for your watchlist.</h2></div><RouterLink class="text-link" to="/reviews">View all movies</RouterLink></div>
    <MovieGrid :movies="picks" />
  </section>

  <section id="about" class="about-section" aria-labelledby="about-heading">
    <div class="container about-content"><span class="about-symbol" aria-hidden="true">✳</span><div><p class="eyebrow">A SHARED LOVE OF STORIES</p><h2 id="about-heading">Some films end.<br /><em>The conversation doesn’t.</em></h2></div><div class="about-copy"><p>We’re a student team looking a little closer at the films we love, the ones that surprise us, and the stories that stay long after the credits.</p><p>This preview collection uses sample review excerpts and scores. Our shared movie reviews will bring each opinion into focus.</p><RouterLink class="text-link" to="/reviews">Find your next film</RouterLink></div></div>
  </section>
</template>
