<template>
  <!--
    В template/src отдельного profile.html нет: «Мои данные» там одна
    страница (user-data.html), и она реализована в UserView.vue.
    Пока отдельной вёрстки для профиля не появилось, страница переиспользует
    её, чтобы маршрут /profile не отдавал 404 и не дублировал разметку.
  -->
  <UserView />
</template>

<script setup>
import UserView from './UserView.vue';
</script>
