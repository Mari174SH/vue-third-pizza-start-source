import HomeView from '@/views/HomeView.vue';
import SignInView from '@/views/SignInView.vue';

/*
 * meta.layout — имя лейаута из карты в App.vue.
 * Табличные названия вместо ссылок на компоненты: в routes.js не нужен
 * импорт лейаутов, а meta остаётся сериализуемой (пригодится для навигации).
 */
export default [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { layout: 'AppLayout' }
  },
  {
    path: '/login',
    name: 'login',
    component: SignInView,
    meta: { layout: 'BlankLayout' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'home' }
  }
];
