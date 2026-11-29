import { http, HttpResponse } from 'msw'
import { graphql } from 'msw/graphql'
import { type Movie, type User } from '../app/models'

const api = graphql.link('http://localhost/api/graphql')

export const handlers = [
  http.get('http://localhost/api/user', () => {
    return HttpResponse.json<User>({
      firstName: 'John',
      lastName: 'Maverick',
    })
  }),
  api.query<{ movies: Array<Movie> }>('ListMovies', () => {
    return HttpResponse.json({
      data: {
        movies: [
          {
            title: 'The Lord of The Rings',
          },
          {
            title: 'The Matrix',
          },
          {
            title: 'Star Wars: The Empire Strikes Back',
          },
        ],
      },
    })
  }),
]
