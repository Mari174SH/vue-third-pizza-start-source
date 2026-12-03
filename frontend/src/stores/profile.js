import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

/*
 * Профиль: кто вошёл на сайт.
 * Пока данные статичные — авторизацию добавим позже, тогда здесь
 * появятся login/logout и запрос к API.
 */
export const useProfileStore = defineStore('profile', () => {
  const user = ref({
    id: 1,
    name: 'Василий Ложкин',
    phone: '+7 999-999-99-99',
    email: 'example@mail.ru',
    avatar: 'user5@2x.jpg'
  });

  const isAuthenticated = computed(() => Boolean(user.value));

  const setUser = data => {
    user.value = data;
  };

  const logout = () => {
    user.value = null;
  };

  return {
    user,
    isAuthenticated,
    setUser,
    logout
  };
});
