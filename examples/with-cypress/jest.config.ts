import type { Config } from 'jest'

export default {
  rootDir: '.',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  transform: {
    '^.+\\.tsx?$': '@swc/jest',
  },
} satisfies Config
