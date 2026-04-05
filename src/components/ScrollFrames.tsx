import { useRef, useState, useEffect, ReactNode } from 'react'

interface Props {
  children: ReactNode[]   // exactly 3 children, one per frame
}

const CHAPTER_LABELS = ['I · The Dream', 'II · Analysis', 'III · Vision']

export default function ScrollFrames({ children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeFrame, setActiveFrame] = useState(0)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index)
            setActiveFrame(idx)
          }
        })
      },
      { root: el, threshold: 0.6 }
    )

    el.querySelectorAll('[data-index]').forEach(frame => observer.observe(frame))
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        height: '100vh',
        overflowY: 'scroll',
        scrollSnapType: 'y mandatory',
      }}
    >
      {children.map((child, i) => (
        <div
          key={i}
          data-index={i}
          style={{
            height: '100vh',
            scrollSnapAlign: 'start',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {child}

          {/* Chapter label top-left */}
          <div
            className="label"
            style={{
              position: 'absolute',
              top: 24,
              left: 28,
              pointerEvents: 'none',
            }}
          >
            {CHAPTER_LABELS[i]}
          </div>
        </div>
      ))}

      {/* Right-edge frame progress indicator */}
      <div style={{
        position: 'fixed',
        right: 20,
        top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        zIndex: 100,
      }}>
        {[0, 1, 2].map(i => (
          <div
            key={i}
            style={{
              width: 2,
              height: activeFrame === i ? 28 : 14,
              borderRadius: 2,
              background: activeFrame === i
                ? 'rgba(200,150,50,0.65)'
                : 'rgba(200,150,50,0.18)',
              transition: 'height 0.3s ease, background 0.3s ease',
            }}
          />
        ))}
      </div>
    </div>
  )
}
