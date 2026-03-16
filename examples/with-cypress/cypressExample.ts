import { handlers } from './mocks/handlers'
import { resolveMswResponse } from './mswHelpers'

beforeEach(() => {
  cy.intercept('POST', '/graphql', async (req) => {
    const mswResponse = await resolveMswResponse(req, handlers)

    if (mswResponse) {
      req.reply(mswResponse)
      return
    }

    req.continue()
  })
})
