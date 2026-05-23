import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useClaraGuide } from '../hooks/useClaraGuide'

const sampleSteps = [
  { id: 'step-a', text: 'Texto A' },
  { id: 'step-b', text: 'Texto B' },
  { id: 'step-c', text: 'Texto C' },
]

describe('useClaraGuide', () => {
  it('starts inactive with no steps', () => {
    const { result } = renderHook(() => useClaraGuide())
    expect(result.current.isActive).toBe(false)
    expect(result.current.currentStep).toBe(-1)
    expect(result.current.steps).toHaveLength(0)
  })

  it('activate() sets isActive=true and currentStep=0', () => {
    const { result } = renderHook(() => useClaraGuide())
    act(() => result.current.activate(sampleSteps))
    expect(result.current.isActive).toBe(true)
    expect(result.current.currentStep).toBe(0)
    expect(result.current.steps).toHaveLength(3)
  })

  it('nextStep() advances currentStep', () => {
    const { result } = renderHook(() => useClaraGuide())
    act(() => result.current.activate(sampleSteps))
    act(() => result.current.nextStep())
    expect(result.current.currentStep).toBe(1)
  })

  it('nextStep() does not exceed last step', () => {
    const { result } = renderHook(() => useClaraGuide())
    act(() => result.current.activate(sampleSteps))
    act(() => result.current.nextStep())
    act(() => result.current.nextStep())
    act(() => result.current.nextStep()) // would be 3 but max is 2
    expect(result.current.currentStep).toBe(2)
  })

  it('prevStep() does not go below 0', () => {
    const { result } = renderHook(() => useClaraGuide())
    act(() => result.current.activate(sampleSteps))
    act(() => result.current.prevStep()) // already at 0
    expect(result.current.currentStep).toBe(0)
  })

  it('prevStep() goes back from step 2 to step 1', () => {
    const { result } = renderHook(() => useClaraGuide())
    act(() => result.current.activate(sampleSteps))
    act(() => result.current.nextStep())
    act(() => result.current.nextStep())
    act(() => result.current.prevStep())
    expect(result.current.currentStep).toBe(1)
  })

  it('deactivate() resets all state', () => {
    const { result } = renderHook(() => useClaraGuide())
    act(() => result.current.activate(sampleSteps))
    act(() => result.current.deactivate())
    expect(result.current.isActive).toBe(false)
    expect(result.current.currentStep).toBe(-1)
    expect(result.current.steps).toHaveLength(0)
  })

  it('isStepActive() returns true for the active step id', () => {
    const { result } = renderHook(() => useClaraGuide())
    act(() => result.current.activate(sampleSteps))
    expect(result.current.isStepActive('step-a')).toBe(true)
    expect(result.current.isStepActive('step-b')).toBe(false)
  })

  it('isStepActive() returns false when inactive', () => {
    const { result } = renderHook(() => useClaraGuide())
    expect(result.current.isStepActive('step-a')).toBe(false)
  })
})
