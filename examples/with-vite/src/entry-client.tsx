import { hydrate } from 'solid-js/web'
import { App } from './app.jsx'
import { enableMocking } from './enable-mocking.js'

const root = document.getElementById('root')

if (!root) {
  throw new Error('Failed to hydrate the app: root element not found')
}

await enableMocking()

hydrate(() => <App />, root)
