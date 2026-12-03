import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

/*
 * Профиль — модель User из API:
 *   { id, name, email, avatar, phone }
 */
export const useProfileStore = defineStore('profile', () => {
  const user = ref({
    id: '',
    name: '',
    email: '',
    avatar: '',
    phone: ''
  });

  /* Вошёл пользователь или нет — решает токен, а не объект user */
  const token = ref('');

  const isAuthenticated = computed(() => Boolean(token.value));

  const setUser = data => {
    user.value = data;
  };

  const setToken = value => {
    token.value = value;
  };

  const logout = () => {
    user.value = { id: '', name: '', email: '', avatar: '', phone: '' };
    token.value = '';
  };

  return {
    user,
    token,
    isAuthenticated,
    setUser,
    setToken,
    logout
  };
});