<template>
  <div class="sheet">
    <h2 class="title title--small sheet__title">Выберите тесто</h2>

    <div class="sheet__content dough">
      <label
        v-for="item in dough"
        :key="item.id"
        class="dough__input"
        :class="`dough__input--${doughSizes[item.id]}`"
      >
        <input
          type="radio"
          name="dought"
          :value="item.id"
          class="visually-hidden"
          :checked="modelValue === item.id"
          @change="emit('update:modelValue', item.id)"
        >
        <b>{{ item.name }}</b>
        <span>{{ item.description }}</span>
      </label>
    </div>
  </div>
</template>

<script setup>
import doughSizes from '../../common/data/doughSizes';

defineProps({
  /* id выбранного теста */
  modelValue: {
    type: Number,
    required: true
  },

  /* Каталог теста из моков */
  dough: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['update:modelValue']);
</script>

<style lang="scss" scoped>
@use "../../assets/scss/layout/sheet.scss";
@use "../../assets/scss/blocks/title.scss";
@use "../../assets/scss/blocks/dough.scss";
</style>
