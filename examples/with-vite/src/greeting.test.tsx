import { Suspense } from 'solid-js'
import { render } from 'vitest-browser-solid'
import { Greeting } from './greeting.jsx'

it('greets the user by their first name', async () => {
  const screen = render(() => (
    <Suspense>
      <Greeting />
    </Suspense>
  ))

  await expect.element(screen.getByText('Hello, John!')).toBeVisible()
})
