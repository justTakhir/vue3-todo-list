<script setup lang="ts" generic="T">
import type { OptionType } from './Select.vue';

const model = defineModel();
const { option } = defineProps<{
  option: OptionType<T>
}>();

const emit = defineEmits(['click']);

// function handleOptionClick() {
//   option.selected = !option.selected;
// }

</script>

<template>
  <div
    :class="['option', option.selected && 'selected']"
    @click="emit('click')"
  >
    {{ option.label }}
  </div>
</template>

<style scoped>
  .option {
    cursor: pointer;
    margin-top: 0.75rem;
  }

  .selected {
    background-color: rgba(255, 255, 255, 0.3);
  }
</style>