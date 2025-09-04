<script setup lang="ts">
  const { buttonText } = defineProps<{
    buttonText: string
  }>();
  const emit = defineEmits(['event']);

</script>

<template>
  <button @click="emit('event')">
    {{ buttonText }}
  </button>
</template>

<style scoped>
  button {
    cursor: pointer;
    color: rgba(255, 255, 255, 0.7);
    padding: 5px;
    background-color: transparent;
    min-width: 9em;
    min-height: 3em;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 0.5em;
  }
</style>