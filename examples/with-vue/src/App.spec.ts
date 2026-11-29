import { it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import App from './App.vue'

it('renders the user greeting', async () => {
  const wrapper = mount(App)

  await expect.poll(() => wrapper.text()).toContain('Hello, John!')
})

it('renders the list of movies', async () => {
  const wrapper = mount(App)

  await wrapper.get('button').trigger('click')

  await expect
    .poll(() => wrapper.findAll('li').map((item) => item.text()))
    .toEqual([
      'The Lord of The Rings',
      'The Matrix',
      'Star Wars: The Empire Strikes Back',
    ])
})
