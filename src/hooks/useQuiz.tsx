import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { AnswerId } from '../types.ts'
import type { RevealStage } from '../types/assessment.ts'
import {
  clearAttempt,
  createAttempt,
  ensureAdaptive,
  loadAttempt,
  saveAttempt,
  type AttemptState,
} from '../utils/storage.ts'

interface QuizValue {
  attempt: AttemptState | null
  start: () => void
  select: (questionId: string, answerId: AnswerId) => void
  goTo: (index: number) => void
  finish: () => void
  setStage: (stage: RevealStage) => void
  markCeremonySeen: () => void
  markMbtiCeremonySeen: () => void
  retake: () => void
  replace: (next: AttemptState) => void
}

const QuizContext = createContext<QuizValue | null>(null)

function withoutAdaptiveAnswers(attempt: AttemptState, slots: Array<AttemptState['adaptive'][number]>): AttemptState {
  const selections = { ...attempt.selections }
  for (const slot of slots) {
    if (slot) delete selections[slot.id]
  }
  return { ...attempt, selections }
}

export function QuizProvider({ children }: { children: ReactNode }) {
  const [attempt, setAttempt] = useState<AttemptState | null>(() => loadAttempt())

  useEffect(() => {
    if (!attempt) return
    saveAttempt(attempt)
    if (attempt.revealStage !== 'quiz' || attempt.index < 23) return
    const missing = !attempt.adaptive[0] || (attempt.index >= 24 && !attempt.adaptive[1])
    if (missing) setAttempt(ensureAdaptive(attempt, attempt.index))
  }, [attempt])

  const value = useMemo<QuizValue>(
    () => ({
      attempt,
      start: () => setAttempt(createAttempt()),
      select: (questionId, answerId) =>
        setAttempt((current) => {
          if (!current) return current
          const selections = { ...current.selections, [questionId]: answerId }
          if (current.coreOrder.includes(questionId)) {
            const cleared = withoutAdaptiveAnswers({ ...current, selections }, current.adaptive)
            return { ...cleared, adaptive: [null, null] }
          }
          if (current.adaptive[0]?.id === questionId) {
            const cleared = withoutAdaptiveAnswers({ ...current, selections }, [current.adaptive[1]])
            return { ...cleared, adaptive: [current.adaptive[0], null] }
          }
          return { ...current, selections }
        }),
      goTo: (index) =>
        setAttempt((current) => {
          if (!current) return current
          const bounded = Math.max(0, Math.min(index, 24))
          const ready = bounded >= 23 ? ensureAdaptive(current, bounded) : current
          return { ...ready, index: bounded }
        }),
      finish: () =>
        setAttempt((current) => (current ? { ...current, revealStage: 'house-reveal', ceremonySeen: false } : current)),
      setStage: (stage) =>
        setAttempt((current) => {
          if (!current || current.revealStage === stage) return current
          return { ...current, revealStage: stage }
        }),
      markCeremonySeen: () =>
        setAttempt((current) => {
          if (!current || (current.ceremonySeen && current.mbtiCeremonySeen && current.revealStage === 'combined')) return current
          return { ...current, ceremonySeen: true, mbtiCeremonySeen: true, revealStage: 'combined' }
        }),
      markMbtiCeremonySeen: () => setAttempt((current) => (current ? { ...current, mbtiCeremonySeen: true } : current)),
      retake: () => {
        clearAttempt()
        setAttempt(null)
      },
      replace: (next: AttemptState) => setAttempt(next),
    }),
    [attempt],
  )

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>
}

export function useQuiz(): QuizValue {
  const value = useContext(QuizContext)
  if (!value) throw new Error('useQuiz must be used within QuizProvider')
  return value
}
