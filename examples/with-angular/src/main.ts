import { isDevMode } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { App } from './app/app'
import { appConfig } from './app/app.config'

async function enableMocking() {
  if (!isDevMode()) {
    return
  }

  const { worker } = await import('./mocks/browser')
  await worker.start()
}

await enableMocking()
await bootstrapApplication(App, appConfig)
