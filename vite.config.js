import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/react-js-variable-primitives-types-input/',
  publicDir: 'public',
  build: {
    outDir: 'build'
  }
})