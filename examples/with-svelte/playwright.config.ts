import { defineConfig } from '@playwright/test';

export default defineConfig({
  webServer: {
    command: 'vite dev --port 4272 --strictPort',
    port: 4272
  },
  testDir: './e2e'
});
