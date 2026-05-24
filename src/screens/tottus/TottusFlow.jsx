import { useState } from 'react'
import TottusScreen0 from './TottusScreen0'
import TottusScreen1 from './TottusScreen1'

const STEPS_SCREEN0 = [
  {
    id: 'tottus-s0-products',
    text: 'Aquí ves los productos que elegiste comprar. Revisa que sean los que querías antes de pagar.',
    audio: '/audio/tottus-s0-step0.mp3',
  },
  {
    id: 'tottus-s0-total',
    text: 'Este es el monto total incluyendo el delivery. S/ 39.70 es lo que se cobrará a tu tarjeta.',
    audio: '/audio/tottus-s0-step1.mp3',
  },
  {
    id: 'tottus-s0-pay-btn',
    text: 'Cuando estés lista, toca este botón para pasar a ingresar los datos de tu tarjeta.',
    audio: '/audio/tottus-s0-step2.mp3',
  },
]

const STEPS_SCREEN1 = [
  {
    id: 'tottus-s1-address',
    text: 'Aquí aparece la dirección donde te van a entregar los productos. Verifica que sea tu casa.',
    audio: '/audio/tottus-s1-step0.mp3',
  },
  {
    id: 'tottus-s1-card',
    text: 'Esta es la tarjeta con la que vas a pagar. Los asteriscos ocultan el número por seguridad — es normal.',
    audio: '/audio/tottus-s1-step1.mp3',
  },
  {
    id: 'tottus-s1-confirm',
    text: 'Al tocar aquí, confirmas la compra y los productos llegarán a tu casa. No hay vuelta atrás después de esto, así que revisa bien.',
    audio: '/audio/tottus-s1-step2.mp3',
  },
]

export default function TottusFlow({ onBack, claraState, setClaraState, isStepActive }) {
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
    return <TottusScreen0 onNavigate={handleNavigateToScreen1} onBack={handleBack} isStepActive={isStepActive} />
  }

  return <TottusScreen1 onBack={handleBack} isStepActive={isStepActive} />
}

export { STEPS_SCREEN0 as TOTTUS_STEPS_SCREEN0, STEPS_SCREEN1 as TOTTUS_STEPS_SCREEN1 }
