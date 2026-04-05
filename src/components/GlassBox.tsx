import { useRef } from 'react'
import { usePhysics } from '../hooks/usePhysics'
import DreamBall from './DreamBall'
import type { DreamEntry } from '../lib/types'

interface Props {
  dreams: DreamEntry[]
}

export default function GlassBox({ dreams }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const positions = usePhysics(containerRef, dreams.length)

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        borderRadius: 20,
        overflow: 'hidden',
        background: 'rgba(14,11,5,0.92)',
        border: '1px solid rgba(200,155,60,0.12)',
        boxShadow: `
          inset 0 1px 0 rgba(255,225,140,0.1),
          inset 1px 0 0 rgba(255,225,140,0.04),
          inset -1px 0 0 rgba(255,225,140,0.04),
          inset 0 -1px 0 rgba(0,0,0,0.5)
        `,
      }}
    >
      {/* Glass sheen */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '45%',
        background: 'linear-gradient(to bottom, rgba(255,220,140,0.04) 0%, transparent 100%)',
        pointerEvents: 'none', zIndex: 2,
      }} />

      {/* Bottom ambient glow */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%',
        background: 'radial-gradient(ellipse at 50% 100%, rgba(160,100,20,0.08) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 1,
      }} />

      {/* Physics balls */}
      {positions.map((pos, i) => {
        const dream = dreams[i]
        if (!dream) return null
        return (
          <DreamBall
            key={dream.id}
            x={pos.x}
            y={pos.y}
            radius={pos.radius}
            dream={dream}
          />
        )
      })}
    </div>
  )
}
