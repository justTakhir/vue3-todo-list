<script setup lang="ts">
import { ref } from "vue";
  const emit = defineEmits(['clickOutside'])
  // const open = ref(false);
  
  // const openModel = defineModel();

// @click="open = false"
// :open="open"
</script>

<template>
  <div @click="emit('clickOutside')" class="overlay">
     <slot />
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  z-index: 99;

  background-color: rgba(0, 0, 0, 0.75);
}
</style>