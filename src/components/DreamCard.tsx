import { Link } from 'react-router-dom'
import type { DreamEntry } from '../lib/types'
import { emotionToColor, emotionLabel } from '../lib/emotions'

interface Props {
  dream: DreamEntry
  onClose: () => void
  x: number
  y: number
}

export default function DreamCard({ dream, onClose, x, y }: Props) {
  const color = emotionToColor(dream.primaryEmotion)

  return (
    <div
      style={{
        position: 'fixed',
        left: Math.min(x, window.innerWidth - 320),
        top: Math.min(y + 20, window.innerHeight - 220),
        width: 300,
        background: 'rgba(20,15,5,0.97)',
        border: '1px solid rgba(200,150,50,0.18)',
        borderRadius: 14,
        padding: '18px 20px',
        zIndex: 1000,
        backdropFilter: 'blur(8px)',
      }}
      onClick={e => e.stopPropagation()}
    >
      {/* Top edge line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(200,155,60,0.3), transparent)',
      }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
        <div style={{
          width: 12, height: 12, borderRadius: '50%', flexShrink: 0, marginTop: 3,
          background: color,
          boxShadow: `0 0 10px ${color}`,
        }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: 'var(--text-dim)', letterSpacing: '0.1em', marginBottom: 3 }}>
            {new Date(dream.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
          <div style={{ fontSize: 14, fontStyle: 'italic', color: 'var(--text-primary)', fontWeight: 300 }}>
            "{dream.dreamText.slice(0, 50)}{dream.dreamText.length > 50 ? '…' : ''}"
          </div>
        </div>
        <span style={{
          fontSize: 9, letterSpacing: '0.1em', padding: '2px 10px',
          border: '1px solid rgba(200,150,50,0.18)', borderRadius: 20,
          color: 'rgba(200,150,50,0.5)', whiteSpace: 'nowrap', marginTop: 1,
        }}>
          {emotionLabel(dream.primaryEmotion)}
        </span>
      </div>

      <div style={{ height: 1, background: 'rgba(200,150,50,0.07)', marginBottom: 12 }} />

      <div style={{ display: 'flex', gap: 8 }}>
        <Link
          to={`/report/${dream.id}`}
          className="pill-btn"
          style={{ textDecoration: 'none', fontSize: 10 }}
        >
          View Full Report →
        </Link>
        <button
          onClick={onClose}
          className="pill-btn"
          style={{ fontSize: 10 }}
        >
          Close
        </button>
      </div>
    </div>
  )
}
