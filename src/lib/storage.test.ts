import { describe, it, expect, beforeEach } from 'vitest'
import { saveDream, getDream, getAllDreams } from './storage'
import type { DreamEntry } from './types'

const mockEntry: DreamEntry = {
  id: 'test-id-1',
  createdAt: '2026-04-05T03:00:00.000Z',
  dreamText: 'flying over a city',
  watchData: '',
  thoughts: 'felt free',
  continuation: 'I soared higher...',
  analysis: {
    subconscious: { items: [{ emotion: '开心', trigger: 'freedom' }] },
    secondBrain: 'Released work stress',
    health: { deepSleep: '2h', rem: '1h', heartRate: '55 bpm', score: 88 },
  },
  shareText: 'A dream of flight.',
  videoUrl: '',
  primaryEmotion: 'joy',
}

beforeEach(() => {
  localStorage.clear()
})

describe('storage', () => {
  it('saveDream stores entry and getDream retrieves it', () => {
    saveDream(mockEntry)
    const result = getDream('test-id-1')
    expect(result).toEqual(mockEntry)
  })

  it('getDream returns null for unknown id', () => {
    expect(getDream('nonexistent')).toBeNull()
  })

  it('getAllDreams returns all saved entries newest first', () => {
    const older = { ...mockEntry, id: 'old', createdAt: '2026-03-01T00:00:00.000Z' }
    const newer = { ...mockEntry, id: 'new', createdAt: '2026-04-05T00:00:00.000Z' }
    saveDream(older)
    saveDream(newer)
    const all = getAllDreams()
    expect(all[0].id).toBe('new')
    expect(all[1].id).toBe('old')
  })

  it('saveDream updates existing entry with same id', () => {
    saveDream(mockEntry)
    saveDream({ ...mockEntry, dreamText: 'updated text' })
    const all = getAllDreams()
    expect(all).toHaveLength(1)
    expect(all[0].dreamText).toBe('updated text')
  })
})
