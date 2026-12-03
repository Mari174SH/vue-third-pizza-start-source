<template>
  <div class="counter">
    <button
      type="button"
      class="counter__button counter__button--minus"
      :disabled="isMin"
      @click="decrement"
    >
      <span class="visually-hidden">Меньше</span>
    </button>

    <input
      type="text"
      class="counter__input"
      :name="name"
      :value="value"
      readonly
    >

    <button
      type="button"
      class="counter__button counter__button--plus"
      :disabled="isMax"
      @click="increment"
    >
      <span class="visually-hidden">Больше</span>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  /* Текущее значение счётчика */
  value: {
    type: Number,
    default: 0
  },

  /* Нижняя граница: на ней блокируется «минус» */
  min: {
    type: Number,
    default: 0
  },

  /* Верхняя граница: на ней блокируется «плюс» */
  max: {
    type: Number,
    default: Number.MAX_SAFE_INTEGER
  },

  /* Имя поля ввода — нужно для нативной формы и автотестов */
  name: {
    type: String,
    default: 'counter'
  }
});

/*
 * События без полезной нагрузки: родитель сам знает, к чему относится
 * счётчик. В конструкторе он подпишется как
 * @increment="emit('increment', ingredient.id)".
 */
const emit = defineEmits(['increment', 'decrement']);

const increment = () => {
  if (!isMax.value) {
    emit('increment');
  }
};

const decrement = () => {
  if (!isMin.value) {
    emit('decrement');
  }
};

const isMin = computed(() => props.value <= props.min);
const isMax = computed(() => props.value >= props.max);
</script>

<style lang="scss" scoped>
@use "../../assets/scss/blocks/counter.scss";
</style>
