import { useMouse } from '../hooks/useMouse'

export default function EyeCursor() {
  const { x, y } = useMouse()

  return (
    <>
      {/* Hide system cursor over entire page when this mounts */}
      <style>{`* { cursor: none !important; }`}</style>

      <svg
        width="90"
        height="60"
        viewBox="0 0 90 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: x - 45,
          top: y - 30,
          pointerEvents: 'none',
          zIndex: 9998,
          filter: 'drop-shadow(0 0 10px rgba(200,155,50,0.25))',
        }}
      >
        {/* Radiating lash lines — top */}
        <line x1="45" y1="4" x2="45" y2="0" stroke="rgba(220,185,100,0.45)" strokeWidth="0.7"/>
        <line x1="55" y1="6" x2="58" y2="2" stroke="rgba(220,185,100,0.35)" strokeWidth="0.6"/>
        <line x1="63" y1="12" x2="67" y2="9" stroke="rgba(220,185,100,0.30)" strokeWidth="0.6"/>
        <line x1="35" y1="6" x2="32" y2="2" stroke="rgba(220,185,100,0.35)" strokeWidth="0.6"/>
        <line x1="27" y1="12" x2="23" y2="9" stroke="rgba(220,185,100,0.30)" strokeWidth="0.6"/>
        {/* Radiating lash lines — bottom */}
        <line x1="45" y1="56" x2="45" y2="60" stroke="rgba(220,185,100,0.45)" strokeWidth="0.7"/>
        <line x1="55" y1="54" x2="58" y2="58" stroke="rgba(220,185,100,0.35)" strokeWidth="0.6"/>
        <line x1="63" y1="48" x2="67" y2="51" stroke="rgba(220,185,100,0.30)" strokeWidth="0.6"/>
        <line x1="35" y1="54" x2="32" y2="58" stroke="rgba(220,185,100,0.35)" strokeWidth="0.6"/>
        <line x1="27" y1="48" x2="23" y2="51" stroke="rgba(220,185,100,0.30)" strokeWidth="0.6"/>
        {/* Eye outline */}
        <path
          d="M6 30 Q20 8 45 8 Q70 8 84 30 Q70 52 45 52 Q20 52 6 30Z"
          fill="rgba(200,165,80,0.06)"
          stroke="rgba(220,185,100,0.55)"
          strokeWidth="0.9"
        />
        {/* Upper eyelid detail */}
        <path
          d="M6 30 Q20 14 45 12 Q70 14 84 30"
          stroke="rgba(220,185,100,0.25)"
          strokeWidth="0.5"
          fill="none"
        />
        {/* Iris */}
        <circle cx="45" cy="30" r="14" fill="rgba(200,165,80,0.08)" stroke="rgba(220,185,100,0.50)" strokeWidth="0.8"/>
        {/* Iris detail arcs */}
        <path d="M31 30 A14 14 0 0 1 45 16" stroke="rgba(220,185,100,0.22)" strokeWidth="0.5" fill="none"/>
        <path d="M59 30 A14 14 0 0 0 45 16" stroke="rgba(220,185,100,0.22)" strokeWidth="0.5" fill="none"/>
        {/* Pupil */}
        <circle cx="45" cy="30" r="6" fill="rgba(200,165,80,0.20)" stroke="rgba(220,185,100,0.60)" strokeWidth="0.8"/>
        {/* Pupil reflection */}
        <circle cx="42" cy="27" r="2" fill="rgba(240,215,140,0.16)"/>
        {/* Teardrop */}
        <path
          d="M45 44 Q43 50 45 54 Q47 50 45 44"
          fill="rgba(200,165,80,0.12)"
          stroke="rgba(220,185,100,0.32)"
          strokeWidth="0.6"
        />
      </svg>
    </>
  )
}
