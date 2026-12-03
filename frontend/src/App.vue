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
