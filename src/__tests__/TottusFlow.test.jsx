import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import TottusFlow from '../screens/tottus/TottusFlow'

const noopIsStepActive = () => false
const noopSetClaraState = vi.fn()

describe('TottusFlow', () => {
  it('renders TottusScreen0 (cart) by default', () => {
    render(
      <TottusFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    expect(screen.getByText('tottus')).toBeTruthy()
    expect(screen.getByText('Arroz Costeño 5kg')).toBeTruthy()
    expect(screen.getByText('S/ 39.70')).toBeTruthy()
  })

  it('navigates to TottusScreen1 when "Ir al pago" is clicked', () => {
    render(
      <TottusFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    fireEvent.click(screen.getByText('Ir al pago'))
    expect(screen.getAllByText('Confirmar pedido').length).toBeGreaterThan(0)
    expect(screen.getByText('•••• •••• •••• 4521')).toBeTruthy()
  })

  it('goes back to Screen0 when back button pressed on Screen1', () => {
    render(
      <TottusFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    fireEvent.click(screen.getByText('Ir al pago'))
    fireEvent.click(screen.getByText('←'))
    expect(screen.getByText('tottus')).toBeTruthy()
  })

  it('TottusScreen1 shows address, card, and confirm button', () => {
    render(
      <TottusFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    fireEvent.click(screen.getByText('Ir al pago'))
    expect(screen.getByText('Dirección de entrega')).toBeTruthy()
    expect(screen.getByText('Forma de pago')).toBeTruthy()
    expect(screen.getAllByText('Confirmar pedido').length).toBeGreaterThan(0)
  })
})
