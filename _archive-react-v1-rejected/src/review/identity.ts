const ID_KEY = 'rc_author_id'
const NAME_KEY = 'rc_author_name'

export function getAuthorId(): string {
  let id = localStorage.getItem(ID_KEY)
  if (!id) { id = 'u_' + Math.random().toString(36).slice(2, 10); localStorage.setItem(ID_KEY, id) }
  return id
}
export function getAuthorName(): string { return localStorage.getItem(NAME_KEY) || '' }
export function setAuthorName(name: string): void { localStorage.setItem(NAME_KEY, name) }
