import { network } from 'virtual:msw'
import { handlers } from './src/mocks/handlers.js'

beforeAll(async () => {
  network.configure({
    handlers,
    context: {
      quiet: true,
    },
  })

  await network.enable()
})

afterEach(() => {
  network.resetHandlers()
})

afterAll(async () => {
  await network.disable()
})
