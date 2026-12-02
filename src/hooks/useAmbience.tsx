import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

const MUTE_KEY = 'sorting-ceremony-muted'

interface AmbienceValue {
  muted: boolean
  toggle: () => void
  chime: (kind: 'select' | 'reveal') => void
}

const AmbienceContext = createContext<AmbienceValue | null>(null)

function reducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function AmbienceProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(() => localStorage.getItem(MUTE_KEY) === '1')
  const contextRef = useRef<AudioContext | null>(null)
  const musicRef = useRef<HTMLAudioElement | null>(null)
  const mutedRef = useRef(muted)
  mutedRef.current = muted

  useEffect(() => {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0')
    const music = musicRef.current
    if (!music) return
    if (muted) music.pause()
  }, [muted])

  useEffect(() => {
    const music = new Audio('/audio/ambience.mp3')
    music.loop = true
    music.volume = 0.55
    musicRef.current = music

    const start = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Element && target.closest('.icon-button')) return
      if (mutedRef.current) return
      if (!contextRef.current) contextRef.current = new AudioContext()
      void music.play().catch(() => undefined)
    }

    window.addEventListener('pointerdown', start)
    return () => window.removeEventListener('pointerdown', start)
  }, [])

  const value = useMemo<AmbienceValue>(
    () => ({
      muted,
      toggle: () => {
        const next = !mutedRef.current
        mutedRef.current = next
        setMuted(next)
        const music = musicRef.current
        if (!music) return
        if (next) music.pause()
        else void music.play().catch(() => undefined)
      },
      chime: (kind) => {
        const context = contextRef.current
        if (!context || mutedRef.current) return
        const now = context.currentTime
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        const soft = reducedMotion()
        oscillator.type = 'triangle'
        oscillator.frequency.value = kind === 'reveal' ? 392 : 523
        gain.gain.setValueAtTime(0.0001, now)
        gain.gain.exponentialRampToValueAtTime(soft ? 0.02 : 0.05, now + 0.03)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + (kind === 'reveal' ? 1.1 : 0.45))
        oscillator.connect(gain)
        gain.connect(context.destination)
        oscillator.start(now)
        oscillator.stop(now + 1.2)
      },
    }),
    [muted],
  )

  return <AmbienceContext.Provider value={value}>{children}</AmbienceContext.Provider>
}

export function useAmbience(): AmbienceValue {
  const value = useContext(AmbienceContext)
  if (!value) throw new Error('useAmbience must be used within AmbienceProvider')
  return value
}
