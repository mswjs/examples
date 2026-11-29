# Karma + MSW

[Mock Service Worker](https://github.com/mswjs/msw) usage example with [Karma](https://github.com/karma-runner/karma).

[![Edit in CodeSandbox](https://assets.codesandbox.io/github/button-edit-lime.svg)](https://codesandbox.io/p/sandbox/github/mswjs/examples/tree/main/examples/with-karma)

## Key points

### 1. Bundle the tests with Vite

Install [`karma-vite`](https://github.com/credred/karma-vite) and add it to `plugins` and `frameworks` in [`karma.conf.js`](./karma.conf.js). List the test files with `type: 'module'` so they are served through Vite.

### 2. Add the MSW plugin

In [`karma.conf.js`](./karma.conf.js), add the `msw()` plugin from `msw/vite` to `vite.config.plugins`. The plugin serves the worker script and provides the `virtual:msw` module, so there is no need to generate the worker script or proxy it manually.

### 3. Enable mocking in tests

In [`test/example.test.js`](./test/example.test.js), import `network` from `virtual:msw`, configure it with the request handlers, and enable it before the tests run.
