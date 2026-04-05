import { describe, it, expect } from 'vitest'
import { analyzeDream, generateVideo } from './dreamApi'

describe('dreamApi (mock mode)', () => {
  it('analyzeDream returns expected shape', async () => {
    const result = await analyzeDream({
      dream: 'I was flying over a city',
      watchData: '',
      thoughts: 'felt free',
    })
    expect(result.continuation).toBeTruthy()
    expect(result.analysis.subconscious.items.length).toBeGreaterThan(0)
    expect(result.analysis.health.score).toBeGreaterThanOrEqual(0)
    expect(result.primaryEmotion).toBeTruthy()
    expect(result.videoPrompt).toBeTruthy()
    expect(result.shareText).toBeTruthy()
  })

  it('generateVideo returns a videoUrl string', async () => {
    const result = await generateVideo({ prompt: 'cinematic dream sequence' })
    expect(typeof result.videoUrl).toBe('string')
  })
})
