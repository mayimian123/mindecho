import type { PrimaryEmotion } from './types'

const COLOR_MAP: Record<PrimaryEmotion, string> = {
  wonder:  'rgba(220,175,90,0.52)',
  anxiety: 'rgba(200,150,140,0.50)',
  calm:    'rgba(160,150,135,0.45)',
  joy:     'rgba(130,165,140,0.48)',
  fear:    'rgba(195,140,100,0.50)',
  longing: 'rgba(170,145,185,0.48)',
  other:   'rgba(210,185,80,0.52)',
}

const LABEL_MAP: Record<PrimaryEmotion, string> = {
  wonder:  '好奇',
  anxiety: '焦虑',
  calm:    '平静',
  joy:     '开心',
  fear:    '恐惧',
  longing: '思念',
  other:   '其他',
}

export function emotionToColor(emotion: PrimaryEmotion | string): string {
  return COLOR_MAP[emotion as PrimaryEmotion] ?? COLOR_MAP.other
}

export function emotionLabel(emotion: PrimaryEmotion | string): string {
  return LABEL_MAP[emotion as PrimaryEmotion] ?? '其他'
}
