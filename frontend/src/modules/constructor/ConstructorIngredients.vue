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

        <AppCounter
          class="counter--orange ingredients__counter"
          :value="getQuantity(ingredient.id)"
          :max="MAX_QUANTITY"
          @increment="emit('increment', ingredient.id)"
          @decrement="emit('decrement', ingredient.id)"
        />
      </AppDrag>
    </ul>
  </div>
</template>

<script setup>
import { AppDrag, AppCounter } from '../../common/components';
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
@use "../../assets/scss/blocks/ingredients.scss";
</style>
