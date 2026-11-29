# Angular + MSW

[Mock Service Worker](https://github.com/mswjs/msw) usage example with [Angular](https://github.com/angular/angular).

[![Edit in CodeSandbox](https://assets.codesandbox.io/github/button-edit-lime.svg)](https://codesandbox.io/p/sandbox/github/mswjs/examples/tree/main/examples/with-angular)

## Common

- Describe the network behavior in [`src/mocks/handlers.ts`](./src/mocks/handlers.ts).

## Client-side

1. Generate the worker script into the `public` directory: `npx msw init ./public`.
1. Create [`src/mocks/browser.ts`](./src/mocks/browser.ts) and configure the `worker` instance.
1. In [`src/main.ts`](./src/main.ts), start the worker in development before bootstrapping the application.

## Tests with Vitest

Angular runs unit tests with Vitest through the `@angular/build:unit-test` builder.

1. Create [`src/mocks/node.ts`](./src/mocks/node.ts) and configure the `server` instance.
1. Create [`src/test-setup.ts`](./src/test-setup.ts) to control the server during the test run.
1. List the setup file in the `setupFiles` option of the `test` target in [`angular.json`](./angular.json).

## End-to-end tests with Cypress

The end-to-end tests in [`e2e`](./e2e) run against the development server, where the worker is enabled.
