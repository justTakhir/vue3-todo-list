import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { vFocus } from './directives/vFocus'
import { vClickOutside } from './directives/vClickOutside'

const app = createApp(App)


app.directive('focus', vFocus);
app.directive('click-outside', vClickOutside);


app.use(createPinia())
app.use(router)

app.mount('#app')
