<script setup lang="ts" generic="T">
import { ref } from 'vue';
import Option from './Option.vue';


export type OptionType<T> = {
  id: string | `${string}-${string}-${string}-${string}-${string}`;
  label: string;
  value: T;
  selected: boolean;
  action?: () => void;
}

const { options, multiple } = defineProps<{
  options: OptionType<T>[],
  multiple?: boolean,
  placeholder: string;
}>();

const opened = ref(false);

function handleOptionClick(option: OptionType<T>) {
  if (multiple) {
    option.selected = !option.selected;
  } else {
    options.forEach(el => el.selected = el.id === option.id);
  }

  if (option.action) {
    option.action();
  }
}

function handleClickOutside() {
  opened.value = false;
}

function openSelect() {
  opened.value = true;
  // alert(opened.value)
}

</script>

<template>
  <div>
    <div v-if="opened" v-click-outside="handleClickOutside">
      <Option v-for="option in options"
        :key="option.id"
        :option="option"
        @click="handleOptionClick(option)"        
      />
    </div>
      <div v-else @click.stop="openSelect" >
        {{ placeholder }}
      </div>
  </div>
</template>

<style>

</style>