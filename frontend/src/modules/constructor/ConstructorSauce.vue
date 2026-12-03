<template>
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
        :value="sauce.id"
        :checked="modelValue === sauce.id"
        @change="emit('update:modelValue', sauce.id)"
      >
      <span>{{ sauce.name }}</span>
    </label>
  </div>
</template>

<script setup>
defineProps({
  /* id выбранного соуса */
  modelValue: {
    type: Number,
    required: true
  },

  /* Каталог соусов из моков */
  sauces: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['update:modelValue']);
</script>

<style lang="scss" scoped>
@use "../../assets/scss/blocks/radio.scss";
@use "../../assets/scss/blocks/ingredients.scss";
</style>
