import { createRouter, createWebHistory } from 'vue-router'
import { usuarioAtual } from '../sessao.js'
import LoginView from '../views/LoginView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: { name: 'login' } },
    { path: '/login', name: 'login', component: LoginView },
    {
      path: '/catalogo',
      name: 'catalogo',
      component: CatalogoView,
      meta: { exigeLogin: true }
    }
  ]
})

router.beforeEach(to => {
  const usuario = usuarioAtual()

  if (to.meta.exigeLogin && !usuario) return { name: 'login' }
  if (to.name === 'login' && usuario) return { name: 'catalogo' }
})

export default router
