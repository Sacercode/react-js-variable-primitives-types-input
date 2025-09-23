import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    include: ['src/components/JSVariablePrimitivesTypedInput/**/*.{test,spec}.{js,ts,jsx,tsx}'],
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
    globals: true,
    coverage: {
      provider: 'v8',
      include: ['src/components/JSVariablePrimitivesTypedInput/**/*.jsx'],
      exclude: ['src/components/JSVariablePrimitivesTypedInput/**/*.test.jsx'],
      reporter: ['text', 'json', 'html', 'json-summary'],
      reportsDirectory: './coverage'
    },
  },
  esbuild: {
    jsx: 'automatic'
  }
})
