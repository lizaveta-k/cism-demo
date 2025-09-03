import { createApp } from 'vue'
import router from './router'
import { createPinia } from 'pinia'
import App from './App.vue'
import './index.css'
import 'vue3-toastify/dist/index.css'

const app = createApp(App)

app.use(router).use(createPinia()).mount('#app')
