<script setup lang="ts">
  import InputWithLabel from '@/ui/InputWithLabel.vue';
  import Button from '../ui/Button.vue';
  import { ref, type Ref } from 'vue';
  import type { TodoListItemType } from '@/types/TodoListItemType';
  import Modal from '@/ui/Modal.vue';

  // let { todos } = defineProps<{
  //   todos: TodoListItemType[]
  // }>()

  const todosModel = defineModel<TodoListItemType[]>();

  const title = ref("");
  const description = ref("");
  // const modalRef = ref();

  const error = ref("");
  const isInvalidForm = ref(error.value !== "");

  function clearForm() {
    title.value = "";
    description.value = "";

    error.value = "";
    isInvalidForm.value = false;
  }

  function cancelAdding(closeModal: () => void) {
    clearForm();
    closeModal();
  }

  // todo: add validation. at least title must be filled
  function addTodoToList(closeModal: () => void) {
    console.log(title, description)

    if (title.value === "") {
      error.value = "Title cannot be empty!";
      isInvalidForm.value = true;
      return;
    }

    todosModel.value && todosModel.value.unshift(
      { 
        id: crypto.randomUUID(),
        title: title.value,
        content: description.value
      } as TodoListItemType
    );
    clearForm();
    closeModal();
    // modalRef.value.closeModal();
  }

</script>

<template>
  <Modal #modal-content="{ closeModal }" openButtonText="Add todo"  >
    <div class="modal">
      <h2>Creating of todo:</h2>
    
      <form>
        <InputWithLabel
          label-text="Title"
          v-model="title"
        />
        <InputWithLabel
          label-text="Description"
          v-model="description"
        />

        <div v-if="isInvalidForm" class="error-container">
          {{ error }}
        </div>
    
        <div class="actions-panel">
          <Button
            type="button"
            button-text="Cancel"
            @submit.prevent=""
            @event="cancelAdding(closeModal)"
          />
          <Button
            type="button"
            button-text="Create"
            @submit.prevent=""
            @event="addTodoToList(closeModal)"
          />
        </div>
      </form>
    </div>
  </Modal>
</template>

<style scoped>
  .modal {
    height: 500px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    padding: 2rem;
  }

  form {
    height: 100%;
    /* flex: 1; */
    display: flex;
    flex-direction: column;

  }

  .error-container {
    margin-top: 1rem;
    color: indianred;
    font-size: 0.75rem;
  }

  .actions-panel {
    margin-top: auto;
    margin-bottom: 2rem;
    display: flex;
    justify-content: end;

  }



</style>