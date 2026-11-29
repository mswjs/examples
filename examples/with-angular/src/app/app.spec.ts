import { provideHttpClient } from '@angular/common/http'
import { render, screen } from '@testing-library/angular'
import { userEvent } from '@testing-library/user-event'
import { App } from './app'

it('receives a mocked response to a REST API request', async () => {
  await render(App, {
    providers: [provideHttpClient()],
  })

  await expect(screen.findByText('Hello, John!')).resolves.toBeVisible()
})

it('receives a mocked response to a GraphQL API request', async () => {
  await render(App, {
    providers: [provideHttpClient()],
  })

  await userEvent.click(screen.getByRole('button', { name: 'Fetch movies' }))

  await expect
    .poll(() => {
      return screen.queryAllByRole('listitem').map((item) => item.textContent)
    })
    .toEqual([
      'The Lord of The Rings',
      'The Matrix',
      'Star Wars: The Empire Strikes Back',
    ])
})
