import type { Config } from 'jest'

export default {
  rootDir: import.meta.dirname,

  // Treat TypeScript files as ES modules.
  extensionsToTreatAsEsm: ['.ts'],

  // Resolve the ".js" import specifiers to the TypeScript source files.
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },

  // Use a custom environment to fix missing globals in jsdom.
  testEnvironment: 'jest-fixed-jsdom',

  // Provide a setup file to enable MSW.
  setupFilesAfterEnv: ['./jest.setup.ts'],

  // (Optional) Add suppor for TypeScript in Jest.
  transform: {
    '^.+\\.tsx?$': '@swc/jest',
  },
} satisfies Config
