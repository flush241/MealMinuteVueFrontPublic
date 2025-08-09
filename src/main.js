import { createApp } from 'vue'
import App from './App.vue'
import router from './router/router'
import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
import FontAwesomeIcon  from './plugins/fontawesome.js';

const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

createApp(App)
.use(pinia)
.use(router)
.component('font-awesome-icon', FontAwesomeIcon)
.mount('#app')
