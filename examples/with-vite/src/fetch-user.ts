export interface User {
  firstName: string
  lastName: string
}

export async function fetchUser(): Promise<User> {
  const response = await fetch('http://localhost/api/user')
  return response.json()
}
