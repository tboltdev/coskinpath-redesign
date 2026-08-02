import { promises as fs } from 'node:fs'
import { dirname } from 'node:path'
import type { Comment } from './commentsStore'

export async function loadComments(file: string): Promise<Comment[]> {
  try {
    const raw = await fs.readFile(file, 'utf8')
    return JSON.parse(raw) as Comment[]
  } catch (err: any) {
    if (err && err.code === 'ENOENT') return []
    throw err
  }
}

export async function saveComments(file: string, comments: Comment[]): Promise<void> {
  await fs.mkdir(dirname(file), { recursive: true })
  const tmp = file + '.tmp'
  await fs.writeFile(tmp, JSON.stringify(comments, null, 2), 'utf8')
  await fs.rename(tmp, file) // atomic on same volume
}
