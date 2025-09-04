<script setup lang="ts">
  const model = defineModel();
  const emit = defineEmits(['input']);

  function inputChange(event: Event) {
    // alert(model.value);
    const target = event.target as HTMLInputElement;
    model.value = target.value;
  }

</script>

<template>
  <input @input="inputChange" placeholder="Search by todo's title" />
</template>

<style scoped>
  input {
    color: rgba(255, 255, 255, 0.7);
    padding: 10px;
    min-width: 20em;
    width: 100%;
    height: 3em;
    margin-bottom: 20px;
    background-color: rgba(255, 255, 255, 0.1);
    border: 2px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.5em;
  }
</style>