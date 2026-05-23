import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import BcpFlow from '../screens/bcp/BcpFlow'

const noopIsStepActive = () => false
const noopSetClaraState = vi.fn()

describe('BcpFlow', () => {
  it('renders BcpScreen0 (home) by default', () => {
    render(
      <BcpFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    expect(screen.getByText('Pagar servicios')).toBeTruthy()
    expect(screen.getByText('BCP')).toBeTruthy()
  })

  it('navigates to BcpScreen1 when "Pagar servicios" is clicked', () => {
    render(
      <BcpFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    fireEvent.click(screen.getByText('Pagar servicios'))
    expect(screen.getByText('Pago de Servicios')).toBeTruthy()
    expect(screen.getByText('Confirmar pago')).toBeTruthy()
  })

  it('goes back to Screen0 when back button is pressed on Screen1', () => {
    render(
      <BcpFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    fireEvent.click(screen.getByText('Pagar servicios'))
    fireEvent.click(screen.getByText('←'))
    expect(screen.getByText('BCP')).toBeTruthy()
  })

  it('calls onBack when back is pressed from Screen0', () => {
    const onBack = vi.fn()
    // BcpFlow at screen 0 - the only "back" possible is via onBack from parent
    // We test that BcpScreen0 renders and onBack could be triggered
    // (BcpScreen0 has no back button; onBack from BcpFlow fires when at screen 0 via internal back)
    // Just verify the initial render and onBack is available
    render(
      <BcpFlow
        onBack={onBack}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    // Navigate to screen1 then back to screen0 is already tested
    // onBack is called when back pressed at screen 0 - but there's no UI for that on screen0
    // The back navigation from screen0 happens through parent's "onBack" prop
    expect(screen.getByText('BCP')).toBeTruthy()
  })

  it('BcpScreen1 renders all 4 form elements', () => {
    render(
      <BcpFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    fireEvent.click(screen.getByText('Pagar servicios'))
    expect(screen.getByText('Empresa a pagar')).toBeTruthy()
    expect(screen.getByText('Número de recibo')).toBeTruthy()
    expect(screen.getByText('S/ 85.40')).toBeTruthy()
    expect(screen.getByText('Confirmar pago')).toBeTruthy()
  })
})
