import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/programmer-orange-card/',
  plugins: [react()],
})
