import { useState, useEffect, useRef, useCallback } from 'react'

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false)
  const voiceRef = useRef(null)
  const audioRef = useRef(null)

  // Load best available Spanish voice (fallback only)
  useEffect(() => {
    const loadVoice = () => {
      const voices = window.speechSynthesis?.getVoices() ?? []
      if (voices.length === 0) return
      const preferred = ['es-PE', 'es-MX', 'es-ES', 'es']
      let selected = null
      for (const lang of preferred) {
        selected = voices.find((v) => v.lang === lang)
        if (selected) break
      }
      if (!selected) selected = voices.find((v) => v.lang.startsWith('es'))
      voiceRef.current = selected || null
    }
    loadVoice()
    if (window.speechSynthesis?.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoice
    }
    return () => {
      if (window.speechSynthesis?.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = null
      }
    }
  }, [])

  const speak = useCallback((text, audioFile) => {
    if (!text && !audioFile) return

    // Stop anything currently playing
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    window.speechSynthesis?.cancel()

    if (audioFile) {
      // Use pre-generated MP3 (high quality, Camila es-PE)
      const audio = new Audio(audioFile)
      audioRef.current = audio
      audio.onplay = () => setIsPlaying(true)
      audio.onended = () => setIsPlaying(false)
      audio.onerror = () => {
        // MP3 failed — fall back to Web Speech API
        setIsPlaying(false)
        if (text) speakFallback(text)
      }
      audio.play().catch(() => speakFallback(text))
    } else {
      speakFallback(text)
    }
  }, [])

  const speakFallback = (text) => {
    if (!text || !window.speechSynthesis) return
    const utterance = new window.SpeechSynthesisUtterance(text)
    utterance.rate = 0.85
    utterance.pitch = 1.0
    utterance.volume = 1.0
    if (voiceRef.current) utterance.voice = voiceRef.current
    utterance.onstart = () => setIsPlaying(true)
    utterance.onend = () => setIsPlaying(false)
    utterance.onerror = () => setIsPlaying(false)
    window.speechSynthesis.speak(utterance)
  }

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    window.speechSynthesis?.cancel()
    setIsPlaying(false)
  }, [])

  return { speak, stop, isPlaying }
}
