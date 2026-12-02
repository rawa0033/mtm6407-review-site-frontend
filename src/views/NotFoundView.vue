<script setup>
// App passes the same collection to each view; this view only needs navigation.
defineProps({ movies: { type: Array, default: () => [] } })
</script>

<template>
  <section class="container not-found"><p class="eyebrow">404 / A MISSING SCENE</p><h1>Let’s get back<br /><em>to the good part.</em></h1><p>We couldn’t find that page. There are more stories waiting in the movie collection.</p><RouterLink class="button button-dark" to="/reviews">Browse movie reviews</RouterLink></section>
</template>
