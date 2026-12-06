import { ASSESSMENT_FORMS, formById, questionById } from '../data/questionBank.ts'
import { ADAPTIVE_SLOT_COUNT, BANK_VERSION, CORE_SLOT_COUNT, SCHEMA_VERSION, SCORING_VERSION, TOTAL_SLOTS } from '../data/scoringConfig.ts'
import type { AdaptiveSlot, RevealStage } from '../types/assessment.ts'
import { chooseAdaptive } from './adaptiveEngine.ts'
import { hashString, mulberry32 } from './random.ts'
import { shuffle } from './shuffle.ts'

export const ATTEMPT_KEY = 'sorting-ceremony-attempt'
export const LANGUAGE_KEY = 'sorting-ceremony-language'

export interface AttemptState {
  schemaVersion: 5
  bankVersion: number
  scoringVersion: number
  seed: number
  formId: string
  coreOrder: string[]
  answerOrder: Record<string, string[]>
  selections: Record<string, string>
  index: number
  adaptive: [AdaptiveSlot | null, AdaptiveSlot | null, AdaptiveSlot | null, AdaptiveSlot | null]
  revealStage: RevealStage
  ceremonySeen: boolean
}

export function answerOrderFor(seed: number, questionId: string): string[] {
  const ids = questionById(questionId).options.map((option) => option.id)
  return shuffle(ids, mulberry32((seed ^ hashString(questionId)) >>> 0))
}

export function createAttempt(random: () => number = Math.random): AttemptState {
  const seed = Math.floor(random() * 0x7fffffff) || 1
  const rng = mulberry32(seed)
  const form = ASSESSMENT_FORMS[Math.floor(rng() * ASSESSMENT_FORMS.length)]
  const coreOrder = shuffle([...form.questionIds], rng)
  const answerOrder: Record<string, string[]> = {}
  for (const id of coreOrder) answerOrder[id] = answerOrderFor(seed, id)
  return {
    schemaVersion: SCHEMA_VERSION,
    bankVersion: BANK_VERSION,
    scoringVersion: SCORING_VERSION,
    seed,
    formId: form.id,
    coreOrder,
    answerOrder,
    selections: {},
    index: 0,
    adaptive: [null, null, null, null],
    revealStage: 'quiz',
    ceremonySeen: false,
  }
}

function rememberOrder(attempt: AttemptState, id: string): AttemptState {
  if (attempt.answerOrder[id]) return attempt
  return { ...attempt, answerOrder: { ...attempt.answerOrder, [id]: answerOrderFor(attempt.seed, id) } }
}

function emptyAdaptive(): AttemptState['adaptive'] {
  return [null, null, null, null]
}

export function ensureAdaptive(attempt: AttemptState, targetIndex: number): AttemptState {
  let next = attempt
  for (let slot = 0; slot < ADAPTIVE_SLOT_COUNT; slot += 1) {
    if (targetIndex < CORE_SLOT_COUNT + slot) break
    if (next.adaptive[slot]) continue
    const usedIds = [
      ...next.coreOrder,
      ...next.adaptive.slice(0, slot).flatMap((item) => (item ? [item.id] : [])),
    ]
    const choice = chooseAdaptive({
      selections: next.selections,
      usedIds,
      seed: next.seed,
      slot: slot as 0 | 1 | 2 | 3,
    })
    const adaptive = [...next.adaptive] as AttemptState['adaptive']
    adaptive[slot] = choice
    next = rememberOrder({ ...next, adaptive }, choice.id)
  }
  return next
}

export function answerQuestion(attempt: AttemptState, questionId: string, optionId: string): AttemptState {
  const selections = { ...attempt.selections, [questionId]: optionId }
  if (attempt.coreOrder.includes(questionId)) {
    for (const slot of attempt.adaptive) {
      if (slot) delete selections[slot.id]
    }
    return { ...attempt, selections, adaptive: emptyAdaptive() }
  }
  const slot = attempt.adaptive.findIndex((item) => item?.id === questionId)
  if (slot >= 0) {
    const adaptive = [...attempt.adaptive] as AttemptState['adaptive']
    for (let index = slot + 1; index < adaptive.length; index += 1) {
      const later = adaptive[index]
      if (later) delete selections[later.id]
      adaptive[index] = null
    }
    return { ...attempt, selections, adaptive }
  }
  return { ...attempt, selections }
}

export function moveTo(attempt: AttemptState, index: number): AttemptState {
  const bounded = Math.max(0, Math.min(index, TOTAL_SLOTS - 1))
  const ready = bounded >= CORE_SLOT_COUNT ? ensureAdaptive(attempt, bounded) : attempt
  return { ...ready, index: bounded }
}

export function slotIds(attempt: AttemptState): Array<string | null> {
  return [...attempt.coreOrder, ...attempt.adaptive.map((slot) => slot?.id ?? null)]
}

export function visibleSlots(attempt: AttemptState): string[] {
  return slotIds(attempt).filter((id): id is string => Boolean(id))
}

export function isComplete(attempt: AttemptState): boolean {
  const slots = slotIds(attempt)
  return slots.length === TOTAL_SLOTS && slots.every((id) => Boolean(id && attempt.selections[id]))
}

function validAttempt(value: unknown): value is AttemptState {
  if (!value || typeof value !== 'object') return false
  const attempt = value as AttemptState
  if (attempt.schemaVersion !== SCHEMA_VERSION || attempt.bankVersion !== BANK_VERSION || attempt.scoringVersion !== SCORING_VERSION) return false
  if (!Array.isArray(attempt.coreOrder) || attempt.coreOrder.length !== CORE_SLOT_COUNT) return false
  if (!attempt.formId || !ASSESSMENT_FORMS.some((form) => form.id === attempt.formId)) return false
  const form = formById(attempt.formId)
  if (attempt.coreOrder.some((id) => !form.questionIds.includes(id))) return false
  if (new Set(attempt.coreOrder).size !== CORE_SLOT_COUNT) return false
  if (!Array.isArray(attempt.adaptive) || attempt.adaptive.length !== ADAPTIVE_SLOT_COUNT) return false
  try {
    const seen = new Set(attempt.coreOrder)
    for (const id of attempt.coreOrder) questionById(id)
    for (const slot of attempt.adaptive) {
      if (!slot) continue
      if (seen.has(slot.id) || !slot.reason) return false
      questionById(slot.id)
      seen.add(slot.id)
    }
  } catch {
    return false
  }
  return attempt.revealStage === 'quiz' || attempt.revealStage === 'house-reveal' || attempt.revealStage === 'combined'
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
