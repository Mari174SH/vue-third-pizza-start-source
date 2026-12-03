<template>
  <main class="layout">
    <div class="layout__sidebar sidebar">
      <RouterLink to="/" class="logo layout__logo">
        <img src="@/assets/img/logo.svg" alt="V!U!E! Pizza logo" width="90" height="40">
      </RouterLink>

      <RouterLink class="layout__link" :to="{ name: 'orders' }">
        История заказов
      </RouterLink>
      <RouterLink class="layout__link layout__link--active" :to="{ name: 'user' }">
        Мои данные
      </RouterLink>
    </div>

    <div class="layout__content">
      <div class="layout__title">
        <h1 class="title title--big">Мои данные</h1>
      </div>

      <div class="user">
        <picture>
          <img
            :src="avatar"
            :alt="profile.user.name || 'Пользователь'"
            width="72"
            height="72"
          >
        </picture>

        <div class="user__name">
          <span>{{ profile.user.name || 'Гость' }}</span>
        </div>

        <p class="user__phone">
          Контактный телефон:
          <span>{{ profile.user.phone || '+7 999-999-99-99' }}</span>
        </p>
      </div>

      <div
        v-for="address in data.addresses"
        :key="address.id"
        class="layout__address"
      >
        <div class="sheet address-form">
          <div class="address-form__header">
            <b>Адрес №{{ address.id }}. {{ address.name }}</b>

            <div class="address-form__edit">
              <button
                type="button"
                class="icon"
                @click="data.removeAddress(address.id)"
              >
                <span class="visually-hidden">Удалить адрес</span>
              </button>
            </div>
          </div>

          <p>
            {{ address.street }}, д. {{ address.building }}<template v-if="address.flat">, кв. {{ address.flat }}</template>
          </p>

          <small v-if="address.comment">{{ address.comment }}</small>
        </div>
      </div>

      <p v-if="!data.addresses.length" class="layout__address">
        Адресов пока нет — добавьте первый.
      </p>

      <div v-if="isFormOpen" class="layout__address">
        <form
          action="#"
          method="post"
          class="address-form address-form--opened sheet"
          @submit.prevent="onSave"
        >
          <div class="address-form__header">
            <b>Новый адрес</b>
          </div>

          <div class="address-form__wrapper">
            <div class="address-form__input">
              <label class="input">
                <span>Название адреса*</span>
                <input
                  v-model="form.name"
                  type="text"
                  name="addr-name"
                  placeholder="Введите название адреса"
                  required
                >
              </label>
            </div>

            <div class="address-form__input address-form__input--size--normal">
              <label class="input">
                <span>Улица*</span>
                <input
                  v-model="form.street"
                  type="text"
                  name="addr-street"
                  placeholder="Введите название улицы"
                  required
                >
              </label>
            </div>

            <div class="address-form__input address-form__input--size--small">
              <label class="input">
                <span>Дом*</span>
                <input
                  v-model="form.building"
                  type="text"
                  name="addr-house"
                  placeholder="Введите номер дома"
                  required
                >
              </label>
            </div>

            <div class="address-form__input address-form__input--size--small">
              <label class="input">
                <span>Квартира</span>
                <input
                  v-model="form.flat"
                  type="text"
                  name="addr-apartment"
                  placeholder="Введите № квартиры"
                >
              </label>
            </div>

            <div class="address-form__input">
              <label class="input">
                <span>Комментарий</span>
                <input
                  v-model="form.comment"
                  type="text"
                  name="addr-comment"
                  placeholder="Введите комментарий"
                >
              </label>
            </div>
          </div>

          <div class="address-form__buttons">
            <button
              type="button"
              class="button button--transparent"
              @click="closeForm"
            >
              Отмена
            </button>
            <button type="submit" class="button">Сохранить</button>
          </div>
        </form>
      </div>

      <div class="layout__button">
        <button
          v-if="!isFormOpen"
          type="button"
          class="button button--border"
          @click="openForm"
        >
          Добавить новый адрес
        </button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { RouterLink } from 'vue-router';
import { useProfileStore, useDataStore } from '@/stores';
import userAvatar from '@/assets/img/users/user5@2x.jpg';

const profile = useProfileStore();
const data = useDataStore();

const avatar = userAvatar;

const isFormOpen = ref(false);

const createEmptyForm = () => ({
  name: '',
  street: '',
  building: '',
  flat: '',
  comment: ''
});

const form = reactive(createEmptyForm());

const openForm = () => {
  Object.assign(form, createEmptyForm());
  isFormOpen.value = true;
};

const closeForm = () => {
  isFormOpen.value = false;
};

const onSave = () => {
  if (!form.name.trim() || !form.street.trim() || !form.building.trim()) {
    return;
  }

  data.addAddress({
    name: form.name.trim(),
    street: form.street.trim(),
    building: form.building.trim(),
    flat: form.flat.trim(),
    comment: form.comment.trim(),
    userId: profile.user.id
  });

  closeForm();
};
</script>

<style lang="scss" scoped>
@use "../assets/scss/layout/layout.scss";
@use "../assets/scss/layout/sidebar.scss";
@use "../assets/scss/blocks/logo.scss";
@use "../assets/scss/blocks/user.scss";
@use "../assets/scss/blocks/address-form.scss";
@use "../assets/scss/blocks/icon.scss";
</style>