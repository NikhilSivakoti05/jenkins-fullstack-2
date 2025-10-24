import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/taskreact/',   // ✅ base path for your app
  plugins: [react()],
})
