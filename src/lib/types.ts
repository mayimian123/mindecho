export type PrimaryEmotion =
  | 'wonder'
  | 'anxiety'
  | 'calm'
  | 'joy'
  | 'fear'
  | 'longing'
  | 'other'

export interface SubconsciousItem {
  emotion: string
  trigger: string
}

export interface HealthMetrics {
  deepSleep: string   // e.g. "1h 42m"
  rem: string         // e.g. "58m"
  heartRate: string   // e.g. "52 bpm"
  score: number       // 0–100
}

export interface DreamAnalysis {
  subconscious: { items: SubconsciousItem[] }
  secondBrain: string
  health: HealthMetrics
}

export interface DreamEntry {
  id: string
  createdAt: string       // ISO timestamp
  dreamText: string
  watchData: string
  thoughts: string
  continuation: string
  analysis: DreamAnalysis
  shareText: string
  videoUrl: string
  primaryEmotion: PrimaryEmotion
}

export interface AnalyzeResponse {
  continuation: string
  analysis: DreamAnalysis
  shareText: string
  primaryEmotion: PrimaryEmotion
  videoPrompt: string
}

export interface VideoResponse {
  videoUrl: string
}
