<script setup lang="ts">
  import { ref } from 'vue';
  import Button from '../ui/Button.vue';
import Overlay from './Overlay.vue';
// import Overlay from './Overlay.vue';

  // defineOptions({inheritAttrs: false});
  const { openButtonText, modalContainerAddClasses } = defineProps<{
    openButtonText: string;
    modalContainerAddClasses?: string | string[];
  }>()

  // const emit = defineEmits(['closeByButton']);

  const open = ref(false);

  function closeModal() {
    open.value = false;
  }

  defineExpose({ closeModal });
</script>

<template>
  <Button
    :button-text="openButtonText"
    @event="open = true"
  />
  <Overlay v-if="open" @click-outside="closeModal"  >
    <Teleport to="body">
        <div :class="['container', modalContainerAddClasses]">
          <slot name="modal-content" :closeModal="closeModal"/>
        </div>
    </Teleport>
  </Overlay>
</template>

<style scoped>
  .container {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 999;
    transform: translate(-50%, -50%);
    /* min-width: 600px; */
    /* min-height: 400px; */
    background-color: var(--vt-c-black);
    border: aliceblue solid 2px;
    border-radius: 16px;
    /* background-color: aliceblue; */
  }
</style>