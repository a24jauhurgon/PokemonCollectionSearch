import { createWebHistory, createRouter } from 'vue-router'

import HomePage from '../pages/HomePage.vue'
import SearchPage from '../pages/SearchPage.vue'
import FavoritePage from '../pages/FavoritePage.vue'
import ItemPage from '../pages/ItemPage.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/search', component: SearchPage },
  { path: '/favorites', component: FavoritePage },
  { path: '/item/:id', component: ItemPage },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})