<template>
  <footer class="site-footer">
    <div class="container footer-content">
      <div>
        <RouterLink to="/" class="footer-brand">Movie<span>Reviews.</span></RouterLink>
        <p>Good films deserve a good conversation.</p>
      </div>
      <nav aria-label="Footer navigation">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/reviews">All movie reviews</RouterLink>
        <RouterLink :to="{ name: 'home', hash: '#about' }">About the project</RouterLink>
      </nav>
    </div>
    <div class="container footer-bottom">
      <span>© {{ new Date().getFullYear() }} Movie Reviews</span>
      <span>A student film review project · MTM6407</span>
    </div>
  </footer>
</template>
