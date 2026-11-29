import { msw } from 'msw/vite'

export default function (config) {
  config.set({
    plugins: [
      'karma-vite',
      'karma-mocha',
      'karma-mocha-reporter',
      'karma-chrome-launcher',
    ],
    frameworks: ['vite', 'mocha'],
    files: [
      {
        pattern: 'test/**/*.test.js',
        type: 'module',
        watched: false,
        served: false,
      },
    ],
    vite: {
      config: {
        plugins: [msw()],
      },
    },
    reporters: ['mocha'],
    browsers: ['chrome_ci'],
    customLaunchers: {
      chrome_ci: {
        base: 'ChromeHeadless',
        flags: ['--headless', '--no-sandbox'],
      },
    },
    singleRun: true,
  })
}
