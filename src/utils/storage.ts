import { ASSESSMENT_FORMS, formById } from '../data/assessmentForms.ts'
import { questionById } from '../data/questionBank.ts'
import type { AnswerId } from '../types.ts'
import type { AdaptiveSlot, RevealStage } from '../types/assessment.ts'
import { chooseAdaptive } from './adaptiveEngine.ts'
import { hashString, mulberry32 } from './random.ts'
import { shuffle } from './shuffle.ts'

export const ATTEMPT_KEY = 'sorting-ceremony-attempt'
export const LANGUAGE_KEY = 'sorting-ceremony-language'
const ANSWERS: AnswerId[] = ['A', 'B', 'C', 'D']

export interface AttemptState {
  schemaVersion: 4
  seed: number
  formId: string
  coreOrder: string[]
  answerOrder: Record<string, AnswerId[]>
  selections: Record<string, AnswerId>
  index: number
  adaptive: [AdaptiveSlot | null, AdaptiveSlot | null]
  revealStage: RevealStage
  ceremonySeen: boolean
  mbtiCeremonySeen: boolean
}

export function answerOrderFor(seed: number, questionId: string): AnswerId[] {
  return shuffle(ANSWERS, mulberry32((seed ^ hashString(questionId)) >>> 0))
}

export function createAttempt(random: () => number = Math.random): AttemptState {
  const seed = Math.floor(random() * 0x7fffffff) || 1
  const rng = mulberry32(seed)
  const form = ASSESSMENT_FORMS[Math.floor(rng() * ASSESSMENT_FORMS.length)]
  const coreOrder = shuffle(form.questionIds, rng)
  const answerOrder: Record<string, AnswerId[]> = {}
  for (const id of coreOrder) answerOrder[id] = answerOrderFor(seed, id)
  return {
    schemaVersion: 4,
    seed,
    formId: form.id,
    coreOrder,
    answerOrder,
    selections: {},
    index: 0,
    adaptive: [null, null],
    revealStage: 'quiz',
    ceremonySeen: false,
    mbtiCeremonySeen: false,
  }
}

function rememberOrder(attempt: AttemptState, id: string): AttemptState {
  if (attempt.answerOrder[id]) return attempt
  return { ...attempt, answerOrder: { ...attempt.answerOrder, [id]: answerOrderFor(attempt.seed, id) } }
}

export function ensureAdaptive(attempt: AttemptState, targetIndex: number): AttemptState {
  let next = attempt
  if (targetIndex >= 23 && !next.adaptive[0]) {
    const choice = chooseAdaptive({
      selections: next.selections,
      usedIds: next.coreOrder,
      seed: next.seed,
      slot: 0,
    })
    next = rememberOrder({ ...next, adaptive: [choice, null] }, choice.id)
  }
  if (targetIndex >= 24 && next.adaptive[0] && !next.adaptive[1]) {
    const choice = chooseAdaptive({
      selections: next.selections,
      usedIds: [...next.coreOrder, next.adaptive[0].id],
      seed: next.seed,
      slot: 1,
    })
    next = rememberOrder({ ...next, adaptive: [next.adaptive[0], choice] }, choice.id)
  }
  return next
}

export function slotIds(attempt: AttemptState): Array<string | null> {
  return [...attempt.coreOrder, attempt.adaptive[0]?.id ?? null, attempt.adaptive[1]?.id ?? null]
}

export function visibleSlots(attempt: AttemptState): string[] {
  const slots = [...attempt.coreOrder]
  if (attempt.adaptive[0]) slots.push(attempt.adaptive[0].id)
  if (attempt.adaptive[1]) slots.push(attempt.adaptive[1].id)
  return slots
}

export function isComplete(attempt: AttemptState): boolean {
  const slots = visibleSlots(attempt)
  return slots.length === 25 && slots.every((id) => Boolean(attempt.selections[id]))
}

function validAttempt(value: unknown): value is AttemptState {
  if (!value || typeof value !== 'object') return false
  const attempt = value as AttemptState
  if (attempt.schemaVersion !== 4 || !Array.isArray(attempt.coreOrder) || attempt.coreOrder.length !== 23) return false
  if (!attempt.formId || !ASSESSMENT_FORMS.some((form) => form.id === attempt.formId)) return false
  const form = formById(attempt.formId)
  if (attempt.coreOrder.some((id) => !form.questionIds.includes(id))) return false
  try {
    for (const id of attempt.coreOrder) questionById(id)
    for (const slot of attempt.adaptive ?? []) {
      if (slot) questionById(slot.id)
    }
  } catch {
    return false
  }
  return attempt.revealStage === 'quiz' || attempt.revealStage === 'house-reveal' || attempt.revealStage === 'house' || attempt.revealStage === 'mbti-reveal' || attempt.revealStage === 'combined'
}

export function saveAttempt(attempt: AttemptState): void {
  sessionStorage.setItem(ATTEMPT_KEY, JSON.stringify(attempt))
}

export function loadAttempt(): AttemptState | null {
  const raw = sessionStorage.getItem(ATTEMPT_KEY)
  if (!raw) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    return validAttempt(parsed) ? parsed : null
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
