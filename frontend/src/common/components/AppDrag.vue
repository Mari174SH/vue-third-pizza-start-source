<template>
  <div
    class="app-drag"
    :class="{ 'app-drag--dragging': isDragging }"
    draggable="true"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
  >
    <slot />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { DRAG_DATA_TYPE } from '../constants';

const props = defineProps({
  /* Данные, которые «поедут» вместе с элементом */
  payload: {
    type: [Object, Array, String, Number],
    required: true
  }
});

const emit = defineEmits(['dragstart', 'dragend']);

const isDragging = ref(false);

const onDragStart = event => {
  if (!event.dataTransfer) {
    return;
  }

  /* Разрешаем и копирование, и перемещение */
  event.dataTransfer.effectAllowed = 'copyMove';

  /*
   * setData обязателен: без него Safari не начинает перетаскивание,
   * а Chrome не отдаст событие drop.
   */
  event.dataTransfer.setData(DRAG_DATA_TYPE, JSON.stringify(props.payload));

  isDragging.value = true;
  emit('dragstart', props.payload);
};

const onDragEnd = () => {
  isDragging.value = false;
  emit('dragend');
};
</script>