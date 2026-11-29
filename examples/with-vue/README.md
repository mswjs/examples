# Vue + MSW

[Mock Service Worker](https://github.com/mswjs/msw) usage example with [Vue](https://github.com/vuejs/).

[![Edit in CodeSandbox](https://assets.codesandbox.io/github/button-edit-lime.svg)](https://codesandbox.io/p/sandbox/github/mswjs/examples/tree/main/examples/with-vue)

## General

- Describe the network behavior in [`src/mocks/handlers.ts`](./src/mocks/handlers.ts).
- Add the `msw()` plugin from `msw/vite` to [`vite.config.ts`](./vite.config.ts). The plugin serves the worker script and provides the `virtual:msw` module, so there is no need to generate the worker script manually.

## Client-side

In [`src/main.ts`](./src/main.ts), import `network` from `virtual:msw`, configure it with the request handlers, and enable it before mounting the application. Guard the setup with `import.meta.env.DEV` to keep it out of the production build.

## Tests

- **Integration tests** ([`src/App.spec.ts`](./src/App.spec.ts)) run in Vitest. The network is enabled in [`vitest.setup.ts`](./vitest.setup.ts) using the same `virtual:msw` module.
- **End-to-end tests** ([`e2e/app.test.ts`](./e2e/app.test.ts)) run in Playwright against the development server, where the application enables the mocking by itself.
