it('receives a mocked response to a REST API request', async () => {
  const response = await fetch('http://localhost/api/user')

  expect(response.ok).toBe(true)
  await expect(response.json()).resolves.toEqual({
    firstName: 'John',
    lastName: 'Maverick',
  })
})

it('receives a mocked response to a REST API request to a relative URL', async () => {
  const response = await fetch('/product')

  expect(response.ok).toBe(true)
  await expect(response.json()).resolves.toEqual({
    name: 'Awesome Product',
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

  expect(response.ok).toBe(true)
  await expect(response.json()).resolves.toEqual({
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
