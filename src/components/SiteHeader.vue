<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuOpen = ref(false)
watch(() => route.fullPath, () => { menuOpen.value = false })
</script>

<template>
  <header class="site-header">
    <div class="container header-content" @keydown.esc="menuOpen = false">
      <RouterLink class="site-brand" to="/" aria-label="Movie Reviews home">
        <span class="brand-icon" aria-hidden="true">
          <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7">
            <rect x="3" y="3" width="22" height="22" rx="3" />
            <path d="M8 3v22M20 3v22M3 9h5M3 19h5M20 9h5M20 19h5" />
            <path d="m12 10 6 4-6 4z" fill="currentColor" stroke="none" />
          </svg>
        </span>
        <span>Movie<span class="brand-accent">Reviews.</span></span>
      </RouterLink>

      <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-controls="main-nav" @click="menuOpen = !menuOpen">
        {{ menuOpen ? 'Close' : 'Menu' }}
        <svg viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path v-if="menuOpen" d="m4 4 12 12M16 4 4 16" /><path v-else d="M3 5h14M3 10h14M3 15h14" /></svg>
      </button>

      <nav id="main-nav" class="main-nav" :class="{ 'is-open': menuOpen }" aria-label="Main navigation">
        <RouterLink to="/" exact-active-class="is-active">Home</RouterLink>
        <RouterLink to="/reviews" active-class="is-active">Movie reviews</RouterLink>
        <RouterLink :to="{ name: 'home', hash: '#about' }" class="nav-about">Our story</RouterLink>
      </nav>
      <span class="header-note">FOR THE LOVE OF FILM</span>
    </div>
  </header>
</template>
