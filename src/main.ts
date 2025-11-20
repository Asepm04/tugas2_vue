import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'

import Stock from './pages/Stock.vue'
import Index from './pages/index.vue'
import tracking from './pages/tracking.vue'

const routes = [


    { path: '/', component: Index },
    { path: '/stock', component: Stock },
    {path:'/tracking',component: tracking}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

createApp(App).use(router).mount('#app')
