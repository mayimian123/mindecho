import type { AnalyzeResponse, VideoResponse } from '../lib/types'

interface AnalyzeInput {
  dream: string
  watchData: string
  thoughts: string
}

const MOCK_CONTINUATION = `梦境在那片金色雾气中延续——我走过一条铺满落叶的石板路，路灯的光晕像溺水的蜂蜜。
远处有人在呼唤我的名字，声音穿过七层玻璃才到达耳边，每一层都折射出不同的回声。
我向那声音走去，脚下的地面开始变软，像踩在记忆的表面，每一步都会留下一个短暂的印记，然后慢慢愈合。
前方出现了一栋我从未见过却无比熟悉的建筑，窗户里透出橘黄色的灯光，那是某种古老的、被遗忘的温暖。`

const MOCK_ANALYSIS = {
  subconscious: {
    items: [
      { emotion: '焦虑', trigger: '工作截止日期带来的压迫感' },
      { emotion: '思念', trigger: '对某个遥远的人或地方的挂念' },
      { emotion: '好奇', trigger: '未知的可能性与探索欲' },
    ],
  },
  secondBrain: '这个梦在处理你白天未完成的情绪整合——特别是那些你压下去没有说出口的话。迷雾和声音的意象暗示你的大脑正在尝试建立某种联系，但信息还不够清晰。',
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
    shareText: `"${input.dream.slice(0, 40)}……" — 一段关于迷失与寻找的梦境。MindEcho 已解读它的回声。`,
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
