import { createResource } from 'solid-js'
import { fetchUser } from './fetch-user.js'

/**
 * Fetches the user during the server-side rendering.
 * The client reuses the server data when hydrating.
 */
export function Greeting() {
  const [user] = createResource(fetchUser)

  return <p>Hello, {user()?.firstName}!</p>
}
