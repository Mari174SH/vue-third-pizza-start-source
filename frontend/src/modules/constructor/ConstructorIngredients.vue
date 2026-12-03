<template>
  <div class="ingredients__filling">
    <p>Начинка:</p>

    <ul class="ingredients__list">
      <AppDrag
        v-for="ingredient in ingredients"
        :key="ingredient.id"
        tag="li"
        class="ingredients__item"
        :payload="{ type: 'ingredient', id: ingredient.id }"
      >
        <span
          class="filling"
          :class="`filling--${ingredientClasses[ingredient.id]}`"
        >
          {{ ingredient.name }}
        </span>

        <div class="counter counter--orange ingredients__counter">
          <button
            type="button"
            class="counter__button counter__button--minus"
            :disabled="getQuantity(ingredient.id) === 0"
            @click="emit('decrement', ingredient.id)"
          >
            <span class="visually-hidden">Меньше</span>
          </button>
          <input
            type="text"
            name="counter"
            class="counter__input"
            :value="getQuantity(ingredient.id)"
            readonly
          >
          <button
            type="button"
            class="counter__button counter__button--plus"
            :disabled="getQuantity(ingredient.id) === MAX_QUANTITY"
            @click="emit('increment', ingredient.id)"
          >
            <span class="visually-hidden">Больше</span>
          </button>
        </div>
      </AppDrag>
    </ul>
  </div>
</template>

<script setup>
import { AppDrag } from '../../common/components';
import ingredientClasses from '../../common/data/ingredients';
import { MAX_INGREDIENT_QUANTITY } from '../../common/constants';

const MAX_QUANTITY = MAX_INGREDIENT_QUANTITY;

const props = defineProps({
  /* Каталог ингредиентов из моков */
  ingredients: {
    type: Array,
    required: true
  },

  /* Выбранные ингредиенты: [{ ingredientId, quantity }] */
  selected: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['increment', 'decrement']);

const getQuantity = id => {
  const item = props.selected.find(value => value.ingredientId === id);
  return item ? item.quantity : 0;
};
</script>

<style lang="scss" scoped>
@use "../../assets/scss/blocks/filling.scss";
@use "../../assets/scss/blocks/counter.scss";
@use "../../assets/scss/blocks/ingredients.scss";
</style>
