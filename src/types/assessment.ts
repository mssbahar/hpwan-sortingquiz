import type { HouseId, Localized } from '../types.ts'

export type ItemKind = 'house' | 'expression' | 'comparison'
export type EvidencePolarity = 'supports' | 'contrasts'
export type HouseScores = Record<HouseId, number>
export type RevealStage = 'quiz' | 'house-reveal' | 'combined'
export type StrengthName = 'omit' | 'observation' | 'tentative' | 'pattern' | 'contrast'

export interface Evidence {
  traitId: string
  context: string
  polarity: EvidencePolarity
  fact: Localized
}

export interface V5Option {
  id: string
  text: Localized
  house: HouseScores
  evidence: Evidence[]
  comparison?: -2 | -1 | 1 | 2
  rationale: string
}

export interface V5Question {
  id: string
  kind: ItemKind
  dimension: string
  context: string
  measures: string
  stem: Localized
  pair?: [HouseId, HouseId]
  options: [V5Option, V5Option, V5Option, V5Option]
}

export interface AdaptiveSlot {
  id: string
  reason: string
}

export interface AssessmentForm {
  id: string
  questionIds: readonly string[]
}
