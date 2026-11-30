import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' agar hasil build bisa ditaruh di subfolder, misalnya pawpaw.click/react/
export default defineConfig({
  plugins: [react()],
  base: './',
})
