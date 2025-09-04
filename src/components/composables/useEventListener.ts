import { onMounted, onUnmounted } from "vue";

export function useEventListener(target: HTMLElement, event: Event, callback: Function) {
  onMounted(() => target.addEventListener(event, callback));
  onUnmounted(() => target.removeEventListener(event, callback));
}