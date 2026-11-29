import { http, HttpResponse } from 'msw'
import { graphql } from 'msw/graphql'

const api = graphql.link('http://localhost/api/graphql')

export const handlers = [
  http.get('http://localhost/api/user', () => {
    return HttpResponse.json({
      firstName: 'John',
      lastName: 'Maverick',
    })
  }),
  http.get('/product', () => {
    return HttpResponse.json({
      name: 'Awesome Product',
    })
  }),
  api.query('ListMovies', () => {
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
