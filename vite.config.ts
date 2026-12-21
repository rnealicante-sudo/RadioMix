import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/', // Dominio propio: radiomix.panchomira.es
  build: {
    outDir: 'dist',
  }
})
