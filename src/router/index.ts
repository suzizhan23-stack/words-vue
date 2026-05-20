import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import WordListPage from '../views/WordListPage.vue'
import WordDetailPage from '../views/WordDetailPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/words/:partOfSpeech/:letter',
      name: 'wordList',
      component: WordListPage,
    },
    {
      path: '/words/:partOfSpeech/:letter/:id',
      name: 'wordDetail',
      component: WordDetailPage,
    },
  ],
})

export default router
