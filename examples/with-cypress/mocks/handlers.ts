import { graphql, HttpResponse } from 'msw'

type GetUserQuery = {
  user: {
    id: string
    firstName: string
    lastName: string
  }
}

export const handlers = [
  graphql.query<GetUserQuery>('GetUser', () => {
    return HttpResponse.json({
      data: {
        user: {
          id: 'abc-123',
          firstName: 'John',
          lastName: 'Maverick',
        },
      },
    })
  }),
]
