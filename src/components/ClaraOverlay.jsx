import './ClaraOverlay.css'
import { useEffect } from 'react'

export default function ClaraOverlay({
  isActive,
  currentStep,
  steps,
  onNext,
  onPrev,
  onClose,
  speak,
  stop,
}) {
  const stepData = steps[currentStep] || null

  useEffect(() => {
    if (isActive && stepData) {
      speak(stepData.text, stepData.audio)
    }
    if (!isActive) {
      stop()
    }
  }, [isActive, currentStep, stepData?.text])

  if (!isActive) return null

  const isFirst = currentStep === 0
  const isLast = currentStep === steps.length - 1

  return (
    <div className="clara-overlay" onClick={onClose}>
      {/* Top status bar */}
      <div className="clara-overlay__top-bar">
        <div className="clara-overlay__audio-wave">
          <span className="wave-bar" style={{ animationDelay: '0s' }} />
          <span className="wave-bar" style={{ animationDelay: '0.15s' }} />
          <span className="wave-bar" style={{ animationDelay: '0.3s' }} />
          <span className="wave-bar" style={{ animationDelay: '0.45s' }} />
        </div>
        <span className="clara-overlay__status-text">Clara está guiando</span>
        <button
          className="clara-overlay__close"
          onClick={onClose}
          aria-label="Cerrar Clara"
        >
          ✕
        </button>
      </div>

      {/* Bottom section: text bubble + navigation */}
      <div className="clara-overlay__bottom" onClick={(e) => e.stopPropagation()}>
        {stepData && (
          <div className="clara-overlay__bubble">
            <p className="clara-overlay__bubble-text">{stepData.text}</p>
            <div className="clara-overlay__dots">
              {steps.map((_, i) => (
                <span
                  key={i}
                  className={`clara-overlay__dot${i === currentStep ? ' clara-overlay__dot--active' : ''}`}
                />
              ))}
            </div>
          </div>
        )}

        <div className="clara-overlay__nav">
          <button
            className="clara-overlay__nav-btn clara-overlay__nav-btn--prev"
            onClick={onPrev}
            disabled={isFirst}
            aria-label="Paso anterior"
          >
            ‹ Anterior
          </button>
          <button
            className="clara-overlay__nav-btn clara-overlay__nav-btn--next"
            onClick={onNext}
            disabled={isLast}
            aria-label="Siguiente paso"
          >
            Siguiente ›
          </button>
        </div>
      </div>
    </div>
  )
}
