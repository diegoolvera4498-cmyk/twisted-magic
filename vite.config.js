import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // Cuando publiques en GitHub Pages cambiar TU_USUARIO/repo:
  base: '/twisted-magic/',
  plugins: [vue()],
})