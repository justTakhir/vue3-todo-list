<script setup lang="ts">
import type { TagType } from './Tag.vue';
import Tag from './Tag.vue';
const { tags } = defineProps<{tags: TagType[]}>();

</script>

<template>
<div class="panel">
  <Tag v-for="tag in tags" :tag="tag" />
</div>
</template>

<style scoped>
  .panel {
    display: flex;

  }
</style>