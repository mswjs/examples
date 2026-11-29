import { generateHydrationScript, renderToStringAsync } from 'solid-js/web'
import { App } from './app.jsx'
import { enableMocking } from './enable-mocking.js'

await enableMocking()

export async function render() {
  return {
    head: generateHydrationScript(),
    html: await renderToStringAsync(() => <App />),
  }
}
