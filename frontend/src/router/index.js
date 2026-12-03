import { createRouter, createWebHistory } from 'vue-router';
import routes from './routes';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,

  /*
   * При переходе на другую страницу возвращаемся к началу — иначе
   * после прокрутки конструктора логин открывается на той же позиции.
   */
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;
