import { useState } from 'react'
import AfpScreen0 from './AfpScreen0'
import AfpScreen1 from './AfpScreen1'

const STEPS_SCREEN0 = [
  {
    id: 'afp-s0-dni',
    text: 'Aquí escribe los 8 números de tu DNI, el documento de identidad. Lo encuentras en tu carnet amarillo.',
    audio: '/audio/afp-s0-step0.mp3',
  },
  {
    id: 'afp-s0-password',
    text: 'Escribe tu clave secreta. Esta clave solo la debes saber tú. No la compartas con nadie, ni con tu familia.',
    audio: '/audio/afp-s0-step1.mp3',
  },
  {
    id: 'afp-s0-login-btn',
    text: 'Cuando hayas escrito tu DNI y tu clave, toca aquí para entrar a ver tu saldo de jubilación.',
    audio: '/audio/afp-s0-step2.mp3',
  },
]

const STEPS_SCREEN1 = [
  {
    id: 'afp-s1-balance',
    text: 'Este número grande es todo el dinero que tienes ahorrado para tu jubilación. S/ 48,320 soles. Este dinero es tuyo y lo has estado acumulando con tu trabajo.',
    audio: '/audio/afp-s1-step0.mp3',
  },
  {
    id: 'afp-s1-history',
    text: 'Si quieres ver cómo ha crecido tu dinero con el tiempo, toca aquí. Pero si solo querías consultar tu saldo, ya terminaste. ¡Todo está bien!',
    audio: '/audio/afp-s1-step1.mp3',
  },
]

export default function AfpFlow({ onBack, claraState, setClaraState, isStepActive }) {
  const [screen, setScreen] = useState(0)

  const handleLogin = () => {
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

  return screen === 0
    ? <AfpScreen0 onLogin={handleLogin} onBack={handleBack} isStepActive={isStepActive} />
    : <AfpScreen1 onBack={handleBack} isStepActive={isStepActive} />
}

export { STEPS_SCREEN0 as AFP_STEPS_SCREEN0, STEPS_SCREEN1 as AFP_STEPS_SCREEN1 }
