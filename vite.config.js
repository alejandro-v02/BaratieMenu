import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // la carta web y la carta para imprimir (/carta.html)
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        carta: resolve(import.meta.dirname, 'carta.html'),
      },
    },
  },
})
