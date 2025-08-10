import Home from '@/views/home/index.vue'
import About from '@/views/about/index.vue'
import Service from '@/views/services/service.vue'
import Portfolio from '@/views/portfolio/index.vue'
import PortfolioDetail from '@/views/portfolio/PortfolioDetail.vue';
import NotFound from '@/views/error/error.vue'
import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  { path: '/', name: 'home', component: Home }, 
  { path: '/about', name: 'about', component: About }, 
  { path: '/service', name: 'service', component: Service }, 
  { path: '/portfolio', name: 'portfolio', component: Portfolio}, 
  {
    path: '/portfolio/:id',
    name: 'PortfolioDetail',
    component: PortfolioDetail,
  },
  {path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound}, // 404 page
]

const router = createRouter({
    history: createWebHistory(),
    routes,
  });
  

export default router;
