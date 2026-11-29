import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import solid from 'vite-plugin-solid'
import { msw } from 'msw/vite'

export default defineConfig({
  test: {
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    projects: [
      {
        extends: true,
        plugins: [msw()],
        test: {
          name: 'unit',
          environment: 'node',
          include: ['./src/**/*.test.ts'],
        },
      },
      {
        extends: true,
        plugins: [solid(), msw()],
        test: {
          name: 'component',
          include: ['./src/**/*.test.tsx'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
