import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace 'cinematch' below with your actual GitHub repository name
export default defineConfig({
  plugins: [react()],
  base: '/cinematch/',
})
