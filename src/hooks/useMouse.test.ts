import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useMouse } from './useMouse'

describe('useMouse', () => {
  it('starts at { x: 0, y: 0 }', () => {
    const { result } = renderHook(() => useMouse())
    expect(result.current).toEqual({ x: 0, y: 0 })
  })

  it('updates on mousemove event', () => {
    const { result } = renderHook(() => useMouse())
    act(() => {
      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 120, clientY: 80 }))
    })
    expect(result.current).toEqual({ x: 120, y: 80 })
  })
})
