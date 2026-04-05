import { describe, it } from 'vitest'
import { render } from '@testing-library/react'
import PretextCanvas from './PretextCanvas'

// Canvas is not supported in jsdom — just verify it doesn't throw
describe('PretextCanvas', () => {
  it('renders a canvas element without throwing', () => {
    render(<PretextCanvas text="Hello dream" mouseX={0} mouseY={0} />)
  })
})
