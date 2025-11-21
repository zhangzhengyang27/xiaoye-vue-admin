import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/About.vue'),
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/login/login.vue'),
  },
  {
    path: '/icons/remix',
    name: 'RemixIcons',
    component: () => import('../views/icons/RemixIcons.vue'),
  },
  {
    path: '/icons/ant',
    name: 'AntIcons',
    component: () => import('../views/icons/AntIcons.vue'),
  },
  {
    path: '/icons/demo',
    name: 'IconDemo',
    component: () => import('../views/IconDemo.vue'),
  },
  {
    path: '/antd',
    name: 'AntDesignDemo',
    component: () => import('../views/AntDesignDemo.vue'),
  },
  // 404 页面
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
