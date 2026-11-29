# Svelte + MSW

[Mock Service Worker](https://github.com/mswjs/msw) usage example with [Svelte](https://github.com/sveltejs/svelte).

[![Edit in CodeSandbox](https://assets.codesandbox.io/github/button-edit-lime.svg)](https://codesandbox.io/p/sandbox/github/mswjs/examples/tree/main/examples/with-svelte)

## General

> Both client-side and server-side integrations of MSW are implemented using [Hooks](https://svelte.dev/docs/kit/hooks) and the `msw/vite` plugin.

1. Add the `msw()` plugin from `msw/vite` to [`vite.config.ts`](./vite.config.ts). The plugin serves the worker script and provides the `virtual:msw` module, so there is no need to generate the worker script manually.
1. Reference the `msw/vite/client` types in [`src/app.d.ts`](./src/app.d.ts).
1. Describe the request handlers in [`src/mocks/handlers.ts`](./src/mocks/handlers.ts).

## Client-side

In [`src/hooks.client.ts`](./src/hooks.client.ts), import `network` from `virtual:msw`, configure it with the request handlers, and enable it in development.

## Server-side

The server-side integration allows you to intercept outgoing requests from the `load` functions of your Svelte pages.

In [`src/hooks.server.ts`](./src/hooks.server.ts), import `network` from `virtual:msw`, configure it with the request handlers, and enable it in development.
