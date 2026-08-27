import { mkdir, writeFile } from 'node:fs/promises'

await mkdir(new URL('../dist/server/', import.meta.url), { recursive: true })
await writeFile(
  new URL('../dist/server/index.js', import.meta.url),
  `export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request)
    if (response.status !== 404 || request.method !== 'GET') return response

    const fallbackUrl = new URL(request.url)
    fallbackUrl.pathname = '/index.html'
    return env.ASSETS.fetch(new Request(fallbackUrl, request))
  }
}\n`,
)
