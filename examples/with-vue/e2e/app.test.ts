import { test, expect } from '@playwright/test'

test('renders the user greeting', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByText('Hello, John!')).toBeVisible()
})

test('renders the list of movies', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Fetch movies' }).click()

  await expect(page.getByRole('listitem')).toHaveText([
    'The Lord of The Rings',
    'The Matrix',
    'Star Wars: The Empire Strikes Back',
  ])
})
