import { COMPARISON_DRAFTS } from './comparisonBank.ts'
import { HOUSE_DRAFTS_A } from './houseBank1.ts'
import { HOUSE_DRAFTS_B } from './houseBank2.ts'
import { HYBRID_EI } from './hybridEi.ts'
import { HYBRID_JP } from './hybridJp.ts'
import { HYBRID_SN } from './hybridSn.ts'
import { HYBRID_TF } from './hybridTf.ts'
import { MBTI_DRAFTS } from './mbtiBank.ts'
import { auditFrom, makeComparison, makeHouse, makeHybrid, makeMbti, type QuestionDraft } from './questionFactory.ts'
import type { AssessmentQuestion, AuditNote, HybridQuestion, MbtiAxis } from '../types/assessment.ts'

function asDrafts(items: readonly QuestionDraft[]): QuestionDraft[] {
  return [...items]
}

export const HOUSE_QUESTIONS = asDrafts([...HOUSE_DRAFTS_A, ...HOUSE_DRAFTS_B]).map((draft) => makeHouse(draft))
export const HYBRID_QUESTIONS = asDrafts([...HYBRID_EI, ...HYBRID_SN, ...HYBRID_TF, ...HYBRID_JP]).map((draft) => makeHybrid(draft))
export const MBTI_QUESTIONS = asDrafts(MBTI_DRAFTS).map((draft) => makeMbti(draft))
export const COMPARISON_QUESTIONS = asDrafts(COMPARISON_DRAFTS).map((draft) => makeComparison(draft))

export const ALL_QUESTIONS: readonly AssessmentQuestion[] = [
  ...HOUSE_QUESTIONS,
  ...HYBRID_QUESTIONS,
  ...MBTI_QUESTIONS,
  ...COMPARISON_QUESTIONS,
]

export const QUESTION_BY_ID = new Map(ALL_QUESTIONS.map((question) => [question.id, question]))

export function questionById(id: string): AssessmentQuestion {
  const question = QUESTION_BY_ID.get(id)
  if (!question) throw new Error(`Unknown question ${id}`)
  return question
}

export const AUDIT_NOTES: readonly AuditNote[] = [
  ...asDrafts([...HOUSE_DRAFTS_A, ...HOUSE_DRAFTS_B]),
  ...asDrafts([...HYBRID_EI, ...HYBRID_SN, ...HYBRID_TF, ...HYBRID_JP]),
  ...asDrafts(MBTI_DRAFTS),
  ...asDrafts(COMPARISON_DRAFTS),
].map((draft) => auditFrom(draft))

export function hybridsFor(axis: MbtiAxis, pair: string): HybridQuestion[] {
  return HYBRID_QUESTIONS.filter((question) => question.axis === axis && question.pair.join('') === pair)
}
