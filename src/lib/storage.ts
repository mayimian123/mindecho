import type { DreamEntry } from './types'

const KEY = 'mindecho_dreams'

function readAll(): DreamEntry[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

export function saveDream(entry: DreamEntry): void {
  const all = readAll()
  const idx = all.findIndex(e => e.id === entry.id)
  if (idx >= 0) {
    all[idx] = entry
  } else {
    all.push(entry)
  }
  localStorage.setItem(KEY, JSON.stringify(all))
}

export function getDream(id: string): DreamEntry | null {
  return readAll().find(e => e.id === id) ?? null
}

export function getAllDreams(): DreamEntry[] {
  return readAll().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}
