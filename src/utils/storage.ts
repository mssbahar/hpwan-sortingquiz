import { shuffle } from './shuffle.ts'
import { QUESTIONS } from '../data/questions.ts'
import type { AnswerId } from '../types.ts'

export const ATTEMPT_KEY = 'sorting-ceremony-attempt'
export const LANGUAGE_KEY = 'sorting-ceremony-language'

export interface AttemptState {
  questionOrder: string[]
  answerOrder: Record<string, AnswerId[]>
  selections: Record<string, AnswerId>
  index: number
  phase: 'quiz' | 'result'
  ceremonySeen: boolean
}

export function createAttempt(random: () => number = Math.random): AttemptState {
  const questionOrder = shuffle(QUESTIONS.map((question) => question.id), random)
  const answerOrder: Record<string, AnswerId[]> = {}
  for (const question of QUESTIONS) {
    answerOrder[question.id] = shuffle(question.answers.map((answer) => answer.id), random)
  }
  return {
    questionOrder,
    answerOrder,
    selections: {},
    index: 0,
    phase: 'quiz',
    ceremonySeen: false,
  }
}

export function saveAttempt(attempt: AttemptState): void {
  sessionStorage.setItem(ATTEMPT_KEY, JSON.stringify(attempt))
}

export function loadAttempt(): AttemptState | null {
  const raw = sessionStorage.getItem(ATTEMPT_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as AttemptState
    if (!Array.isArray(parsed.questionOrder) || parsed.questionOrder.length !== QUESTIONS.length) return null
    return parsed
  } catch {
    return null
  }
}

export function clearAttempt(): void {
  sessionStorage.removeItem(ATTEMPT_KEY)
}

export function saveLanguage(language: 'en' | 'ms'): void {
  sessionStorage.setItem(LANGUAGE_KEY, language)
}

export function loadLanguage(): 'en' | 'ms' {
  return sessionStorage.getItem(LANGUAGE_KEY) === 'ms' ? 'ms' : 'en'
}
