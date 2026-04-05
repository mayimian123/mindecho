import { describe, it } from 'vitest'
import { render } from '@testing-library/react'
import EyeCursor from './EyeCursor'

describe('EyeCursor', () => {
  it('renders without crashing', () => {
    render(<EyeCursor />)
  })
})
