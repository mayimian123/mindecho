import type { AnalyzeResponse, VideoResponse } from '../lib/types'

interface AnalyzeInput {
  dream: string
  watchData: string
  thoughts: string
}

const MOCK_CONTINUATION = `The dream continued through that golden haze — I walked down a cobblestone path blanketed in fallen leaves, the streetlamps bleeding light like honey dissolving in water.
Someone in the distance was calling my name. The sound passed through seven panes of glass before reaching me, each layer bending it into a different echo.
I moved toward the voice. The ground beneath my feet softened, as though I were walking on the surface of a memory — each step leaving a brief impression before slowly sealing over.
Ahead stood a building I had never seen and yet knew completely. Amber light poured from its windows: something ancient, something warmly forgotten.`

const MOCK_ANALYSIS = {
  subconscious: {
    items: [
      { emotion: 'Anxiety', trigger: 'The weight of an approaching deadline' },
      { emotion: 'Longing', trigger: 'Someone or somewhere you have been missing' },
      { emotion: 'Wonder', trigger: 'An unresolved curiosity pulling you forward' },
    ],
  },
  secondBrain: 'This dream is processing incomplete emotional integration from your waking hours — the things you held back and never said. The fog and the disembodied voice suggest your mind is trying to form a connection, but the signal is not yet clear.',
  health: {
    deepSleep: '1h 38m',
    rem: '52m',
    heartRate: '54 bpm',
    score: 72,
  },
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

async function mockAnalyze(input: AnalyzeInput): Promise<AnalyzeResponse> {
  await delay(1500)
  return {
    continuation: MOCK_CONTINUATION,
    analysis: MOCK_ANALYSIS,
    shareText: `"${input.dream.slice(0, 40)}…" — A dream of being lost and found. MindEcho has read its echo.`,
    primaryEmotion: 'longing',
    videoPrompt: `Cinematic dream sequence: ${input.dream.slice(0, 80)}. Style: analog film, amber tones, slow motion, ethereal fog.`,
  }
}

async function mockVideo(_input: { prompt: string }): Promise<VideoResponse> {
  await delay(3000)
  return { videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' }
}

export async function analyzeDream(input: AnalyzeInput): Promise<AnalyzeResponse> {
  const useMock = import.meta.env.VITE_USE_MOCK !== 'false'
  if (useMock) return mockAnalyze(input)

  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!res.ok) throw new Error(`analyze failed: ${res.status}`)
  return res.json()
}

export async function generateVideo(input: { prompt: string }): Promise<VideoResponse> {
  const useMock = import.meta.env.VITE_USE_MOCK !== 'false'
  if (useMock) return mockVideo(input)

  const res = await fetch('/api/video', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!res.ok) throw new Error(`video failed: ${res.status}`)
  return res.json()
}
