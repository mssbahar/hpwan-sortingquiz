import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createAttempt, loadAttempt, saveAttempt, clearAttempt, type AttemptState } from '../utils/storage.ts'
import type { AnswerId } from '../types.ts'

interface QuizValue {
  attempt: AttemptState | null
  start: () => void
  select: (questionId: string, answerId: AnswerId) => void
  goTo: (index: number) => void
  finish: () => void
  markCeremonySeen: () => void
  retake: () => void
}

const QuizContext = createContext<QuizValue | null>(null)

export function QuizProvider({ children }: { children: ReactNode }) {
  const [attempt, setAttempt] = useState<AttemptState | null>(() => loadAttempt())

  useEffect(() => {
    if (attempt) saveAttempt(attempt)
  }, [attempt])

  const value = useMemo<QuizValue>(
    () => ({
      attempt,
      start: () => setAttempt(createAttempt()),
      select: (questionId, answerId) =>
        setAttempt((current) =>
          current ? { ...current, selections: { ...current.selections, [questionId]: answerId } } : current,
        ),
      goTo: (index) =>
        setAttempt((current) =>
          current ? { ...current, index: Math.max(0, Math.min(index, current.questionOrder.length - 1)) } : current,
        ),
      finish: () => setAttempt((current) => (current ? { ...current, phase: 'result', ceremonySeen: false } : current)),
      markCeremonySeen: () => setAttempt((current) => (current ? { ...current, ceremonySeen: true } : current)),
      retake: () => {
        clearAttempt()
        setAttempt(null)
      },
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
