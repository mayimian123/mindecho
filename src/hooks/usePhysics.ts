import { useEffect, useRef, useState } from 'react'
import Matter from 'matter-js'

export interface BallBody {
  id: string
  x: number
  y: number
  radius: number
}

export function usePhysics(
  containerRef: React.RefObject<HTMLElement | null>,
  ballCount: number
): BallBody[] {
  const engineRef = useRef<Matter.Engine | null>(null)
  const bodiesRef = useRef<{ body: Matter.Body; id: string }[]>([])
  const [positions, setPositions] = useState<BallBody[]>([])
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container || ballCount === 0) return

    const { width, height } = container.getBoundingClientRect()
    const engine = Matter.Engine.create({ gravity: { x: 0, y: 1.2 } })
    engineRef.current = engine

    // Walls
    const walls = [
      Matter.Bodies.rectangle(width / 2, height + 25, width, 50, { isStatic: true }),   // floor
      Matter.Bodies.rectangle(-25, height / 2, 50, height, { isStatic: true }),          // left
      Matter.Bodies.rectangle(width + 25, height / 2, 50, height, { isStatic: true }),   // right
    ]
    Matter.Composite.add(engine.world, walls)

    // Balls
    const balls = Array.from({ length: ballCount }, (_, i) => {
      const r = 18 + Math.random() * 6
      const x = r + Math.random() * (width - r * 2)
      const y = -r - i * 12
      const body = Matter.Bodies.circle(x, y, r, {
        restitution: 0.35,
        friction: 0.15,
        frictionAir: 0.01,
      })
      return { body, id: String(i) }
    })

    balls.forEach(({ body }) => Matter.Composite.add(engine.world, body))
    bodiesRef.current = balls

    // Tick loop
    let lastTime = performance.now()
    function tick() {
      const now = performance.now()
      Matter.Engine.update(engine, now - lastTime)
      lastTime = now

      setPositions(
        bodiesRef.current.map(({ body, id }) => ({
          id,
          x: body.position.x,
          y: body.position.y,
          radius: (body.circleRadius as number) ?? 20,
        }))
      )
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      Matter.Engine.clear(engine)
      Matter.Composite.clear(engine.world, false)
    }
  }, [ballCount])

  return positions
}
