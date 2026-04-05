import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        background: `
          radial-gradient(ellipse at 50% 20%, rgba(180,115,20,0.18) 0%, transparent 55%),
          radial-gradient(ellipse at 50% 90%, rgba(120,70,10,0.10) 0%, transparent 50%)
        `,
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: 700 }}>

        {/* Eyebrow */}
        <div
          className="label"
          style={{ marginBottom: 36, letterSpacing: '0.45em', opacity: 0.6 }}
        >
          MindEcho
        </div>

        {/* Main headline */}
        <h1
          className="font-display"
          style={{
            fontSize: 'clamp(44px, 6.5vw, 80px)',
            fontWeight: 400,
            fontStyle: 'italic',
            color: 'rgba(245,220,170,0.95)',
            lineHeight: 1.15,
            marginBottom: 28,
            textShadow: '0 6px 50px rgba(180,120,30,0.35)',
            letterSpacing: '-0.01em',
          }}
        >
          Not just dreams —<br />
          echoes of who you are.
        </h1>

        {/* Divider */}
        <div style={{
          width: 40,
          height: 1,
          background: 'rgba(200,150,50,0.30)',
          margin: '0 auto 28px',
        }} />

        {/* Description */}
        <p
          style={{
            fontSize: 15,
            fontWeight: 300,
            color: 'rgba(200,175,120,0.55)',
            letterSpacing: '0.06em',
            lineHeight: 1.85,
            marginBottom: 64,
          }}
        >
          MindEcho reconstructs and understands your inner world.
        </p>

        {/* CTA */}
        <Link
          to="/dream"
          className="pill-btn"
          style={{
            textDecoration: 'none',
            fontSize: 11,
            letterSpacing: '0.18em',
            padding: '10px 28px',
          }}
        >
          Begin →
        </Link>

      </div>

      {/* Bottom year mark */}
      <div
        className="label"
        style={{
          position: 'absolute',
          bottom: 28,
          opacity: 0.25,
          letterSpacing: '0.2em',
        }}
      >
        {new Date().getFullYear()}
      </div>
    </div>
  )
}
