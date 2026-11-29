import { fetchUser } from './fetch-user.js'

it('fetches the user', async () => {
  await expect(fetchUser()).resolves.toEqual({
    firstName: 'John',
    lastName: 'Maverick',
  })
})
