import { useState, useCallback } from 'react'
import PhoneMockup from './components/PhoneMockup'
import ClaraIcon from './components/ClaraIcon'
import ClaraOverlay from './components/ClaraOverlay'
import HomeScreen from './screens/HomeScreen'
import ScenarioSelector from './screens/ScenarioSelector'
import BcpFlow, { BCP_STEPS_SCREEN0 } from './screens/bcp/BcpFlow'
import TottusFlow, { TOTTUS_STEPS_SCREEN0 } from './screens/tottus/TottusFlow'
import AfpFlow, { AFP_STEPS_SCREEN0 } from './screens/afp/AfpFlow'
import { useClaraGuide } from './hooks/useClaraGuide'
import { useAudio } from './hooks/useAudio'
import './App.css'

export default function App() {
  const [phoneVariant, setPhoneVariant] = useState('ios')
  const [showHome, setShowHome] = useState(true)
  const [activeScenario, setActiveScenario] = useState(null) // null | 'bcp' | 'tottus' | 'afp'

  const { isActive, currentStep, steps, activate, deactivate, nextStep, prevStep, isStepActive } =
    useClaraGuide()
  const { speak, stop } = useAudio()

  const claraState = { isActive, currentStep, steps }

  const setClaraState = useCallback(
    (updater) => {
      const next = typeof updater === 'function' ? updater(claraState) : updater
      if (next.isActive && next.steps.length > 0) {
        activate(next.steps)
      } else if (!next.isActive) {
        deactivate()
      }
    },
    [claraState, activate, deactivate]
  )

  const handleScenarioSelect = (scenario) => {
    setActiveScenario(scenario)
    deactivate()
  }

  const handleBack = () => {
    setActiveScenario(null)
    deactivate()
    stop()
  }

  const handleHomeStart = () => {
    setShowHome(false)
  }

  const getInitialSteps = (scenario) => {
    if (scenario === 'bcp') return BCP_STEPS_SCREEN0
    if (scenario === 'tottus') return TOTTUS_STEPS_SCREEN0
    if (scenario === 'afp') return AFP_STEPS_SCREEN0
    return []
  }

  const handleClaraToggle = () => {
    if (isActive) {
      deactivate()
      stop()
    } else {
      const initialSteps = getInitialSteps(activeScenario)
      if (initialSteps.length > 0) {
        activate(initialSteps)
      }
    }
  }

  const renderScenario = () => {
    if (showHome) {
      return <HomeScreen onStart={handleHomeStart} />
    }
    if (!activeScenario) {
      return <ScenarioSelector onSelect={handleScenarioSelect} />
    }
    if (activeScenario === 'bcp') {
      return (
        <BcpFlow
          onBack={handleBack}
          claraState={claraState}
          setClaraState={setClaraState}
          isStepActive={isStepActive}
        />
      )
    }
    if (activeScenario === 'tottus') {
      return (
        <TottusFlow
          onBack={handleBack}
          claraState={claraState}
          setClaraState={setClaraState}
          isStepActive={isStepActive}
        />
      )
    }
    if (activeScenario === 'afp') {
      return (
        <AfpFlow
          onBack={handleBack}
          claraState={claraState}
          setClaraState={setClaraState}
          isStepActive={isStepActive}
        />
      )
    }
    return null
  }

  return (
    <div className="app">
      <div className="app__toggle">
        <button
          className={`app__toggle-btn ${phoneVariant === 'ios' ? 'app__toggle-btn--active' : ''}`}
          onClick={() => setPhoneVariant('ios')}
        >
          iOS
        </button>
        <button
          className={`app__toggle-btn ${phoneVariant === 'android' ? 'app__toggle-btn--active' : ''}`}
          onClick={() => setPhoneVariant('android')}
        >
          Android
        </button>
      </div>

      <div className="app__frame-wrapper">
        <PhoneMockup variant={phoneVariant}>
          {renderScenario()}

          {activeScenario && (
            <>
              {!isActive && (
                <ClaraIcon
                  isActive={isActive}
                  onToggle={handleClaraToggle}
                  phoneVariant={phoneVariant}
                />
              )}
              <ClaraOverlay
                isActive={isActive}
                currentStep={currentStep}
                steps={steps}
                onNext={nextStep}
                onPrev={prevStep}
                onClose={handleClaraToggle}
                speak={speak}
                stop={stop}
              />
            </>
          )}
        </PhoneMockup>
      </div>
    </div>
  )
}
