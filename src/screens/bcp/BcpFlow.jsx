import { useState } from 'react'
import BcpScreen0 from './BcpScreen0'
import BcpScreen1 from './BcpScreen1'

const STEPS_SCREEN0 = [
  {
    id: 'bcp-s0-pay',
    text: 'Hola, soy Clara. Estamos en la página principal de tu banco. Voy a ayudarte a pagar un servicio. Primero, toca el botón que voy a resaltar.',
  },
]

const STEPS_SCREEN1 = [
  {
    id: 'bcp-s1-empresa',
    text: 'Este campo es para elegir a quién le vas a pagar. Si vas a pagar la luz, elige Luz del Sur. Si es el agua, elige Sedapal.',
  },
  {
    id: 'bcp-s1-recibo',
    text: 'Aquí escribe el número de recibo. Lo encuentras impreso en tu boleta de cobro, generalmente arriba o en el centro del papel.',
  },
  {
    id: 'bcp-s1-monto',
    text: 'Aquí puedes ver exactamente cuánto vas a pagar. Revisa que el número sea el correcto antes de continuar.',
  },
  {
    id: 'bcp-s1-confirm',
    text: 'Este es el botón más importante. Cuando lo toques, tu banco enviará el pago. Verifica bien el monto antes de tocarlo. ¡Ya casi terminas!',
  },
]

export default function BcpFlow({ onBack, claraState, setClaraState, isStepActive }) {
  const [screen, setScreen] = useState(0)

  const handleNavigateToScreen1 = () => {
    setScreen(1)
    setClaraState((prev) =>
      prev.isActive
        ? { ...prev, steps: STEPS_SCREEN1, currentStep: 0 }
        : prev
    )
  }

  const handleBack = () => {
    if (screen === 1) {
      setScreen(0)
      setClaraState((prev) =>
        prev.isActive
          ? { ...prev, steps: STEPS_SCREEN0, currentStep: 0 }
          : prev
      )
    } else {
      onBack()
    }
  }

  if (screen === 0) {
    return (
      <BcpScreen0
        onNavigate={handleNavigateToScreen1}
        isStepActive={isStepActive}
      />
    )
  }

  return (
    <BcpScreen1
      onBack={handleBack}
      isStepActive={isStepActive}
    />
  )
}

export { STEPS_SCREEN0 as BCP_STEPS_SCREEN0, STEPS_SCREEN1 as BCP_STEPS_SCREEN1 }
