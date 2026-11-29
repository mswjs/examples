# Vite + MSW

[Mock Service Worker](https://github.com/mswjs/msw) usage example with [Vite](https://vite.dev), featuring a [SolidJS](https://www.solidjs.com) app rendered on the server and hydrated on the client.

[![Edit in CodeSandbox](https://assets.codesandbox.io/github/button-edit-lime.svg)](https://codesandbox.io/p/sandbox/github/mswjs/examples/tree/main/examples/with-vite)

## Key points

### 1. Add the MSW plugin

In [`vite.config.ts`](./vite.config.ts), add the `msw()` plugin from `msw/vite`. The plugin serves the worker script and provides the `virtual:msw` module that resolves to the right network for the current environment (browser or Node.js).

### 2. Enable mocking

[`src/enable-mocking.ts`](./src/enable-mocking.ts) imports `network` from `virtual:msw`, configures it with the request handlers, and enables it in development. Both [`src/entry-client.tsx`](./src/entry-client.tsx) and [`src/entry-server.tsx`](./src/entry-server.tsx) call it before rendering the app, so the same handlers affect the requests made on the server and on the client.

### 3. Test

| Command               | Description                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------- |
| `pnpm test:unit`      | Unit tests in Node.js with [Vitest](https://vitest.dev).                                                |
| `pnpm test:component` | Component tests in the browser with [Vitest Browser Mode](https://vitest.dev/guide/browser/).           |
| `pnpm test:e2e`       | End-to-end tests against the server-rendered app with [Playwright](https://playwright.dev).             |

Unit and component tests are two projects in [`vitest.config.ts`](./vitest.config.ts) that share [`vitest.setup.ts`](./vitest.setup.ts), where the same `network` from `virtual:msw` is enabled.
