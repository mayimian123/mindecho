import { describe, it, expect } from 'vitest'
import { emotionToColor, emotionLabel } from './emotions'

describe('emotions', () => {
  it('returns a CSS rgba string for each known emotion', () => {
    const emotions = ['wonder', 'anxiety', 'calm', 'joy', 'fear', 'longing', 'other'] as const
    for (const e of emotions) {
      expect(emotionToColor(e)).toMatch(/^rgba\(/)
    }
  })

  it('returns fallback color for unknown emotion', () => {
    expect(emotionToColor('unknown' as any)).toMatch(/^rgba\(/)
  })

  it('returns Chinese label for each emotion', () => {
    expect(emotionLabel('anxiety')).toBe('Anxiety')
    expect(emotionLabel('joy')).toBe('Joy')
  })
})
