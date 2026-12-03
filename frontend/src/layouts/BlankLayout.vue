<template>
  <div class="blank-layout">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.blank-layout {
  display: flex;

  min-height: 100vh;
}
</style>
