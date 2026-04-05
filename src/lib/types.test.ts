import { describe, it, expect } from 'vitest'
import type { DreamEntry, PrimaryEmotion } from './types'

describe('types', () => {
  it('DreamEntry shape is assignable', () => {
    const entry: DreamEntry = {
      id: 'abc',
      createdAt: new Date().toISOString(),
      dreamText: 'I dreamed of falling',
      watchData: '',
      thoughts: '',
      continuation: 'The fall continued...',
      analysis: {
        subconscious: { items: [{ emotion: '焦虑', trigger: 'deadline' }] },
        secondBrain: 'Processing unfinished work',
        health: { deepSleep: '1h 42m', rem: '58m', heartRate: '52 bpm', score: 74 },
      },
      shareText: 'A dream about falling.',
      videoUrl: 'https://example.com/video.mp4',
      primaryEmotion: 'anxiety',
    }
    expect(entry.id).toBe('abc')
  })

  it('PrimaryEmotion only accepts valid values', () => {
    const e: PrimaryEmotion = 'joy'
    expect(e).toBe('joy')
  })
})
