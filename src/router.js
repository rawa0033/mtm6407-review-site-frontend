import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import ReviewsView from './views/ReviewsView.vue'
import NotFoundView from './views/NotFoundView.vue'

const router = createRouter({
  // Hash history works on a static host without a server rewrite rule.
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: 'Home' } },
    { path: '/reviews', name: 'reviews', component: ReviewsView, meta: { title: 'Movie reviews' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView, meta: { title: 'Page not found' } },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 24 }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = `${to.meta.title || 'Home'} | Movie Reviews`
})

export default router
