import { handlers } from './mocks/handlers'
import { resolveMswResponse } from './mswHelpers'
import type { CypressRequest } from './types'

it('resolves a matching GraphQL request using MSW handlers', async () => {
  const request: CypressRequest = {
    method: 'POST',
    url: 'https://api.example.com/graphql',
    headers: {
      'content-type': 'application/json',
    },
    body: {
      operationName: 'GetUser',
      query: `
        query GetUser {
          user {
            id
            firstName
            lastName
          }
        }
      `,
    },
  }

  await expect(resolveMswResponse(request, handlers)).resolves.toEqual(
    expect.objectContaining({
      statusCode: 200,
      headers: expect.objectContaining({
        'content-type': 'application/json',
      }),
      body: {
        data: {
          user: {
            id: 'abc-123',
            firstName: 'John',
            lastName: 'Maverick',
          },
        },
      },
    }),
  )
})

it('returns null when no handler matches the intercepted request', async () => {
  const request: CypressRequest = {
    method: 'GET',
    url: 'https://api.example.com/unknown',
    headers: {},
    body: undefined,
  }

  await expect(resolveMswResponse(request, handlers)).resolves.toBeNull()
})
