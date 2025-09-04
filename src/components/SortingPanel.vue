<script setup lang="ts">
import { inject, reactive, ref, type Ref } from 'vue';
import Select, { type OptionType } from './Select.vue';
import { TodoListKey } from '@/types/InjectionKeys';


const todos = inject(TodoListKey, []);

const options: OptionType<string>[] = reactive([
  {
    id: crypto.randomUUID(),
    value: 'ascByTitle',
    label: 'По названию (возр.)',
    selected: false,
    action: () => {
      todos.sort((a, b) => a.title.localeCompare(
        b.title,
        undefined,
        {sensitivity: 'base',
        numeric: true
      }));
    },
  },
  {
    id: crypto.randomUUID(),
    value: 'descByTitle',
    label: 'По названию (убыв.)',
    selected: false,
    action: () => {
      todos.sort((a, b) => b.title.localeCompare(
        a.title,
        undefined,
        {sensitivity: 'base',
        numeric: true
      }));
    },
  },
  // {
  //   id: crypto.randomUUID(),
  //   value: ,
  //   label: ''
  // },
  // {
  //   id: crypto.randomUUID(),
  //   value: ,
  //   label: 'По дате '
  // }
]);


</script>

<template>
<div class="wrapper">
  <!-- <span>Сортировка по </span> -->
  <Select
    :options="options"
    placeholder="Сортировка по:"
    class="select"
  />
</div>
</template>

<style scoped>
  .select {
    margin-right: 1rem;
  }
</style>