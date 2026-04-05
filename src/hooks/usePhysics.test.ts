import { describe, it, expect } from 'vitest'
import { usePhysics } from './usePhysics'

describe('usePhysics', () => {
  it('exports usePhysics function', () => {
    expect(typeof usePhysics).toBe('function')
  })
})
