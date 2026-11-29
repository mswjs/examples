import { test, expect } from '@playwright/test'

test('renders the user greeting on the server', async ({ browser }) => {
  await using context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()

  await page.goto('/')

  await expect(page.getByText('Hello, John!')).toBeVisible()
})

test('displays the user greeting', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByText('Hello, John!')).toBeVisible()
})

test('displays the list of movies', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('listitem')).toHaveText([
    'The Lord of The Rings',
    'The Matrix',
    'Star Wars: The Empire Strikes Back',
  ])
})
