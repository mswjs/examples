import { render } from 'vitest-browser-solid'
import { Movies } from './movies.jsx'

it('displays the list of movies', async () => {
  const screen = render(() => <Movies />)

  await expect
    .poll(() => {
      return screen
        .getByRole('listitem')
        .elements()
        .map((element) => element.textContent)
    })
    .toEqual([
      'The Lord of The Rings',
      'The Matrix',
      'Star Wars: The Empire Strikes Back',
    ])
})
