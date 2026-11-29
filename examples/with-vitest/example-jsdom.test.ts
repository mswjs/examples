// @vitest-environment jsdom

it('fetches the user info', async () => {
  const response = await fetch('http://localhost/api/user')

  expect.soft(response.ok).toBe(true)
  await expect(response.json()).resolves.toEqual({
    firstName: 'John',
    lastName: 'Maverick',
  })
})

it('fetches the list of movies', async () => {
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

  expect.soft(response.ok).toBe(true)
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
