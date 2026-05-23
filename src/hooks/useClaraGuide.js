import { useState, useCallback } from 'react'

export function useClaraGuide() {
  const [isActive, setIsActive] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)
  const [steps, setSteps] = useState([])

  const activate = useCallback((stepsArray) => {
    setSteps(stepsArray)
    setIsActive(true)
    setCurrentStep(0)
  }, [])

  const deactivate = useCallback(() => {
    setIsActive(false)
    setCurrentStep(-1)
    setSteps([])
  }, [])

  const nextStep = useCallback(() => {
    setCurrentStep((prev) => {
      const max = steps.length - 1
      return prev < max ? prev + 1 : prev
    })
  }, [steps.length])

  const prevStep = useCallback(() => {
    setCurrentStep((prev) => (prev > 0 ? prev - 1 : prev))
  }, [])

  const isStepActive = useCallback(
    (stepId) => {
      if (!isActive || currentStep < 0 || currentStep >= steps.length) return false
      return steps[currentStep]?.id === stepId
    },
    [isActive, currentStep, steps]
  )

  return {
    isActive,
    currentStep,
    steps,
    activate,
    deactivate,
    nextStep,
    prevStep,
    isStepActive,
  }
}
