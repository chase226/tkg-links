import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build works at
// https://chase226.github.io/tkg-links/aires/
export default defineConfig({
  plugins: [react()],
  base: './',
})
