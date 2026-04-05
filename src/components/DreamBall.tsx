import { useState } from 'react'
import type { DreamEntry } from '../lib/types'
import { emotionToColor } from '../lib/emotions'
import DreamCard from './DreamCard'

interface Props {
  x: number
  y: number
  radius: number
  dream: DreamEntry
}

export default function DreamBall({ x, y, radius, dream }: Props) {
  const [open, setOpen] = useState(false)
  const color = emotionToColor(dream.primaryEmotion)

  // Extract rgb components for gradient
  const baseColor = color.replace('rgba(', '').split(',')
  const [r, g, b] = baseColor.map(v => parseFloat(v.trim()))
  const highlightColor = `rgba(${r + 30},${g + 30},${b + 20},0.7)`

  return (
    <>
      <div
        role="button"
        aria-label={`Dream from ${dream.createdAt}`}
        onClick={() => setOpen(v => !v)}
        style={{
          position: 'absolute',
          left: x - radius,
          top: y - radius,
          width: radius * 2,
          height: radius * 2,
          borderRadius: '50%',
          background: `radial-gradient(circle at 38% 30%, ${highlightColor}, ${color} 55%, rgba(${r - 20},${g - 20},${b - 20},0.3))`,
          boxShadow: open
            ? `inset -1px -2px 5px rgba(0,0,0,0.3), inset 1px 1px 3px rgba(255,255,255,0.12), 0 0 0 2px rgba(220,185,80,0.6), 0 0 20px rgba(220,185,80,0.25)`
            : `inset -1px -2px 5px rgba(0,0,0,0.3), inset 1px 1px 3px rgba(255,255,255,0.10)`,
          cursor: 'pointer',
          zIndex: open ? 10 : 4,
          transition: 'box-shadow 0.2s',
        }}
      />

      {open && (
        <>
          <div
            style={{ position: 'fixed', inset: 0, zIndex: 999 }}
            onClick={() => setOpen(false)}
          />
          <DreamCard
            dream={dream}
            onClose={() => setOpen(false)}
            x={x}
            y={y}
          />
        </>
      )}
    </>
  )
}
