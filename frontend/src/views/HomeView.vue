<template>
  <main class="content">
    <form action="#" method="post" @submit.prevent="onSubmit">
      <div class="content__wrapper">
        <h1 class="title title--big">Конструктор пиццы</h1>

        <div class="content__dough">
          <ConstructorDough
            :model-value="pizza.doughId"
            :dough="pizza.doughList"
            @update:model-value="pizza.setDoughId"
          />
        </div>

        <div class="content__diameter">
          <ConstructorSize
            :model-value="pizza.sizeId"
            :sizes="pizza.sizeList"
            @update:model-value="pizza.setSizeId"
          />
        </div>

        <div class="content__ingredients">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите ингредиенты</h2>

            <div class="sheet__content ingredients">
              <ConstructorSauce
                :model-value="pizza.sauceId"
                :sauces="pizza.sauceList"
                @update:model-value="pizza.setSauceId"
              />

              <ConstructorIngredients
                :ingredients="pizza.ingredientList"
                :selected="pizza.ingredients"
                @increment="pizza.incrementIngredient"
                @decrement="pizza.decrementIngredient"
              />
            </div>
          </div>
        </div>

        <div class="content__pizza">
          <label class="input">
            <span class="visually-hidden">Название пиццы</span>
            <input
              type="text"
              name="pizza_name"
              placeholder="Введите название пиццы"
              :value="pizza.name"
              @input="pizza.setName($event.target.value)"
            >
          </label>

          <ConstructorPizza
            :dough-id="pizza.doughId"
            :size-id="pizza.sizeId"
            :sauce-id="pizza.sauceId"
            :fillings="pizza.ingredients"
            @add-ingredient="pizza.incrementIngredient"
          />

          <div class="content__result">
            <p>Итого: {{ pizza.totalPrice }} ₽</p>
            <button type="submit" class="button" :disabled="!canSubmit">
              Готовьте!
            </button>
          </div>
        </div>
      </div>
    </form>
  </main>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { usePizzaStore, useCartStore } from '@/stores';
import {
  ConstructorDough,
  ConstructorSize,
  ConstructorSauce,
  ConstructorIngredients,
  ConstructorPizza
} from '@/modules/constructor';

const router = useRouter();
const pizza = usePizzaStore();
const cart = useCartStore();

/* В корзину уходит только пицца с начинкой */
const canSubmit = computed(() => pizza.ingredients.length > 0);

const onSubmit = () => {
  if (!canSubmit.value) {
    return;
  }

  cart.addPizza(pizza.getPizzaData());
  pizza.reset();
  router.push({ name: 'cart' });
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