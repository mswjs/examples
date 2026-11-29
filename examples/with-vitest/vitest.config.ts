import { defineConfig } from 'vitest/config'
import { msw } from 'msw/vite'

export default defineConfig({
  plugins: [msw()],
  test: {
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
  },
})
