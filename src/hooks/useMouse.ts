import { useState, useEffect } from 'react'

interface MousePos { x: number; y: number }

export function useMouse(): MousePos {
  const [pos, setPos] = useState<MousePos>({ x: 0, y: 0 })

  useEffect(() => {
    const handler = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return pos
}
