<script setup lang="ts" generic="T">
import { ref } from 'vue';
import type { OptionType } from './Select.vue';
import Select from './Select.vue';

const filter = ref<FilterType<T>>({} as FilterType<T>);

type FilterType<T> = {
  title: string;
  multiple: boolean;
  options: OptionType<T>;
}

</script>

<template>
  <div>
    <div>{{ filter?.title }}</div>
    <Select :multiple="filter.multiple" :options="filter.options || {} as OptionType<T>"  />
  </div>
</template>

<styles scoped>

</styles>