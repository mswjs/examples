import { expect } from 'chai'
import { network } from 'virtual:msw'
import { handlers } from '../mocks/handlers.js'

before(async () => {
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

after(async () => {
  await network.disable()
})

it('receives a mocked response to a REST API request', async () => {
  const response = await fetch('http://localhost/api/user')
  const user = await response.json()

  expect(response.ok).to.equal(true)
  expect(user).to.deep.equal({
    firstName: 'John',
    lastName: 'Maverick',
  })
})

it('receives a mocked response to a GraphQL API request', async () => {
  const response = await fetch('http://localhost/api/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: `
        query ListMovies {
          movies {
            title
          }
        }
      `,
    }),
  })
  const result = await response.json()

  expect(response.ok).to.equal(true)
  expect(result).to.deep.equal({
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
})
