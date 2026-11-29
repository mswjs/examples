import { createApp } from 'vue'
import App from './App.vue'

import './assets/main.css'

async function enableMocking() {
  if (import.meta.env.DEV) {
    const { network } = await import('virtual:msw')
    const { handlers } = await import('./mocks/handlers')

    network.configure({ handlers })
    await network.enable()
  }
}

await enableMocking()

createApp(App).mount('#app')
