<template>
  <div
    class="app-drop"
    :class="{ 'app-drop--over': isOver }"
    @dragenter.prevent="onDragEnter"
    @dragover.prevent="onDragOver"
    @dragleave.prevent="onDragLeave"
    @drop.prevent="onDrop"
  >
    <slot />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { DRAG_DATA_TYPE } from '../constants';

const emit = defineEmits(['drop']);

const isOver = ref(false);

/*
 * Счётчик, а не флаг: dragleave срабатывает и при переходе
 * курсора на дочерний элемент, из-за чего флаг мигал бы.
 */
const enterCount = ref(0);

const onDragEnter = () => {
  enterCount.value += 1;
  isOver.value = true;
};

const onDragOver = event => {
  /* preventDefault тут уже сделан модификатором .prevent — он обязателен,
     иначе браузер не разрешит drop */
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'copy';
  }
};

const onDragLeave = () => {
  enterCount.value -= 1;

  if (enterCount.value <= 0) {
    enterCount.value = 0;
    isOver.value = false;
  }
};

const onDrop = event => {
  enterCount.value = 0;
  isOver.value = false;

  if (!event.dataTransfer) {
    return;
  }

  /* Данные DataTransfer читаются только в drop — в dragover они скрыты */
  const raw = event.dataTransfer.getData(DRAG_DATA_TYPE);

  if (!raw) {
    return;
  }

  let payload;

  try {
    payload = JSON.parse(raw);
  } catch {
    return;
  }

  emit('drop', payload);
};
</script>
