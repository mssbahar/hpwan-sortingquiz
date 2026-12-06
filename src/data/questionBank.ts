import rawJson from './v5/sorting-v5-questions.json'
import { BANK_VERSION } from './scoringConfig.ts'
import { HOUSE_IDS, type HouseId } from '../types.ts'
import type { AssessmentForm, V5Question } from '../types/assessment.ts'

interface RawBank {
  version: number
  candidateForms: { id: string; coreQuestionIds: string[] }[]
  expressionDefinitions: Record<string, string>
  questions: V5Question[]
}

const raw = rawJson as unknown as RawBank

export const EXPRESSION_DEFINITIONS: Readonly<Record<string, string>> = raw.expressionDefinitions

export const QUESTIONS: readonly V5Question[] = raw.questions

const byId = new Map<string, V5Question>(QUESTIONS.map((question) => [question.id, question]))

export function questionById(id: string): V5Question {
  const question = byId.get(id)
  if (!question) throw new Error(`Unknown question ${id}`)
  return question
}

export const HOUSE_QUESTIONS = QUESTIONS.filter((question) => question.kind === 'house')
export const EXPRESSION_QUESTIONS = QUESTIONS.filter((question) => question.kind === 'expression')
export const COMPARISON_QUESTIONS = QUESTIONS.filter((question) => question.kind === 'comparison')

export const ASSESSMENT_FORMS: readonly AssessmentForm[] = raw.candidateForms.map((form) => ({
  id: form.id,
  questionIds: form.coreQuestionIds,
}))

export function formById(id: string): AssessmentForm {
  const form = ASSESSMENT_FORMS.find((item) => item.id === id)
  if (!form) throw new Error(`Unknown form ${id}`)
  return form
}

export const EXPRESSION_TRAIT_FAMILY: Readonly<Record<string, string>> = {
  'expression.coordinates': 'role-and-influence',
  'expression.independent': 'role-and-influence',
  'expression.supports': 'role-and-influence',
  'expression.shared': 'role-and-influence',
  'expression.direct': 'communication',
  'expression.reflective': 'communication',
  'expression.listens': 'communication',
  'expression.discussion': 'communication',
  'expression.options': 'problem-approach',
  'expression.prepares': 'problem-approach',
  'expression.tries': 'problem-approach',
  'expression.evidence': 'problem-approach',
  'expression.persists': 'response-to-obstacles',
  'expression.adapts': 'response-to-obstacles',
  'expression.seeksHelp': 'response-to-obstacles',
  'expression.reassesses': 'response-to-obstacles',
  'expression.protects': 'boundaries-and-priorities',
  'expression.honours': 'boundaries-and-priorities',
  'expression.negotiates': 'boundaries-and-priorities',
  'expression.balances': 'boundaries-and-priorities',
}

const CORE_DIMENSIONS = [
  'core-values',
  'personal-motivation',
  'everyday-behaviour',
  'internal-conflicts',
  'pressure-failure',
  'reflection-growth',
] as const

export function houseOfTrait(traitId: string): HouseId | null {
  const match = traitId.match(/^value\.([GRHS])\./)
  if (!match) return null
  return match[1] as HouseId
}

export function expressionTrait(option: V5Question['options'][number]): string | null {
  return option.evidence.find((item) => item.traitId.startsWith('expression.'))?.traitId ?? null
}

function assertBank(): void {
  if (raw.version !== BANK_VERSION) throw new Error(`Bank version ${raw.version} is not ${BANK_VERSION}`)
  if (QUESTIONS.length !== 144) throw new Error(`Expected 144 questions, found ${QUESTIONS.length}`)
  if (byId.size !== 144) throw new Error('Duplicate question IDs')
  if (HOUSE_QUESTIONS.length !== 96 || EXPRESSION_QUESTIONS.length !== 24 || COMPARISON_QUESTIONS.length !== 24) {
    throw new Error('Unexpected question kind counts')
  }
  if (ASSESSMENT_FORMS.length !== 7) throw new Error('Expected seven forms')
  const optionIds = new Set<string>()
  for (const question of QUESTIONS) {
    if (question.options.length !== 4) throw new Error(`${question.id} does not have four options`)
    const totals = { G: 0, R: 0, H: 0, S: 0 }
    for (const option of question.options) {
      if (optionIds.has(option.id)) throw new Error(`Duplicate option ${option.id}`)
      optionIds.add(option.id)
      if (!option.text.en.trim() || !option.text.ms.trim()) throw new Error(`Empty text ${option.id}`)
      for (const house of HOUSE_IDS) totals[house] += option.house[house]
      if (question.kind !== 'house' && HOUSE_IDS.some((house) => option.house[house] !== 0)) {
        throw new Error(`${option.id} awards House points`)
      }
    }
    if (question.kind === 'house' && HOUSE_IDS.some((house) => totals[house] !== 4)) {
      throw new Error(`${question.id} is not balanced`)
    }
    if (question.kind === 'comparison') {
      const signs = question.options.map((option) => option.comparison).sort((a, b) => (a ?? 0) - (b ?? 0))
      if (signs.join(',') !== '-2,-1,1,2') throw new Error(`${question.id} comparison signs`)
      if (!question.pair || question.pair.length !== 2) throw new Error(`${question.id} missing pair`)
    }
  }
  if (optionIds.size !== 576) throw new Error(`Expected 576 options, found ${optionIds.size}`)
  for (const form of ASSESSMENT_FORMS) {
    if (form.questionIds.length !== 21) throw new Error(`${form.id} length`)
    if (new Set(form.questionIds).size !== 21) throw new Error(`${form.id} repeats an id`)
    const counts = new Map<string, number>()
    for (const id of form.questionIds) {
      const question = questionById(id)
      counts.set(question.dimension, (counts.get(question.dimension) ?? 0) + 1)
    }
    const expected: Record<string, number> = {
      'core-values': 3,
      'personal-motivation': 3,
      'everyday-behaviour': 3,
      'internal-conflicts': 3,
      'pressure-failure': 2,
      'reflection-growth': 2,
      'role-and-influence': 1,
      communication: 1,
      'problem-approach': 1,
      'response-to-obstacles': 1,
      'boundaries-and-priorities': 1,
    }
    for (const [dimension, count] of Object.entries(expected)) {
      if (counts.get(dimension) !== count) throw new Error(`${form.id} dimension ${dimension}`)
    }
    const general = form.questionIds.map((id) => questionById(id)).filter((question) => question.kind === 'house')
    if (general.length !== 16) throw new Error(`${form.id} general count`)
    const contexts = new Map<string, number>()
    for (const question of general) contexts.set(question.context, (contexts.get(question.context) ?? 0) + 1)
    if (contexts.size < 3) throw new Error(`${form.id} contexts`)
    for (const count of contexts.values()) {
      if (count > 4) throw new Error(`${form.id} context cap`)
    }
    for (const dimension of CORE_DIMENSIONS) {
      if (!counts.has(dimension)) throw new Error(`${form.id} missing ${dimension}`)
    }
  }
}

assertBank()
