import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ScenarioSelector from '../screens/ScenarioSelector'

describe('ScenarioSelector', () => {
  it('renders all 3 scenario cards', () => {
    render(<ScenarioSelector onSelect={() => {}} />)
    expect(screen.getByText('Pagar servicios')).toBeTruthy()
    expect(screen.getByText('Comprar en el supermercado')).toBeTruthy()
    expect(screen.getByText('Ver mi pensión')).toBeTruthy()
  })

  it('calls onSelect with "bcp" when BCP card is clicked', () => {
    const onSelect = vi.fn()
    render(<ScenarioSelector onSelect={onSelect} />)
    fireEvent.click(screen.getByText('Pagar servicios'))
    expect(onSelect).toHaveBeenCalledWith('bcp')
  })

  it('calls onSelect with "tottus" when Tottus card is clicked', () => {
    const onSelect = vi.fn()
    render(<ScenarioSelector onSelect={onSelect} />)
    fireEvent.click(screen.getByText('Comprar en el supermercado'))
    expect(onSelect).toHaveBeenCalledWith('tottus')
  })

  it('calls onSelect with "afp" when AFP card is clicked', () => {
    const onSelect = vi.fn()
    render(<ScenarioSelector onSelect={onSelect} />)
    fireEvent.click(screen.getByText('Ver mi pensión'))
    expect(onSelect).toHaveBeenCalledWith('afp')
  })
})
