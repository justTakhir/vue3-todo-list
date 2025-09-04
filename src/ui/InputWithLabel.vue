<script setup lang="ts">
  const inputDataModel = defineModel({default: ""});
  const {
    labelText,
    isRowPositioning = false
  }= defineProps<{  
    labelText: string;
    /** Defines how label and input will be positioning relative itself*/
    isRowPositioning?: boolean
    // inputData: any;
  }>()

  function getClasses() {

    return isRowPositioning ? "row-container" : "column-container"
  }

</script>

<template>
  <label :class="getClasses()">
    <span> {{labelText}} </span>
    <input v-model="inputDataModel"   />
  </label>
</template>

<style scoped>
  .column-container {
    display: flex;
    flex-direction: column;
  }

  .row-container {

  }

  span {
    margin-top: 1rem;
    font-size: 1.25rem;
    line-height: 1.5rem;
  }

  input {
    margin-top: 1rem;
    line-height: 1.5rem;
  }

</style>