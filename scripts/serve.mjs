import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'

const root = resolve('build')
const port = Number(process.env.PORT) || 3000

const MIME = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

if (!existsSync(root)) {
  console.error('No production build found. Run "npm run build" first.')
  process.exit(1)
}

const server = createServer((request, response) => {
  const pathname = decodeURIComponent((request.url || '/').split('?')[0])
  let file = resolve(root, `.${pathname}`)

  if (file !== root && !file.startsWith(`${root}${sep}`)) {
    response.writeHead(403).end('Forbidden')
    return
  }

  if (!existsSync(file) || statSync(file).isDirectory()) {
    file = resolve(root, 'index.html')
  }

  response.writeHead(200, {
    'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  })
  createReadStream(file).pipe(response)
})

server.listen(port, () => {
  console.log(`\n  React production build ready at http://localhost:${port}\n`)
})
