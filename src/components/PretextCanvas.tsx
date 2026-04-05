import { useEffect, useRef } from 'react'

interface Props {
  text: string
  mouseX: number
  mouseY: number
}

export default function PretextCanvas({ text, mouseX, mouseY }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number>(0)
  const mouseRef = useRef({ x: mouseX, y: mouseY })

  // Keep mouseRef current without triggering re-effect
  mouseRef.current = { x: mouseX, y: mouseY }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelled = false

    import('@chenglou/pretext').then(({ prepareWithSegments, layoutNextLine }) => {
      if (cancelled || !canvas) return

      const dpr = window.devicePixelRatio || 1
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr

      const font = '300 17px -apple-system, "Helvetica Neue", sans-serif'
      const prepared = prepareWithSegments(text, font)

      function draw() {
        if (cancelled || !canvas) return

        const ctx = canvas.getContext('2d')!
        const W = canvas.offsetWidth
        const H = canvas.offsetHeight
        const { x: mx, y: my } = mouseRef.current

        ctx.clearRect(0, 0, W * dpr, H * dpr)
        ctx.save()
        ctx.scale(dpr, dpr)

        ctx.font = font
        ctx.fillStyle = 'rgba(235,215,170,0.82)'
        ctx.textBaseline = 'top'

        const padding = 48
        const lineHeight = 30
        const obstacleR = 55

        let y = 60
        let cursor = { segmentIndex: 0, graphemeIndex: 0 }

        while (y < H - 40) {
          const dy = Math.abs(y + lineHeight / 2 - my)
          let xOffset = padding
          let availableWidth = W - padding * 2

          if (dy < obstacleR) {
            const chordHalf = Math.sqrt(Math.max(0, obstacleR * obstacleR - dy * dy))
            const obstacleLeft = mx - chordHalf
            const obstacleRight = mx + chordHalf

            if (obstacleLeft > W * 0.5) {
              // Obstacle on right half — clip width
              availableWidth = Math.max(40, obstacleLeft - padding - 8)
            } else {
              // Obstacle on left half — shift right
              xOffset = Math.min(obstacleRight + 8, W - padding - 40)
              availableWidth = Math.max(40, W - padding - xOffset)
            }
          }

          const line = layoutNextLine(prepared, cursor, availableWidth)
          if (!line) break

          ctx.fillText(line.text, xOffset, y)
          cursor = line.end
          y += lineHeight
        }

        ctx.restore()
        frameRef.current = requestAnimationFrame(draw)
      }

      frameRef.current = requestAnimationFrame(draw)
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(frameRef.current)
    }
  }, [text])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        background: '#09080a',
      }}
    />
  )
}
