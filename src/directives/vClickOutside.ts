import { type Directive } from "vue";

export const vClickOutside: Directive = {
  beforeMount: (el, binding) => {
    el.clickOutsideEvent = function(event: Event) {
      if (!(event.target === el || el.contains(event.target))) {
        binding.value(event);
      }
    };
    document.addEventListener('click', el.clickOutsideEvent);
  },
  unmounted(el) {
     document.removeEventListener('click', el.clickOutsideEvent)
  }
}