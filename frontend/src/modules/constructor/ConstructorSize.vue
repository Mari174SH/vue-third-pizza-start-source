<template>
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
          :checked="modelValue === size.id"
          @change="emit('update:modelValue', size.id)"
        >
        <span>{{ size.name }}</span>
      </label>
    </div>
  </div>
</template>

<script setup>
import sizeClasses from '../../common/data/sizes';

defineProps({
  /* id выбранного размера */
  modelValue: {
    type: Number,
    required: true
  },

  /* Каталог размеров из моков */
  sizes: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['update:modelValue']);
</script>

<style lang="scss" scoped>
@use "../../assets/scss/layout/sheet.scss";
@use "../../assets/scss/blocks/title.scss";
@use "../../assets/scss/blocks/diameter.scss";
</style>
