<template>
  <main class="layout">
    <div class="layout__sidebar sidebar">
      <RouterLink to="/" class="logo layout__logo">
        <img src="@/assets/img/logo.svg" alt="V!U!E! Pizza logo" width="90" height="40">
      </RouterLink>

      <RouterLink class="layout__link layout__link--active" :to="{ name: 'orders' }">
        История заказов
      </RouterLink>
      <RouterLink class="layout__link" :to="{ name: 'user' }">
        Мои данные
      </RouterLink>
    </div>

    <div class="layout__content">
      <div class="layout__title">
        <h1 class="title title--big">История заказов</h1>
      </div>

      <p v-if="!data.orders.length" class="sheet order">
        Заказов пока нет — соберите первую пиццу в конструкторе.
      </p>

      <section
        v-for="order in data.orders"
        :key="order.id"
        class="sheet order"
      >
        <div class="order__wrapper">
          <div class="order__number">
            <b>Заказ #{{ order.id }}</b>
          </div>

          <div class="order__sum">
            <span>Сумма заказа: {{ orderTotal(order) }} ₽</span>
          </div>

          <div class="order__button">
            <button
              type="button"
              class="button button--border"
              @click="data.removeOrder(order.id)"
            >
              Удалить
            </button>
          </div>

          <div class="order__button">
            <button type="button" class="button" @click="repeatOrder(order)">
              Повторить
            </button>
          </div>
        </div>

        <ul class="order__list">
          <li
            v-for="(pizza, index) in order.orderPizzas"
            :key="index"
            class="order__item"
          >
            <div class="product">
              <img
                src="@/assets/img/product.svg"
                class="product__img"
                width="56"
                height="56"
                :alt="pizza.name"
              >

              <div class="product__text">
                <h2>{{ pizza.name }}</h2>
                <p>
                  {{ sizeName(pizza.sizeId) }}, {{ doughLabel(pizza.doughId) }}<br>
                  Соус: {{ sauceName(pizza.sauceId) }}<br>
                  Начинка: {{ fillingsNames(pizza.ingredients) }}
                </p>
              </div>
            </div>

            <p class="order__price">{{ pizzaPrice(pizza) }} ₽</p>
          </li>
        </ul>

        <ul v-if="order.orderMisc && order.orderMisc.length" class="order__additional">
          <li v-for="item in order.orderMisc" :key="item.miscId">
            <img
              :src="miscImage(item.miscId)"
              width="20"
              height="30"
              :alt="miscName(item.miscId)"
            >
            <p>
              <span>{{ miscName(item.miscId) }}</span>
              <b>{{ miscPrice(item) }} ₽</b>
            </p>
          </li>
        </ul>

        <p class="order__address">Адрес доставки: {{ orderAddress(order) }}</p>
      </section>
    </div>
  </main>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { useDataStore, useCartStore } from '@/stores';
import doughCatalog from '@/mocks/dough.json';
import sizesCatalog from '@/mocks/sizes.json';
import saucesCatalog from '@/mocks/sauces.json';
import ingredientsCatalog from '@/mocks/ingredients.json';
import miscCatalog from '@/mocks/misc.json';
import colaImg from '@/assets/img/cola.svg';
import sauceImg from '@/assets/img/sauce.svg';
import potatoImg from '@/assets/img/potato.svg';

const data = useDataStore();
const cart = useCartStore();
const router = useRouter();

const byId = (list, id) => list.find(item => item.id === id);
const priceOf = (list, id) => byId(list, id)?.price ?? 0;

const sizeName = id => byId(sizesCatalog, id)?.name ?? '';
const sauceName = id => byId(saucesCatalog, id)?.name ?? '';

const DOUGH_FORMS = { 1: 'тонком', 2: 'толстом' };
const doughLabel = id => `на ${DOUGH_FORMS[id] ?? 'тонком'} тесте`;

const fillingsNames = list => {
  const names = (list ?? [])
    .map(item => byId(ingredientsCatalog, item.ingredientId)?.name)
    .filter(Boolean);

  return names.length ? names.join(', ') : 'нет';
};

/* Цена одной пиццы по справочникам — та же логика, что в сторе корзины */
const pizzaPrice = pizza => {
  const dough = priceOf(doughCatalog, pizza.doughId);
  const sauce = priceOf(saucesCatalog, pizza.sauceId);
  const fillings = (pizza.ingredients ?? []).reduce((sum, item) => {
    return sum + priceOf(ingredientsCatalog, item.ingredientId) * item.quantity;
  }, 0);
  const multiplier = byId(sizesCatalog, pizza.sizeId)?.multiplier ?? 1;

  return Math.round((dough + sauce + fillings) * multiplier * (pizza.quantity ?? 1));
};

const miscName = id => byId(miscCatalog, id)?.name ?? '';
const miscPrice = item => priceOf(miscCatalog, item.miscId) * item.quantity;

const orderTotal = order => {
  const pizzasSum = (order.orderPizzas ?? []).reduce((sum, pizza) => {
    return sum + pizzaPrice(pizza);
  }, 0);
  const miscSum = (order.orderMisc ?? []).reduce((sum, item) => {
    return sum + miscPrice(item);
  }, 0);

  return pizzasSum + miscSum;
};

const MISC_IMAGES = { 1: colaImg, 2: sauceImg, 3: potatoImg };
const miscImage = id => MISC_IMAGES[id] ?? colaImg;

const orderAddress = order => {
  const address = order.orderAddress;

  if (!address) {
    return 'Заберу сам';
  }

  const parts = [address.street, address.building && `д. ${address.building}`]
    .filter(Boolean);

  return parts.join(', ') || 'Заберу сам';
};

/* Повторить — те же пиццы и доп. товары снова в корзину */
const repeatOrder = order => {
  (order.orderPizzas ?? []).forEach(pizza => {
    cart.addPizza({
      name: pizza.name,
      quantity: pizza.quantity ?? 1,
      doughId: pizza.doughId,
      sizeId: pizza.sizeId,
      sauceId: pizza.sauceId,
      ingredients: (pizza.ingredients ?? []).map(item => ({ ...item }))
    });
  });

  (order.orderMisc ?? []).forEach(item => {
    cart.setMiscQuantity(item.miscId, item.quantity);
  });

  router.push({ name: 'cart' });
};
</script>

<style lang="scss" scoped>
@use "../assets/scss/layout/layout.scss";
@use "../assets/scss/layout/sidebar.scss";
@use "../assets/scss/blocks/logo.scss";
@use "../assets/scss/blocks/order.scss";
@use "../assets/scss/blocks/product.scss";
</style>