import type { Comment, CreateInput, Patch } from './types'

const BASE = '/api/comments'

export async function listComments(): Promise<Comment[]> {
  const r = await fetch(BASE)
  return r.json()
}
export async function createComment(input: CreateInput): Promise<Comment> {
  const r = await fetch(BASE, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(input) })
  return r.json()
}
export async function patchComment(id: string, patch: Patch): Promise<Comment> {
  const r = await fetch(`${BASE}/${id}`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify(patch) })
  return r.json()
}
export async function deleteComment(id: string): Promise<void> {
  await fetch(`${BASE}/${id}`, { method: 'DELETE' })
}
