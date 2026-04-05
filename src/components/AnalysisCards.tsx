import type { CSSProperties } from 'react'
import type { DreamAnalysis } from '../lib/types'

interface Props {
  analysis: DreamAnalysis
}

const cardStyle: CSSProperties = {
  background: 'rgba(20,15,5,0.92)',
  border: '1px solid rgba(200,150,50,0.12)',
  borderRadius: 14,
  padding: '22px 24px',
  position: 'relative',
  overflow: 'hidden',
}

const topLineStyle: CSSProperties = {
  position: 'absolute',
  top: 0, left: 0, right: 0, height: 1,
  background: 'linear-gradient(90deg, transparent, rgba(200,155,60,0.28), transparent)',
}

export default function AnalysisCards({ analysis }: Props) {
  return (
    <div style={{
      height: '100%',
      overflowY: 'auto',
      padding: '80px 10vw 60px',
      background: 'radial-gradient(ellipse at 50% 100%, rgba(120,70,10,0.08) 0%, transparent 55%)',
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
    }}>

      {/* Card 1 — 潜意识层面 */}
      <div style={cardStyle}>
        <div style={topLineStyle} />
        <div className="label" style={{ marginBottom: 10 }}>Subconscious</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {analysis.subconscious.items.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'baseline' }}>
              <span style={{
                fontSize: 10, letterSpacing: '0.1em',
                color: 'rgba(200,150,50,0.55)',
                border: '1px solid rgba(200,150,50,0.18)',
                borderRadius: 20, padding: '2px 10px',
                whiteSpace: 'nowrap', fontWeight: 500,
              }}>
                {item.emotion}
              </span>
              <span style={{ fontSize: 14, fontStyle: 'italic', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                {item.trigger}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Card 2 — 第二大脑 */}
      <div style={cardStyle}>
        <div style={topLineStyle} />
        <div className="label" style={{ marginBottom: 10 }}>Second Brain</div>
        <p style={{ fontSize: 14, fontStyle: 'italic', color: 'var(--text-primary)', lineHeight: 1.75 }}>
          {analysis.secondBrain}
        </p>
      </div>

      {/* Card 3 — 健康层面 */}
      <div style={cardStyle}>
        <div style={topLineStyle} />
        <div className="label" style={{ marginBottom: 14 }}>Health</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { label: 'Deep Sleep', value: analysis.health.deepSleep },
            { label: 'REM', value: analysis.health.rem },
            { label: 'Heart Rate', value: analysis.health.heartRate },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: 10, color: 'var(--text-dim)', letterSpacing: '0.1em', width: 80, flexShrink: 0 }}>
                {label}
              </span>
              <div style={{ flex: 1, height: 2, background: 'rgba(200,150,50,0.08)', borderRadius: 1 }}>
                <div style={{ height: '100%', width: '60%', background: 'rgba(200,150,50,0.4)', borderRadius: 1 }} />
              </div>
              <span style={{ fontSize: 12, color: 'rgba(220,185,100,0.6)', minWidth: 60, textAlign: 'right' }}>
                {value}
              </span>
            </div>
          ))}

          {/* Sleep score */}
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{ fontSize: 36, fontWeight: 200, color: 'rgba(220,185,100,0.7)', fontStyle: 'italic' }}>
              {analysis.health.score}
            </span>
            <span style={{ fontSize: 11, color: 'var(--text-dim)', letterSpacing: '0.1em' }}>
              / 100 · Sleep Quality
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
