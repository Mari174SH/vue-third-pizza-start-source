<template>
  <main class="content">
    <form action="#" method="post">

      <div class="content__wrapper">
        <h1 class="title title--big">Конструктор пиццы</h1>

        <div class="content__dough">
          <ConstructorDough
            v-model="builder.doughId"
            :dough="dough"
          />
        </div>

        <div class="content__diameter">
          <ConstructorSize
            v-model="builder.sizeId"
            :sizes="sizes"
          />
        </div>

        <div class="content__ingredients">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите ингредиенты</h2>

            <div class="sheet__content ingredients">
              <ConstructorSauce
                v-model="builder.sauceId"
                :sauces="sauces"
              />

              <ConstructorIngredients
                :ingredients="ingredients"
                :selected="builder.ingredients"
                @increment="incrementIngredient"
                @decrement="decrementIngredient"
              />
            </div>
          </div>
        </div>

        <div class="content__pizza">
          <label class="input">
            <span class="visually-hidden">Название пиццы</span>
            <input type="text" name="pizza_name" placeholder="Введите название пиццы">
          </label>

          <ConstructorPizza
            :dough-id="builder.doughId"
            :size-id="builder.sizeId"
            :sauce-id="builder.sauceId"
            :fillings="builder.ingredients"
            @add-ingredient="incrementIngredient"
          />

          <div class="content__result">
            <p>Итого: 0 ₽</p>
            <button type="button" class="button" disabled>Готовьте!</button>
          </div>
        </div>

      </div>

    </form>
  </main>
</template>

<script setup>
import { reactive } from 'vue';
import dough from '../mocks/dough.json';
import sizes from '../mocks/sizes.json';
import sauces from '../mocks/sauces.json';
import ingredients from '../mocks/ingredients.json';
import { MAX_INGREDIENT_QUANTITY } from '../common/constants';
import {
  ConstructorDough,
  ConstructorSize,
  ConstructorSauce,
  ConstructorIngredients,
  ConstructorPizza
} from '../modules/constructor';

/* Состояние конструктора: что выбрано и сколько порций добавлено */
const builder = reactive({
  doughId: 1,
  sizeId: 2,
  sauceId: 1,
  ingredients: []
});

/*
 * Увеличение количества ингредиента: вызывается и кнопкой «+»,
 * и перетаскиванием ингредиента на пиццу.
 */
const incrementIngredient = id => {
  const item = builder.ingredients.find(value => value.ingredientId === id);

  if (!item) {
    builder.ingredients.push({ ingredientId: id, quantity: 1 });
    return;
  }

  if (item.quantity < MAX_INGREDIENT_QUANTITY) {
    item.quantity += 1;
  }
};

const decrementIngredient = id => {
  const item = builder.ingredients.find(value => value.ingredientId === id);

  if (!item) {
    return;
  }

  item.quantity -= 1;

  if (item.quantity <= 0) {
    const index = builder.ingredients.indexOf(item);
    builder.ingredients.splice(index, 1);
  }
};
</script>

<style lang="scss" scoped>
@use "../assets/scss/layout/content.scss";
@use "../assets/scss/layout/sheet.scss";
@use "../assets/scss/blocks/title.scss";
@use "../assets/scss/blocks/input.scss";
@use "../assets/scss/blocks/button.scss";
@use "../assets/scss/blocks/ingredients.scss";
</style>

<style lang="scss" scoped>
@use "../assets/scss/layout/content.scss";
@use "../assets/scss/layout/sheet.scss";
@use "../assets/scss/blocks/title.scss";
@use "../assets/scss/blocks/dough.scss";
@use "../assets/scss/blocks/diameter.scss";
@use "../assets/scss/blocks/ingredients.scss";
@use "../assets/scss/blocks/filling.scss";
@use "../assets/scss/blocks/counter.scss";
@use "../assets/scss/blocks/radio.scss";
@use "../assets/scss/blocks/input.scss";
@use "../assets/scss/blocks/button.scss";
@use "../assets/scss/blocks/pizza.scss";
</style>