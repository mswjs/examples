/**
 * Enables API mocking in development.
 * The `virtual:msw` module resolves to the right network
 * for the current environment (browser or Node.js).
 */
export async function enableMocking() {
  if (!import.meta.env.DEV) {
    return
  }

  const { network } = await import('virtual:msw')
  const { handlers } = await import('./mocks/handlers.js')

  network.configure({ handlers })
  await network.enable()
}
