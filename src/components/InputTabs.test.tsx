import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import InputTabs from './InputTabs'

describe('InputTabs', () => {
  it('renders all three tab labels', () => {
    render(<InputTabs active={0} onChange={vi.fn()} />)
    expect(screen.getAllByRole('button')).toHaveLength(3)
  })

  it('calls onChange with correct index on click', () => {
    const onChange = vi.fn()
    render(<InputTabs active={0} onChange={onChange} />)
    const buttons = screen.getAllByRole('button')
    fireEvent.click(buttons[2])
    expect(onChange).toHaveBeenCalledWith(2)
  })
})
