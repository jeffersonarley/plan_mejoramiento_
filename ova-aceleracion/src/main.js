import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles/variables.css'

const app = createApp(App)
const pinia = createPinia()

// Importante: Pinia debe cargarse ANTES de router para que las guardias lo reconozcan
app.use(pinia)
app.use(router)

app.mount('#app')