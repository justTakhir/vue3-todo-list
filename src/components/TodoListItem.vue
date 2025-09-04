<script setup lang="ts">
import type { TodoListItemType } from '@/types/TodoListItemType';
import Input from '@/ui/Input.vue';
import { nextTick, reactive, ref, Transition } from 'vue';
import TagsPanel from './TagsPanel.vue';
import Button from '@/ui/Button.vue';
const { item } = defineProps<{item: TodoListItemType}>()//, 'content']);
const isEditing = ref<{
  [key: string]: boolean;
  title: boolean;
  content: boolean;
}>({title: false, content: false});

function cancelEditing(fieldToCancel: string) {
  return () => {
    isEditing.value[fieldToCancel] = false;
  }
  // await nextTick();
  // isEditing.value = false;
}
  // if enter was pressed or if mouse click outside


function addTag(){
  if (item.tags) {
    item.tags.push()
  } else {
    item.tags = []
  }
}

</script>

<template>
  <!-- Transition below don't work because not satisfy the conditions -->
  <!-- <Transition> -->
    <div class="container">
      <!-- <div > -->
        <Input type="checkbox"/>

        <div class="content-container">
          <span v-if="!isEditing.title" @dblclick="isEditing.title = true">
            {{ item.title }}
          </span>
          <Input
            v-else
            v-model="item.title"
            v-focus
            v-click-outside="cancelEditing('title')"
          />
          <div v-if="!isEditing.content" @dblclick="isEditing.content = true" class="content-wrapper">
            {{ item.content }}
          </div>
          <Input v-else v-model="item.content" v-focus v-click-outside="cancelEditing('content')" />
        </div>
        <!-- <IconDelete /> -->

      <!-- </div> -->
    </div>
    <TagsPanel v-if="item.tags" :tags="item.tags"/>
    
    <!-- <Button v-else button-text="Добавить тег" @event="addTag" /> -->

  <!-- </Transition> -->
</template>

<style scoped>
  .container {
    padding: 10px;
    display: flex;
    align-items: start;
    /* justify-content: space-between; */
    /* background-color: red; */
    min-width: 200px;
    min-height: 40px;
    background-color: rgba(255, 255, 255, 0.1);
    width: 100%;
    /* height: 100%; */
    margin-top: 1rem;
    border: 2px solid whitesmoke;
    border-radius: 2px;
  }

  .content-container {
    margin-left: 1rem;
    display: flex;
    flex-direction: column;
    /* justify-content: column; */
    align-items: flex-start;
  }

  input[type="checkbox"] {
    margin-top: 0.25rem;
  }

  .title {

  }

  .content-wrapper {
    margin-top: 10px;
  }

  
  .v-enter-active,
  .v-leave-active {
    transition: opacity 1.5s ease;
  }
  
  .v-enter-from,
  .v-leave-to {
    opacity: 0;
  }

</style>