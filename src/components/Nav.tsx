import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        padding: '22px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 500,
        pointerEvents: 'none',
      }}
    >
      <Link
        to="/"
        className="label"
        style={{
          textDecoration: 'none',
          letterSpacing: '0.36em',
          pointerEvents: 'all',
        }}
      >
        MindEcho
      </Link>
      <Link
        to="/archive"
        className="label"
        style={{
          textDecoration: 'none',
          letterSpacing: '0.18em',
          pointerEvents: 'all',
        }}
      >
        Archive
      </Link>
    </nav>
  )
}
