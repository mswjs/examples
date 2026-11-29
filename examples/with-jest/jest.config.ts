import type { Config } from 'jest'

export default {
  rootDir: import.meta.dirname,

  // Treat TypeScript files as ES modules.
  extensionsToTreatAsEsm: ['.ts'],

  // Resolve the ".js" import specifiers to the TypeScript source files.
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },

  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  transform: {
    '^.+\\.tsx?$': '@swc/jest',
  },
} satisfies Config
