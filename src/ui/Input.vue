<script setup lang="ts">
import { ref } from 'vue';

const model = defineModel();
// const { isFocused } = defineProps<{
//   isFocused: boolean
// }>();
</script>

<template>
  <input v-model="model"/>
</template>

<style scoped>

</style>