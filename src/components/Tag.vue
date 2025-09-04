<script setup lang="ts">
import type { TagType } from '@/stores/tags';

const { tag } = defineProps<{tag: TagType}>()

</script>

<template>
  <div class="tag" :style="{ color: tag.color, borderColor: tag.color }">
    {{ tag.title }}
  </div>
</template>

<style scoped>
  .tag {
    
    /* color: ; */

    border-radius: 2rem;
  }
</style>