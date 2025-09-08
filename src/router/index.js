import { createRouter, createWebHistory } from 'vue-router';
import testPage from '@/pages/TestPage.vue';
import testPage2 from '@/pages/TestPage2.vue';
import about from '@/pages/About.vue';

const routes = [
  { path: '/', component: testPage },
  { path: '/test2', component: testPage2 },
  { path: '/about', component: about }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
