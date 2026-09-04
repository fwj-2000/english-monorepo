<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView v-slot="{ Component }">
    <Transition name="rw-route" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>
</template>

<style scoped>
.rw-route-enter-active,
.rw-route-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.22s ease;
}

.rw-route-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.rw-route-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
