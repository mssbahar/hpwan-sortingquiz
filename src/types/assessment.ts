import type { AnswerId, HouseId, Localized } from '../types.ts'

export const DIMENSIONS = [
  'core-values',
  'internal-motivation',
  'thinking-patterns',
  'personal-boundaries',
  'relationships',
  'responsibility',
  'pressure',
  'decision-making',
  'failure-recovery',
  'regret',
  'opportunity',
  'self-awareness',
  'curiosity',
  'aspiration',
  'personal-growth',
  'learning',
] as const

export type Dimension = (typeof DIMENSIONS)[number]

export const FORMATS = [
  'real-behaviour',
  'hidden-motivation',
  'regret',
  'internal-conflict',
  'personal-boundaries',
  'self-awareness',
  'natural-preference',
  'personal-meaning',
  'changing-mind',
  'decision-making',
  'responsibility',
  'pressure',
  'opportunity',
  'failure-recovery',
  'curiosity',
  'aspiration',
  'personal-growth',
  'learning',
] as const

export type QuestionFormat = (typeof FORMATS)[number]

export const CONTEXTS = [
  'friends',
  'family',
  'personal',
  'free-time',
  'learning',
  'social',
  'conversation',
  'decision',
  'goals',
  'change',
  'mistake',
  'criticism',
  'commitment',
  'boundary',
  'opportunity',
] as const

export type QuestionContext = (typeof CONTEXTS)[number]

export const TRAIT_TAGS = [
  'initiative',
  'personal-conviction',
  'moral-courage',
  'willingness-to-face-challenges',
  'curiosity',
  'independent-thinking',
  'originality',
  'critical-judgement',
  'commitment',
  'fairness',
  'patience',
  'dependability',
  'resourcefulness',
  'foresight',
  'determination',
  'adaptability',
] as const

export type TraitTag = (typeof TRAIT_TAGS)[number]

export const MBTI_AXES = ['EI', 'SN', 'TF', 'JP'] as const
export type MbtiAxis = (typeof MBTI_AXES)[number]

export type MbtiLetter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P' | 'X'
export type HouseScores = Record<HouseId, number>
export type Strength = 2 | 1 | -1 | -2
export type HybridWeight = 1 | -1

export interface AnswerBase {
  id: AnswerId
  text: Localized
  traitTags: readonly TraitTag[]
  evidenceId: string
  evidence: Localized
}

export interface HouseAnswer extends AnswerBase {
  houseScores: HouseScores
}

export interface HybridAnswer extends HouseAnswer {
  mbtiScore: HybridWeight
}

export interface MbtiAnswer extends AnswerBase {
  mbtiScore: Strength
}

export interface ComparisonAnswer extends AnswerBase {
  comparisonScore: Strength
}

interface QuestionBase {
  id: string
  dimension: Dimension
  format: QuestionFormat
  context: QuestionContext
  theme: string
  intent: string
  text: Localized
}

export interface HouseQuestion extends QuestionBase {
  type: 'house'
  answers: readonly [HouseAnswer, HouseAnswer, HouseAnswer, HouseAnswer]
}

export interface HybridQuestion extends QuestionBase {
  type: 'hybrid'
  axis: MbtiAxis
  pair: readonly [HouseId, HouseId]
  answers: readonly [HybridAnswer, HybridAnswer, HybridAnswer, HybridAnswer]
}

export interface MbtiQuestion extends QuestionBase {
  type: 'mbti'
  axis: MbtiAxis
  answers: readonly [MbtiAnswer, MbtiAnswer, MbtiAnswer, MbtiAnswer]
}

export interface ComparisonQuestion extends QuestionBase {
  type: 'comparison'
  pair: readonly [HouseId, HouseId]
  answers: readonly [ComparisonAnswer, ComparisonAnswer, ComparisonAnswer, ComparisonAnswer]
}

export type AssessmentQuestion = HouseQuestion | HybridQuestion | MbtiQuestion | ComparisonQuestion

export interface AuditNote {
  id: string
  intent: string
  rationale: string
  ambiguity: string
  desirability: string
  predictability: string
  edits: string
}

export type RevealStage = 'quiz' | 'house-reveal' | 'house' | 'mbti-reveal' | 'combined'

export interface AdaptiveSlot {
  id: string
  reason: string
}
