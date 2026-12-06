import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { AnswerId } from '../types.ts'
import type { RevealStage } from '../types/assessment.ts'
import {
  answerQuestion,
  clearAttempt,
  createAttempt,
  loadAttempt,
  moveTo,
  saveAttempt,
  type AttemptState,
} from '../utils/storage.ts'
import { CORE_SLOT_COUNT } from '../data/scoringConfig.ts'

interface QuizValue {
  attempt: AttemptState | null
  start: () => void
  select: (questionId: string, answerId: AnswerId) => void
  goTo: (index: number) => void
  finish: () => void
  setStage: (stage: RevealStage) => void
  markCeremonySeen: () => void
  retake: () => void
  replace: (next: AttemptState) => void
}

const QuizContext = createContext<QuizValue | null>(null)

export function QuizProvider({ children }: { children: ReactNode }) {
  const [attempt, setAttempt] = useState<AttemptState | null>(() => loadAttempt())

  useEffect(() => {
    if (!attempt) return
    saveAttempt(attempt)
    if (attempt.revealStage !== 'quiz' || attempt.index < CORE_SLOT_COUNT) return
    const ready = moveTo(attempt, attempt.index)
    const changed = ready.adaptive.some((slot, index) => slot?.id !== attempt.adaptive[index]?.id)
    if (changed || ready.index !== attempt.index) setAttempt(ready)
  }, [attempt])

  const value = useMemo<QuizValue>(
    () => ({
      attempt,
      start: () => setAttempt(createAttempt()),
      select: (questionId, answerId) => setAttempt((current) => (current ? answerQuestion(current, questionId, answerId) : current)),
      goTo: (index) => setAttempt((current) => (current ? moveTo(current, index) : current)),
      finish: () => setAttempt((current) => (current ? { ...current, revealStage: 'house-reveal', ceremonySeen: false } : current)),
      setStage: (stage) =>
        setAttempt((current) => {
          if (!current || current.revealStage === stage) return current
          return { ...current, revealStage: stage }
        }),
      markCeremonySeen: () =>
        setAttempt((current) => {
          if (!current || (current.ceremonySeen && current.revealStage === 'combined')) return current
          return { ...current, ceremonySeen: true, revealStage: 'combined' }
        }),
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
