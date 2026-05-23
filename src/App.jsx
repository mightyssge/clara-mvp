import { useState } from 'react'
import PhoneMockup from './components/PhoneMockup'
import './App.css'

export default function App() {
  const [phoneVariant, setPhoneVariant] = useState('ios')
  const [activeScenario, setActiveScenario] = useState(null) // null | 'bcp' | 'tottus' | 'afp'
  const [currentScreen, setCurrentScreen] = useState(0)
  const [claraState, setClaraState] = useState({
    isActive: false,
    currentStep: -1,
    steps: [],
  })

  const handleScenarioSelect = (scenario) => {
    setActiveScenario(scenario)
    setCurrentScreen(0)
    setClaraState({ isActive: false, currentStep: -1, steps: [] })
  }

  const handleBack = () => {
    setActiveScenario(null)
    setCurrentScreen(0)
    setClaraState({ isActive: false, currentStep: -1, steps: [] })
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
          {/* Scenario content will be rendered here in Task 14 */}
          <div style={{ padding: '20px', textAlign: 'center', marginTop: '100px', color: '#666' }}>
            <p style={{ fontSize: '22px' }}>Clara MVP</p>
            <p style={{ fontSize: '16px', marginTop: '8px' }}>Escenarios próximamente...</p>
          </div>
        </PhoneMockup>
      </div>
    </div>
  )
}
