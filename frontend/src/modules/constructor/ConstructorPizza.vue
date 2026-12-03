```vue
<template>
  <AppDrop
    class="content__constructor"
    @drop="onDrop"
  >
    <div
      class="pizza"
      :class="`pizza--foundation--${foundation}`"
      :style="pizzaStyle"
    >
      <div class="pizza__wrapper">
        <div
          v-for="filling in fillingsView"
          :key="filling.ingredientId"
          class="pizza__filling"
          :class="filling.classes"
        />
      </div>
    </div>
  </AppDrop>
</template>

<script setup>
import { computed } from 'vue';
import { AppDrop } from '../../common/components';
import doughSizes from '../../common/data/doughSizes';
import sauceClasses from '../../common/data/sauces';
import ingredientClasses from '../../common/data/ingredients';

const props = defineProps({
  doughId: {
    type: Number,
    required: true
  },
  sizeId: {
    type: Number,
    required: true
  },
  sauceId: {
    type: Number,
    required: true
  },

  /* Выбранные ингредиенты: [{ ingredientId, quantity }] */
  fillings: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['add-ingredient']);

/*
 * Основа пиццы — это тесто + соус, а не размер:
 *   small-* — тонкое тесто (тонкий бортик),
 *   big-*   — толстое тесто (широкий бортик).
 * Размер на картинку основы не влияет — он меняет масштаб самой пиццы.
 */
const foundation = computed(() => {
  const base = doughSizes[props.doughId] === 'large' ? 'big' : 'small';
  return `${base}-${sauceClasses[props.sauceId]}`;
});

/*
 * Размер рисуем шириной пиццы относительно контейнера (315px):
 * 23 см — 50%, 32 см — 70%, 45 см — 100%.
 */
const PIZZA_SIZE_SCALE = { 1: '50%', 2: '70%', 3: '100%' };

const pizzaStyle = computed(() => ({
  width: PIZZA_SIZE_SCALE[props.sizeId] || '100%'
}));

/*
 * Количество порций рисуется модификаторами:
 * 1 — базовый слой, 2 — --second, 3 — --third.
 * Больше трёх на один ингредиент не даёт MAX_INGREDIENT_QUANTITY.
 */
const fillingModifiers = ['', 'second', 'third'];

const fillingsView = computed(() =>
  props.fillings
    .filter(item => item.quantity > 0)
    .map(item => {
      const modifiers = [`pizza__filling--${ingredientClasses[item.ingredientId]}`];
      const modifier = fillingModifiers[item.quantity - 1];

      if (modifier) {
        modifiers.push(`pizza__filling--${modifier}`);
      }

      return {
        ingredientId: item.ingredientId,
        classes: modifiers
      };
    })
);

const onDrop = payload => {
  if (payload && payload.type === 'ingredient') {
    emit('add-ingredient', payload.id);
  }
};
</script>

<style lang="scss" scoped>
@use "../../assets/scss/blocks/pizza.scss";

.pizza {
  margin: 0 auto;
  transition: width 0.25s ease;
}

/*
 * Компенсация недоработки в pizza.scss: у псевдоэлементов нет
 * background-size / position / repeat, поэтому 2-я и 3-я порции
 * рисовались в натуральную величину SVG (301×301 — «большая» пицца).
 * Правим локально, файлы курса не трогаем.
 */
.pizza__filling::before,
.pizza__filling::after {
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100%;
}
</style>

```