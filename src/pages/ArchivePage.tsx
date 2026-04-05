import { Link } from 'react-router-dom'
import { getAllDreams } from '../lib/storage'
import GlassBox from '../components/GlassBox'

export default function ArchivePage() {
  const dreams = getAllDreams()

  return (
    <div style={{
      minHeight: '100vh',
      padding: '32px 40px 48px',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <div className="label" style={{ letterSpacing: '0.28em', marginBottom: 4 }}>
            Dream Archive
          </div>
          <div style={{ fontSize: 28, fontWeight: 200, color: 'rgba(240,215,165,0.5)', fontStyle: 'italic' }}>
            {dreams.length}
          </div>
        </div>
        <Link to="/" className="pill-btn" style={{ textDecoration: 'none', fontSize: 11 }}>
          记录新梦境 →
        </Link>
      </div>

      {dreams.length === 0 ? (
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 16,
        }}>
          <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: 15 }}>
            还没有梦境记录。
          </p>
          <Link to="/" className="pill-btn" style={{ textDecoration: 'none' }}>
            记录第一个梦 →
          </Link>
        </div>
      ) : (
        <div style={{ flex: 1, minHeight: 0 }}>
          <GlassBox dreams={dreams} />
        </div>
      )}
    </div>
  )
}
