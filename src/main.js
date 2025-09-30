import { createApp } from 'vue'
import App from './App.vue'
import Particles from "particles.vue3"
import './style.css'

const app = createApp(App)
app.use(Particles)
app.mount('#app')
