<script setup>
import { computed, ref, watch } from 'vue'
import { assetUrl } from '../assetUrl'

const props = defineProps({
  movie: { type: Object, required: true },
  // Member 3 supplies this after adding the individual review route.
  reviewTo: { type: [String, Object], default: null },
})

const posterFailed = ref(false)
watch(() => props.movie.posterUrl, () => { posterFailed.value = false })

const rating = computed(() => {
  const raw = props.movie.rating
  if (raw === null || raw === undefined || raw === '') return null
  const value = Number(raw)
  return Number.isFinite(value) && value >= 0 && value <= 10 ? value.toFixed(1) : null
})
const genres = computed(() => Array.isArray(props.movie.genres) ? props.movie.genres : [])
const posterUrl = computed(() => assetUrl(props.movie.posterUrl))
</script>

<template>
  <article class="movie-card">
    <div class="movie-poster">
      <img v-if="posterUrl && !posterFailed" :src="posterUrl" :alt="movie.posterAlt || `${movie.title} theatrical poster`" width="500" height="750" loading="lazy" @error="posterFailed = true" />
      <div v-else class="poster-placeholder" role="img" :aria-label="`No poster available for ${movie.title}`"><span aria-hidden="true">MR</span><p>{{ movie.title }}</p></div>
      <span v-if="rating" class="rating-badge" :aria-label="`Sample score ${rating} out of 10`"><svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="m10 1 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L1 7.6l6.2-.9z" /></svg>{{ rating }}<small>/10</small></span>
    </div>
    <div class="movie-card-content">
      <p class="movie-meta"><span>{{ movie.releaseYear || 'Year not listed' }}</span><span v-if="genres[0]">{{ genres[0] }}</span></p>
      <h3><RouterLink v-if="reviewTo" :to="reviewTo">{{ movie.title }}</RouterLink><template v-else>{{ movie.title }}</template></h3>
      <p class="movie-excerpt">{{ movie.excerpt || 'A closer look at the story, the craft, and the moments that stay with you.' }}</p>
      <RouterLink v-if="reviewTo" class="text-link card-review-link" :to="reviewTo">Read review<span class="sr-only"> of {{ movie.title }}</span></RouterLink>
    </div>
  </article>
</template>
