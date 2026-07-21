export interface Anchor { selector: string; xPct: number; yPct: number; viewport: number; wPct?: number; hPct?: number }
export interface Reply { id: string; authorId: string; authorName: string; body: string; createdAt: string }
export interface Comment {
  id: string; route: string; anchor: Anchor
  authorId: string; authorName: string; body: string
  status: 'open' | 'resolved'; createdAt: string; updatedAt: string; resolvedAt?: string; replies: Reply[]
}
export interface CreateInput { route: string; anchor: Anchor; authorId: string; authorName: string; body: string }
export type Patch =
  | { body: string }
  | { status: 'open' | 'resolved' }
  | { reply: { authorId: string; authorName: string; body: string } }

export function applyCreate(list: Comment[], input: CreateInput, id: string, now: string) {
  const created: Comment = {
    id, route: input.route, anchor: input.anchor,
    authorId: input.authorId, authorName: input.authorName, body: input.body,
    status: 'open', createdAt: now, updatedAt: now, replies: [],
  }
  return { list: [...list, created], created }
}

export function applyPatch(list: Comment[], id: string, patch: Patch, now: string, replyId: string) {
  let updated: Comment | null = null
  const next = list.map((c) => {
    if (c.id !== id) return c
    if ('body' in patch) updated = { ...c, body: patch.body, updatedAt: now }
    else if ('status' in patch) updated = { ...c, status: patch.status, updatedAt: now, resolvedAt: patch.status === 'resolved' ? now : undefined }
    else updated = { ...c, updatedAt: now, replies: [...c.replies, { id: replyId, ...patch.reply, createdAt: now }] }
    return updated
  })
  return { list: next, updated }
}

export function applyDelete(list: Comment[], id: string) {
  return list.filter((c) => c.id !== id)
}
