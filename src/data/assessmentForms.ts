import type { Dimension, MbtiAxis } from '../types/assessment.ts'
import { HOUSE_QUESTIONS, hybridsFor, MBTI_QUESTIONS } from './questionBank.ts'

const PAIRS = ['GR', 'GH', 'GS', 'RH', 'RS', 'HS'] as const

const FORM_INDEXES: Array<Record<MbtiAxis, readonly number[]>> = [
  { EI: [0, 1, 2], SN: [3, 4, 5], TF: [6, 3, 8], JP: [7, 10, 11] },
  { EI: [6, 7, 8], SN: [9, 10, 11], TF: [0, 9, 2], JP: [1, 4, 5] },
  { EI: [12, 13, 14], SN: [3, 4, 5], TF: [6, 9, 14], JP: [7, 10, 11] },
  { EI: [3, 4, 5], SN: [0, 1, 2], TF: [7, 5, 10], JP: [6, 3, 8] },
  { EI: [9, 10, 11], SN: [6, 7, 8], TF: [1, 11, 4], JP: [0, 9, 2] },
  { EI: [3, 4, 5], SN: [12, 13, 14], TF: [9, 10, 11], JP: [12, 13, 14] },
  { EI: [0, 1, 2], SN: [3, 4, 5], TF: [12, 13, 8], JP: [10, 11, 3] },
]

const FORM_DIMENSIONS: Dimension[][] = [
  ['core-values', 'internal-motivation', 'personal-boundaries', 'responsibility', 'regret', 'aspiration', 'curiosity'],
  ['thinking-patterns', 'relationships', 'pressure', 'decision-making', 'failure-recovery', 'opportunity', 'personal-growth'],
  ['core-values', 'thinking-patterns', 'relationships', 'regret', 'opportunity', 'curiosity', 'personal-growth'],
  ['internal-motivation', 'personal-boundaries', 'pressure', 'decision-making', 'failure-recovery', 'aspiration', 'self-awareness'],
  ['core-values', 'relationships', 'decision-making', 'failure-recovery', 'aspiration', 'curiosity', 'personal-boundaries'],
  ['internal-motivation', 'thinking-patterns', 'responsibility', 'pressure', 'regret', 'opportunity', 'personal-growth'],
  ['self-awareness', 'responsibility', 'decision-making', 'failure-recovery', 'opportunity', 'aspiration', 'thinking-patterns'],
]

function hybridId(axis: MbtiAxis, index: number): string {
  const pair = PAIRS[index % PAIRS.length]
  const copy = Math.floor(index / PAIRS.length)
  const question = hybridsFor(axis, pair)[copy]
  if (!question) throw new Error(`Missing ${axis} ${pair} copy ${copy}`)
  return question.id
}

function houseId(dimension: Dimension, formIndex: number): string {
  const pool = HOUSE_QUESTIONS.filter((question) => question.dimension === dimension)
  const question = pool[formIndex % pool.length]
  if (!question) throw new Error(`Missing house question for ${dimension}`)
  return question.id
}

function mbtiId(axis: MbtiAxis, formIndex: number): string {
  const pool = MBTI_QUESTIONS.filter((question) => question.axis === axis)
  const question = pool[formIndex % pool.length]
  if (!question) throw new Error(`Missing MBTI question for ${axis}`)
  return question.id
}

export interface AssessmentForm {
  id: string
  houseIds: string[]
  hybridIds: string[]
  mbtiIds: string[]
  questionIds: string[]
}

export const ASSESSMENT_FORMS: readonly AssessmentForm[] = FORM_INDEXES.map((indexes, formIndex) => {
  const houseIds = FORM_DIMENSIONS[formIndex].map((dimension) => houseId(dimension, formIndex))
  const hybridIds = (['EI', 'SN', 'TF', 'JP'] as const).flatMap((axis) => indexes[axis].map((index) => hybridId(axis, index)))
  const mbtiIds = (['EI', 'SN', 'TF', 'JP'] as const).map((axis) => mbtiId(axis, formIndex))
  const questionIds = [...houseIds, ...hybridIds, ...mbtiIds]
  return {
    id: `form-${formIndex + 1}`,
    houseIds,
    hybridIds,
    mbtiIds,
    questionIds,
  }
})

export function formById(id: string): AssessmentForm {
  const form = ASSESSMENT_FORMS.find((item) => item.id === id)
  if (!form) throw new Error(`Unknown form ${id}`)
  return form
}
