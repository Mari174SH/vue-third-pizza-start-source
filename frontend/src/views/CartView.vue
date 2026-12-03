<template>
  <form action="#" method="post" class="layout-form" @submit.prevent="onSubmit">
    <main class="content cart">
      <div class="container">
        <div class="cart__title">
          <h1 class="title title--big">Корзина</h1>
        </div>

        <ul v-if="!cart.isEmpty" class="cart-list sheet">
          <li v-for="pizza in cart.pizzas" :key="pizza.id" class="cart-list__item">
            <div class="product cart-list__product">
              <img
                src="@/assets/img/product.svg"
                class="product__img"
                width="56"
                height="56"
                :alt="pizza.name"
              >
              <div class="product__text">
                <h2>{{ pizza.name }}</h2>
                <ul>
                  <li>{{ sizeName(pizza.sizeId) }}, {{ doughLabel(pizza.doughId) }}</li>
                  <li>Соус: {{ sauceName(pizza.sauceId) }}</li>
                  <li>Начинка: {{ fillingsNames(pizza.ingredients) }}</li>
                </ul>
              </div>
            </div>

            <AppCounter
              class="cart-list__counter"
              :value="pizza.quantity"
              :min="1"
              :max="MAX_QUANTITY"
              @increment="cart.incrementPizzaQuantity(pizza.id)"
              @decrement="cart.decrementPizzaQuantity(pizza.id)"
            />

            <div class="cart-list__price">
              <b>{{ cart.pizzaPrice(pizza) }} ₽</b>
            </div>

            <div class="cart-list__button">
              <button
                type="button"
                class="cart-list__edit"
                @click="cart.removePizza(pizza.id)"
              >
                Удалить
              </button>
            </div>
          </li>
        </ul>

        <p v-else class="cart-list sheet">
          В корзине пока пусто — соберите пиццу в конструкторе.
        </p>

        <div class="cart__additional">
          <ul class="additional-list">
            <li
              v-for="product in cart.miscList"
              :key="product.id"
              class="additional-list__item sheet"
            >
              <p class="additional-list__description">
                <img
                  :src="miscImage(product)"
                  width="39"
                  height="60"
                  :alt="product.name"
                >
                <span>{{ product.name }}</span>
              </p>

              <div class="additional-list__wrapper">
                <AppCounter
                  class="additional-list__counter"
                  :value="miscQuantity(product.id)"
                  :min="0"
                  :max="MAX_QUANTITY"
                  @increment="cart.incrementMisc(product.id)"
                  @decrement="cart.decrementMisc(product.id)"
                />

                <div class="additional-list__price">
                  <b>× {{ product.price }} ₽</b>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div class="cart__form">
          <div class="cart-form">
            <label class="cart-form__select">
              <span class="cart-form__label">Получение заказа:</span>

              <select name="test" class="select">
                <option value="1">Заберу сам</option>
                <option value="2">Новый адрес</option>
                <option value="3">Дом</option>
              </select>
            </label>

            <label class="input input--big-label">
              <span>Контактный телефон:</span>
              <input
                type="text"
                name="tel"
                placeholder="+7 999-999-99-99"
                :value="cart.phone"
                @input="cart.setPhone($event.target.value)"
              >
            </label>

            <div class="cart-form__address">
              <span class="cart-form__label">Новый адрес:</span>

              <div class="cart-form__input">
                <label class="input">
                  <span>Улица*</span>
                  <input type="text" name="street">
                </label>
              </div>

              <div class="cart-form__input cart-form__input--small">
                <label class="input">
                  <span>Дом*</span>
                  <input type="text" name="house">
                </label>
              </div>

              <div class="cart-form__input cart-form__input--small">
                <label class="input">
                  <span>Квартира</span>
                  <input type="text" name="apartment">
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <section class="footer">
      <div class="footer__more">
        <RouterLink to="/" class="button button--border button--arrow">
          Хочу еще одну
        </RouterLink>
      </div>
      <p class="footer__text">
        Перейти к конструктору<br>чтоб собрать ещё одну пиццу
      </p>
      <div class="footer__price">
        <b>Итого: {{ cart.totalPrice }} ₽</b>
      </div>

      <div class="footer__submit">
        <button type="submit" class="button" :disabled="cart.isEmpty">
          Оформить заказ
        </button>
      </div>
    </section>
  </form>
</template>

<script setup>
import { RouterLink } from 'vue-router';
import { AppCounter } from '@/common/components';
import { useCartStore } from '@/stores';
import doughCatalog from '@/mocks/dough.json';
import sizesCatalog from '@/mocks/sizes.json';
import saucesCatalog from '@/mocks/sauces.json';
import ingredientsCatalog from '@/mocks/ingredients.json';
import colaImg from '@/assets/img/cola.svg';
import sauceImg from '@/assets/img/sauce.svg';
import potatoImg from '@/assets/img/potato.svg';

const MAX_QUANTITY = 10;

const cart = useCartStore();

/* Картинки доп. товаров по id из моков */
const MISC_IMAGES = {
  1: colaImg,
  2: sauceImg,
  3: potatoImg
};

/* Названия для расшифровки состава пиццы */
const byId = (list, id) => list.find(item => item.id === id);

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

const miscQuantity = id => {
  return cart.misc.find(item => item.miscId === id)?.quantity ?? 0;
};

const miscImage = product => MISC_IMAGES[product.id] ?? colaImg;

/* Отправка заказа появится, когда подключим API */
const onSubmit = () => {};
</script>

<style lang="scss" scoped>
@use "../assets/scss/layout/layout-form.scss";
@use "../assets/scss/blocks/cart.scss";
@use "../assets/scss/blocks/cart-list.scss";
@use "../assets/scss/blocks/product.scss";
@use "../assets/scss/blocks/additional-list.scss";
@use "../assets/scss/blocks/cart-form.scss";
@use "../assets/scss/blocks/counter.scss";
@use "../assets/scss/blocks/select.scss";
@use "../assets/scss/blocks/footer.scss";
</style>