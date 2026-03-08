import type { Config } from 'jest'

export default {
  rootDir: __dirname,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  transform: {
    '^.+\\.(js|ts)x?$': '@swc/jest',
  },
  // Transform ESM-only until-async package.
  transformIgnorePatterns: [
    '../../node_modules/.pnpm/(?!(until-async)@)',
  ],
} satisfies Config
