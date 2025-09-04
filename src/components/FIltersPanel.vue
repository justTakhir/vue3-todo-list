<script setup lang="ts">
import { ref } from 'vue';
import Filter from './Filter.vue';

const filters = ref<any[]>();
</script>

<template>
  <div class="container">
    <Filter v-for="filter in filters" :key="filter.id" />
  </div>
</template>

<style scoped>
  .container {
    border: 2px solid whitesmoke;
    border-radius: 0.75rem;
  }
</style>