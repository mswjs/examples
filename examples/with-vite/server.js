import fs from 'node:fs/promises'
import http from 'node:http'
import { createServer } from 'vite'

const port = Number(process.env.PORT) || 5173

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})

const server = http.createServer((request, response) => {
  vite.middlewares(request, response, async () => {
    const url = request.url ?? '/'

    try {
      const template = await vite.transformIndexHtml(
        url,
        await fs.readFile('./index.html', 'utf8'),
      )
      const { render } = await vite.ssrLoadModule('/src/entry-server.tsx')
      const rendered = await render()

      const html = template
        .replace('<!--app-head-->', rendered.head)
        .replace('<!--app-html-->', rendered.html)

      response.writeHead(200, { 'Content-Type': 'text/html' }).end(html)
    } catch (error) {
      vite.ssrFixStacktrace(error)
      console.error(error)
      response.writeHead(500).end(error.stack)
    }
  })
})

server.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`)
})
