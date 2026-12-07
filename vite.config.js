import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // host: true expone el servidor en la red local para probar desde el teléfono
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
})
