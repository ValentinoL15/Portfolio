import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración de Vite (la herramienta que corre y compila la app).
export default defineConfig({
  plugins: [react()],
  // base './' hace que las rutas a los archivos sean relativas.
  // Así la misma build funciona en GitHub Pages (que sirve la página en
  // https://usuario.github.io/portfolio/) y también en Vercel o Netlify.
  base: './',
})
