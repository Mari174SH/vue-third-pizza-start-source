<template>
<main class="content">
  <form action="#" method="post">

    <div class="content__wrapper">
      <h1 class="title title--big">Конструктор пиццы</h1>

      <div class="content__dough">

        <div class="sheet">
          <h2 class="title title--small sheet__title">Выберите тесто</h2>

          <div class="sheet__content dough">
            <label
              v-for="(item, index) in dough"
              :key="item.id"
              class="dough__input"
              :class="`dough__input--${doughSizes[item.id]}`"
            >
              <input
                type="radio"
                name="dought"
                :value="item.id"
                class="visually-hidden"
                :checked="index === 0"
              >
              <b>{{ item.name }}</b>
              <span>{{ item.description }}</span>
            </label>
          </div>

        </div>

      </div>

      <div class="content__diameter">
        <div class="sheet">
          <h2 class="title title--small sheet__title">Выберите размер</h2>

          <div class="sheet__content diameter">
            <label
              v-for="size in sizes"
              :key="size.id"
              class="diameter__input"
              :class="`diameter__input--${sizeClasses[size.id]}`"
            >
              <input
                type="radio"
                name="diameter"
                :value="size.id"
                class="visually-hidden"
                :checked="size.multiplier === 2"
              >
              <span>{{ size.name }}</span>
            </label>
          </div>
        </div>
      </div>

      <div class="content__ingredients">
        <div class="sheet">
          <h2 class="title title--small sheet__title">Выберите ингредиенты</h2>

          <div class="sheet__content ingredients">

            <div class="ingredients__sauce">
              <p>Основной соус:</p>

              <label
                v-for="sauce in sauces"
                :key="sauce.id"
                class="radio ingredients__input"
              >
                <input
                  type="radio"
                  name="sauce"
                  :value="sauceClasses[sauce.id]"
                  :checked="sauce.id === 1"
                >
                <span>{{ sauce.name }}</span>
              </label>
            </div>

            <div class="ingredients__filling">
              <p>Начинка:</p>

              <ul class="ingredients__list">
                <li
                  v-for="ingredient in ingredients"
                  :key="ingredient.id"
                  class="ingredients__item"
                >
                  <span
                    class="filling"
                    :class="`filling--${ingredientClasses[ingredient.id]}`"
                  >
                    {{ ingredient.name }}
                  </span>

                  <div class="counter counter--orange ingredients__counter">
                    <button type="button" class="counter__button counter__button--minus" disabled>
                      <span class="visually-hidden">Меньше</span>
                    </button>
                    <input type="text" name="counter" class="counter__input" value="0">
                    <button type="button" class="counter__button counter__button--plus">
                      <span class="visually-hidden">Больше</span>
                    </button>
                  </div>
                </li>
              </ul>

            </div>

          </div>
        </div>
      </div>

      <div class="content__pizza">
        <label class="input">
          <span class="visually-hidden">Название пиццы</span>
          <input type="text" name="pizza_name" placeholder="Введите название пиццы">
        </label>

        <div class="content__constructor">
          <div class="pizza pizza--foundation--big-tomato">
            <div class="pizza__wrapper">
              <div class="pizza__filling pizza__filling--ananas"></div>
              <div class="pizza__filling pizza__filling--bacon"></div>
              <div class="pizza__filling pizza__filling--cheddar"></div>
            </div>
          </div>
        </div>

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
import dough from '../mocks/dough.json';
import sizes from '../mocks/sizes.json';
import sauces from '../mocks/sauces.json';
import ingredients from '../mocks/ingredients.json';

/* Словари-модификаторы: числовой id с сервера -> имя CSS-класса */
import doughSizes from '../common/data/doughSizes';
import sizeClasses from '../common/data/sizes';
import sauceClasses from '../common/data/sauces';
import ingredientClasses from '../common/data/ingredients';
</script>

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