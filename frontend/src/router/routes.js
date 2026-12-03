import HomeView from '@/views/HomeView.vue';
import LoginView from '@/views/LoginView.vue';
import CartView from '@/views/CartView.vue';
import OrdersView from '@/views/OrdersView.vue';
import UserView from '@/views/UserView.vue';
import ProfileView from '@/views/ProfileView.vue';

/*
 * meta.layout — имя лейаута из карты в App.vue.
 *
 * AppLayout  — страницы с шапкой (конструктор, корзина).
 * BlankLayout — без шапки: логин, а также страницы с собственным
 *               сайдбаром (история заказов, мои данные).
 */
export default [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { layout: 'AppLayout' }
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartView,
    meta: { layout: 'AppLayout' }
  },
  {
    path: '/orders',
    name: 'orders',
    component: OrdersView,
    meta: { layout: 'BlankLayout' }
  },
  {
    path: '/user',
    name: 'user',
    component: UserView,
    meta: { layout: 'BlankLayout' }
  },
  {
    path: '/profile',
    name: 'profile',
    component: ProfileView,
    meta: { layout: 'BlankLayout' }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { layout: 'BlankLayout' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'home' }
  }
];
