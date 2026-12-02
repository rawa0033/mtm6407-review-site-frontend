<script setup>
import { ref } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import sampleMovies from './sampleMovies'

// Member 3 can replace this one data source with the shared Strapi response.
const movies = ref(sampleMovies)

function skipToContent() {
  const main = document.getElementById('main-content')
  main?.focus()
  main?.scrollIntoView({ block: 'start' })
}
</script>

<template>
  <a class="skip-link" href="#main-content" @click.prevent="skipToContent">Skip to content</a>
  <SiteHeader />

  <main id="main-content" tabindex="-1">
    <RouterView v-slot="{ Component }">
      <component :is="Component" :movies="movies" />
    </RouterView>
  </main>

  <SiteFooter />
</template>
