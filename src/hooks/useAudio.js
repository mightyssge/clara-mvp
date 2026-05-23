import { useState, useEffect, useRef, useCallback } from 'react'

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false)
  const voiceRef = useRef(null)
  const utteranceRef = useRef(null)

  useEffect(() => {
    const loadVoice = () => {
      const voices = window.speechSynthesis.getVoices()
      if (voices.length === 0) return

      const preferred = ['es-PE', 'es-MX', 'es-ES', 'es']
      let selected = null

      for (const lang of preferred) {
        selected = voices.find((v) => v.lang === lang)
        if (selected) break
      }

      if (!selected) {
        selected = voices.find((v) => v.lang.startsWith('es'))
      }

      voiceRef.current = selected || null
    }

    loadVoice()

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoice
    }

    return () => {
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = null
      }
    }
  }, [])

  const speak = useCallback((text) => {
    if (!text) return
    window.speechSynthesis.cancel()

    const utterance = new window.SpeechSynthesisUtterance(text)
    utterance.rate = 0.85
    utterance.pitch = 1.0
    utterance.volume = 1.0

    if (voiceRef.current) {
      utterance.voice = voiceRef.current
    }

    utterance.onstart = () => setIsPlaying(true)
    utterance.onend = () => setIsPlaying(false)
    utterance.onerror = () => setIsPlaying(false)

    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }, [])

  const stop = useCallback(() => {
    window.speechSynthesis.cancel()
    setIsPlaying(false)
  }, [])

  return { speak, stop, isPlaying }
}
