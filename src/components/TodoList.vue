<script setup lang="ts">
  import type { TodoListType } from '@/types/TodoListType';
  import TodoListItem from './TodoListItem.vue';
  
  const { items } = defineProps<TodoListType>();
</script>

<template>
  <div class="list-container">
      <TodoListItem
        v-for="item in items"
        :item="item"
        :key="item.id"
      />
  </div>
</template>

<style scoped>
  .list-container {
    padding: 10px;
    margin: 10px 0px;
    min-height: 500px;
    height: 85dvh;
    overflow-y: auto;
    background-color: rgba(255, 255, 255, 0.1);
    /* min-width: 400px; */
    /* min-height: 400px; */
    /* background-color: aliceblue; */
  }

</style>