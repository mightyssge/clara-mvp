import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useAudio } from '../hooks/useAudio'

const mockSpeak = vi.fn()
const mockCancel = vi.fn()
const mockGetVoices = vi.fn(() => [
  { lang: 'es-US', name: 'Spanish US' },
  { lang: 'es-PE', name: 'Spanish Peru' },
  { lang: 'es-MX', name: 'Spanish Mexico' },
])

const mockSpeechSynthesis = {
  speak: mockSpeak,
  cancel: mockCancel,
  getVoices: mockGetVoices,
  onvoiceschanged: null,
}

beforeEach(() => {
  vi.clearAllMocks()
  Object.defineProperty(window, 'speechSynthesis', {
    value: mockSpeechSynthesis,
    writable: true,
    configurable: true,
  })
  global.SpeechSynthesisUtterance = vi.fn(function (text) {
    this.text = text
    this.rate = 1.0
    this.pitch = 1.0
    this.volume = 1.0
    this.voice = null
    this.onstart = null
    this.onend = null
    this.onerror = null
  })
})

describe('useAudio', () => {
  it('starts with isPlaying false', () => {
    const { result } = renderHook(() => useAudio())
    expect(result.current.isPlaying).toBe(false)
  })

  it('speak() calls speechSynthesis.cancel() before speaking', () => {
    const { result } = renderHook(() => useAudio())
    act(() => result.current.speak('Hola'))
    expect(mockCancel).toHaveBeenCalled()
    expect(mockSpeak).toHaveBeenCalled()
  })

  it('speak() creates utterance with rate 0.85', () => {
    const { result } = renderHook(() => useAudio())
    act(() => result.current.speak('Hola'))
    const utteranceInstance = global.SpeechSynthesisUtterance.mock.instances[0]
    expect(utteranceInstance.rate).toBe(0.85)
  })

  it('speak() prefers es-PE voice over other Spanish voices', () => {
    const { result } = renderHook(() => useAudio())
    // Trigger onvoiceschanged to ensure voice is loaded (simulates browser voice load event)
    act(() => {
      if (window.speechSynthesis.onvoiceschanged) {
        window.speechSynthesis.onvoiceschanged()
      }
    })
    act(() => result.current.speak('Hola'))
    const utteranceInstance = global.SpeechSynthesisUtterance.mock.instances[0]
    expect(utteranceInstance.voice?.lang).toBe('es-PE')
  })

  it('stop() calls speechSynthesis.cancel()', () => {
    const { result } = renderHook(() => useAudio())
    act(() => result.current.stop())
    expect(mockCancel).toHaveBeenCalled()
  })

  it('speak() does nothing when text is empty', () => {
    const { result } = renderHook(() => useAudio())
    act(() => result.current.speak(''))
    expect(mockSpeak).not.toHaveBeenCalled()
  })
})
