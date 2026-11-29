import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  webServer: {
    command: 'node ./server.js',
    url: 'http://localhost:50789',
    env: {
      PORT: '50789',
    },
  },
  use: {
    baseURL: 'http://localhost:50789',
  },
})
