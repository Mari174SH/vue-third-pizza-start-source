#!/usr/bin/env bash
# Создание файлов для задания 3.14 (vue-router + динамические лейауты).
# Запускать из папки frontend/ (или из корня репозитория — определит сам).

set -euo pipefail

# --- определяем базу ---------------------------------------------------------
if [ -d "src/views" ]; then
  BASE="."
elif [ -d "frontend/src/views" ]; then
  BASE="frontend"
else
  echo "✗ Не вижу папку src/views. Запустите скрипт из frontend/ или из корня репозитория." >&2
  exit 1
fi

echo "База: $BASE"

mkdir -p "$BASE/src/router" "$BASE/src/layouts" "$BASE/src/views"

# --- src/router/index.js -----------------------------------------------------
cat > "$BASE/src/router/index.js" <<'EOF'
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
EOF

# --- src/router/routes.js ----------------------------------------------------
cat > "$BASE/src/router/routes.js" <<'EOF'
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
EOF

# --- src/App.vue -------------------------------------------------------------
cat > "$BASE/src/App.vue" <<'EOF'
<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { AppLayout, BlankLayout } from '@/layouts';

/*
 * Автоматический шаблон: лейаут берётся из meta.layout текущего маршрута.
 * Если ничего не указано — обычный AppLayout с шапкой, чтобы не забывать
 * писать meta на каждом новом маршруте.
 */
const layouts = { AppLayout, BlankLayout };

const route = useRoute();

const layout = computed(() => layouts[route.meta.layout] ?? AppLayout);
</script>

<template>
  <component :is="layout">
    <RouterView />
  </component>
</template>

<style lang="scss">
@import "@/assets/scss/app.scss";
</style>
EOF

# --- src/layouts/BlankLayout.vue --------------------------------------------
cat > "$BASE/src/layouts/BlankLayout.vue" <<'EOF'
<template>
  <div class="blank-layout">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.blank-layout {
  display: flex;

  min-height: 100vh;
}
</style>
EOF

# --- src/layouts/AppHeader.vue ----------------------------------------------
cat > "$BASE/src/layouts/AppHeader.vue" <<'EOF'
<template>
<header class="header">
  <div class="header__logo">
    <RouterLink to="/" class="logo">
      <img src="@/assets/img/logo.svg" alt="V!U!E! Pizza logo" width="90" height="40">
    </RouterLink>
  </div>
  <div class="header__cart">
    <!-- позже будет RouterLink на маршрут корзины -->
    <RouterLink :to="{ name: 'home' }">0 ₽</RouterLink>
  </div>
  <div class="header__user">
    <RouterLink to="/login" class="header__login">
      <span>Войти</span>
    </RouterLink>
  </div>
</header>
</template>
EOF

# --- src/layouts/index.js ----------------------------------------------------
cat > "$BASE/src/layouts/index.js" <<'EOF'
export { default as AppHeader } from './AppHeader.vue';
export { default as AppLayout } from './AppLayout.vue';
export { default as BlankLayout } from './BlankLayout.vue';
EOF

# --- src/views/SignInView.vue ------------------------------------------------
cat > "$BASE/src/views/SignInView.vue" <<'EOF'
<template>
  <div class="sign-form">
    <RouterLink to="/" class="close close--white">
      <span class="visually-hidden">Закрыть форму авторизации</span>
    </RouterLink>

    <div class="sign-form__title">
      <h1 class="title title--small">Авторизуйтесь на сайте</h1>
    </div>

    <form action="#" method="post">
      <div class="sign-form__input">
        <label class="input">
          <span>E-mail</span>
          <input type="email" name="email" placeholder="example@mail.ru">
        </label>
      </div>

      <div class="sign-form__input">
        <label class="input">
          <span>Пароль</span>
          <input type="password" name="pass" placeholder="***********">
        </label>
      </div>

      <button type="submit" class="button">Авторизоваться</button>
    </form>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>

<style lang="scss" scoped>
/*
 * Стили только этой страницы. title, input и button уже подключены
 * глобально через pages.scss в app.scss.
 */
@use "../assets/scss/layout/sign-form.scss";
@use "../assets/scss/blocks/close.scss";
</style>
EOF

# --- src/views/index.js ------------------------------------------------------
cat > "$BASE/src/views/index.js" <<'EOF'
export { default as HomeView } from './HomeView.vue';
export { default as SignInView } from './SignInView.vue';
EOF

# --- main.js: подключаем роутер, если ещё не подключён ----------------------
if grep -q "use(router)" "$BASE/src/main.js" 2>/dev/null; then
  echo "• main.js: роутер уже подключён, не трогаю"
else
  cat > "$BASE/src/main.js" <<'EOF'
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

createApp(App).use(router).mount('#app');
EOF
  echo "• main.js: подключил роутер (если у вас был createPinia — добавьте app.use(createPinia()) вручную)"
fi

echo
echo "Готово. Созданы/обновлены:"
echo "  $BASE/src/router/index.js"
echo "  $BASE/src/router/routes.js"
echo "  $BASE/src/App.vue"
echo "  $BASE/src/layouts/BlankLayout.vue"
echo "  $BASE/src/layouts/index.js"
echo "  $BASE/src/layouts/AppHeader.vue"
echo "  $BASE/src/views/SignInView.vue"
echo "  $BASE/src/views/index.js"
echo
echo "Осталось: npm install vue-router@4 && npm run dev"
