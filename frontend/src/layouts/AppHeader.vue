```vue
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

<style lang="scss" scoped>
@use "@/assets/scss/layout/header.scss";
@use "@/assets/scss/blocks/logo.scss";
</style>

```