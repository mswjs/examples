import { defineConfig } from 'vite'
import solid from 'vite-plugin-solid'
import { msw } from 'msw/vite'

export default defineConfig({
  plugins: [solid({ ssr: true }), msw()],
})
