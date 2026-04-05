import { useRef, useState } from 'react'

interface Props {
  videoUrl: string
  shareUrl: string
  shareText: string
}

export default function VideoPlayer({ videoUrl, shareUrl, shareText }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  const [copied, setCopied] = useState(false)

  function togglePlay() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { v.play(); setPlaying(true) }
    else { v.pause(); setPlaying(false) }
  }

  async function copyLink() {
    await navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isReady = Boolean(videoUrl)

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 5vw 40px',
      gap: 24,
      background: 'radial-gradient(ellipse at 50% 60%, rgba(120,70,10,0.07) 0%, transparent 55%)',
    }}>

      {/* Video container */}
      <div style={{
        width: '100%',
        maxWidth: 860,
        aspectRatio: '2.35 / 1',
        position: 'relative',
        borderRadius: 8,
        overflow: 'hidden',
        border: '1px solid rgba(200,150,50,0.12)',
        background: '#040302',
      }}>
        {isReady ? (
          <>
            <video
              ref={videoRef}
              src={videoUrl}
              autoPlay
              muted
              loop
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            {/* Film grain over video */}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              opacity: 0.05,
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundSize: '180px',
            }} />
          </>
        ) : (
          /* Loading state */
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14,
          }}>
            <div style={{
              width: 10, height: 10, borderRadius: '50%',
              background: 'rgba(200,150,50,0.7)',
              animation: 'pulse 1.2s ease-in-out infinite',
            }} />
            <span style={{ fontSize: 11, color: 'var(--text-dim)', letterSpacing: '0.15em' }}>Generating…</span>
          </div>
        )}
      </div>

      {/* Play / Pause */}
      {isReady && (
        <button
          onClick={togglePlay}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'rgba(200,150,50,0.55)', fontSize: 22,
            letterSpacing: '0.05em',
          }}
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? '⏸' : '▶'}
        </button>
      )}

      {/* Share section */}
      <div style={{ width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{
          display: 'flex', gap: 8, alignItems: 'center',
          background: 'rgba(200,150,50,0.03)',
          border: '1px solid rgba(200,150,50,0.14)',
          borderRadius: 999, padding: '8px 16px',
        }}>
          <input
            readOnly
            value={shareUrl}
            style={{
              flex: 1, background: 'none', border: 'none', outline: 'none',
              color: 'var(--text-dim)', fontSize: 12, letterSpacing: '0.04em',
              fontFamily: 'inherit',
            }}
            onClick={e => (e.target as HTMLInputElement).select()}
          />
          <button className="pill-btn" onClick={copyLink} style={{ fontSize: 10, padding: '4px 14px', flexShrink: 0 }}>
            {copied ? 'Copied ✓' : 'Copy Link'}
          </button>
        </div>

        <p style={{
          fontSize: 13, fontStyle: 'italic', color: 'var(--text-secondary)',
          lineHeight: 1.7, textAlign: 'center',
        }}>
          {shareText}
        </p>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
    </div>
  )
}
