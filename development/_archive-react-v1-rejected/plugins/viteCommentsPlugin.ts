import { randomUUID } from 'node:crypto'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { loadComments, saveComments } from './commentsFile'
import { applyCreate, applyPatch, applyDelete, type Patch } from './commentsStore'

const sid = (p: string) => p + randomUUID().slice(0, 8)
const now = () => new Date().toISOString()

function readBody(req: IncomingMessage): Promise<any> {
  return new Promise((res, rej) => {
    let d = ''
    req.on('data', (c) => (d += c))
    req.on('end', () => { try { res(d ? JSON.parse(d) : {}) } catch (e) { rej(e) } })
    req.on('error', rej)
  })
}
const json = (res: ServerResponse, code: number, body: unknown) => {
  res.statusCode = code
  res.setHeader('content-type', 'application/json')
  res.end(JSON.stringify(body))
}

export function viteCommentsPlugin(): Plugin {
  const file = resolve(process.cwd(), 'feedback/comments.json')
  return {
    name: 'review-comments-api',
    apply: 'serve', // dev server only — never in build
    configureServer(server) {
      server.middlewares.use('/api/comments', async (req, res) => {
        try {
          const url = req.url || '/'
          const idMatch = url.match(/^\/([\w-]+)/)
          const id = idMatch ? idMatch[1] : ''
          const list = await loadComments(file)

          if (req.method === 'GET') return json(res, 200, list)

          if (req.method === 'POST') {
            const body = await readBody(req)
            const { list: next, created } = applyCreate(list, body, sid('c_'), now())
            await saveComments(file, next)
            return json(res, 201, created)
          }
          if (req.method === 'PATCH' && id) {
            const patch = (await readBody(req)) as Patch
            const { list: next, updated } = applyPatch(list, id, patch, now(), sid('r_'))
            if (!updated) return json(res, 404, { error: 'not found' })
            await saveComments(file, next)
            return json(res, 200, updated)
          }
          if (req.method === 'DELETE' && id) {
            await saveComments(file, applyDelete(list, id))
            return json(res, 204, null)
          }
          return json(res, 405, { error: 'method not allowed' })
        } catch (err: any) {
          return json(res, 500, { error: String(err?.message || err) })
        }
      })
    },
  }
}
