import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../components/login.vue'),
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "about" */ '../views/AboutView.vue'),
  },
  {
    path: '/additem',
    name: 'additem',
    component: () => import('../components/addItem.vue'),
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../components/login.vue'),
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../components/register.vue'),
  },
  {
    path: '/edititem/:id?',
    name: 'edititem',
    component: () => import('../components/editItem.vue'),
  },
  {
    path: '/huixian/:id?',
    name: 'huixian',
    component: () => import('../components/huixian.vue'),
  },
    {
    path: '/Update_password',
    name: 'Update_password',
    component: () => import('../components/Update_password.vue'),
  },
    {
    path: '/Register_username',
    name: 'Register_username',
    component: () => import('../components/Register_username.vue'),
  },
    {
    path: '/home',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
