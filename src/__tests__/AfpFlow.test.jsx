import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import AfpFlow from '../screens/afp/AfpFlow'

const noopIsStepActive = () => false
const noopSetClaraState = vi.fn()

describe('AfpFlow', () => {
  it('renders AfpScreen0 (login) by default', () => {
    render(
      <AfpFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    expect(screen.getByText('AFP Habitat')).toBeTruthy()
    expect(screen.getByText('Ingresa con tu DNI')).toBeTruthy()
    expect(screen.getByText('Ingresar')).toBeTruthy()
  })

  it('navigates to AfpScreen1 (balance) when "Ingresar" is clicked', () => {
    render(
      <AfpFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    fireEvent.click(screen.getByText('Ingresar'))
    expect(screen.getByText('Hola, Clotilde')).toBeTruthy()
    expect(screen.getByText('S/ 48,320.00')).toBeTruthy()
  })

  it('AfpScreen1 shows balance card with correct amount', () => {
    render(
      <AfpFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    fireEvent.click(screen.getByText('Ingresar'))
    expect(screen.getByText('Tu fondo de jubilación')).toBeTruthy()
    expect(screen.getByText('Ver historial de aportes')).toBeTruthy()
  })

  it('AfpScreen0 shows forgot password link', () => {
    render(
      <AfpFlow
        onBack={vi.fn()}
        claraState={{ isActive: false, steps: [], currentStep: -1 }}
        setClaraState={noopSetClaraState}
        isStepActive={noopIsStepActive}
      />
    )
    expect(screen.getByText('¿Olvidaste tu clave? Llama al 0800-11823')).toBeTruthy()
  })
})
