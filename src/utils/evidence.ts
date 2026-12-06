import { EXPRESSION_TRAIT_FAMILY, houseOfTrait, questionById } from '../data/questionBank.ts'
import type { HouseId, Localized } from '../types.ts'
import type { StrengthName, V5Option } from '../types/assessment.ts'

export interface Observation {
  questionId: string
  optionId: string
  context: string
  dimension: string
  fact: Localized
  polarity: 'supports' | 'contrasts'
}

export interface TraitRecord {
  traitId: string
  supports: Observation[]
  contrasts: Observation[]
  strength: StrengthName
}

export type Ledger = Map<string, TraitRecord>

function strengthFor(supports: Observation[], contrasts: Observation[]): StrengthName {
  if (supports.length === 0) return 'omit'
  if (contrasts.length > 0) return 'contrast'
  const contexts = new Set(supports.map((item) => item.context))
  if (supports.length >= 3 && contexts.size >= 2) return 'pattern'
  if (supports.length >= 2 && contexts.size >= 2) return 'tentative'
  return 'observation'
}

export function selectedOption(questionId: string, optionId: string): V5Option {
  const option = questionById(questionId).options.find((item) => item.id === optionId)
  if (!option) throw new Error(`Unknown option ${optionId}`)
  return option
}

export function buildLedger(selections: Readonly<Record<string, string>>): Ledger {
  const grouped = new Map<string, { supports: Observation[]; contrasts: Observation[] }>()
  for (const [questionId, optionId] of Object.entries(selections)) {
    if (!optionId) continue
    const question = questionById(questionId)
    const option = selectedOption(questionId, optionId)
    const seen = new Set<string>()
    for (const evidence of option.evidence) {
      if (seen.has(evidence.traitId)) continue
      seen.add(evidence.traitId)
      const bucket = grouped.get(evidence.traitId) ?? { supports: [], contrasts: [] }
      const observation: Observation = {
        questionId,
        optionId,
        context: evidence.context || question.context,
        dimension: question.dimension,
        fact: evidence.fact,
        polarity: evidence.polarity,
      }
      if (evidence.polarity === 'contrasts') bucket.contrasts.push(observation)
      else bucket.supports.push(observation)
      grouped.set(evidence.traitId, bucket)
    }
  }
  const ledger: Ledger = new Map()
  for (const [traitId, bucket] of grouped) {
    ledger.set(traitId, {
      traitId,
      supports: bucket.supports,
      contrasts: bucket.contrasts,
      strength: strengthFor(bucket.supports, bucket.contrasts),
    })
  }
  return ledger
}

export function evidenceKey(observation: Pick<Observation, 'questionId' | 'optionId'>): string {
  return `${observation.questionId}:${observation.optionId}`
}

export interface MotiveRecord {
  house: HouseId
  supports: Observation[]
  strength: StrengthName
}

export function motiveRecords(ledger: Ledger): MotiveRecord[] {
  const grouped = new Map<HouseId, Observation[]>()
  for (const record of ledger.values()) {
    const house = houseOfTrait(record.traitId)
    if (!house) continue
    const current = grouped.get(house) ?? []
    for (const support of record.supports) {
      if (!current.some((item) => item.questionId === support.questionId)) current.push(support)
    }
    grouped.set(house, current)
  }
  return [...grouped.entries()].map(([house, supports]) => ({
    house,
    supports,
    strength: strengthFor(supports, []),
  }))
}

export function traitFamily(traitId: string): string | null {
  return EXPRESSION_TRAIT_FAMILY[traitId] ?? null
}

export function cleanStrength(record: TraitRecord | undefined): boolean {
  return record?.strength === 'tentative' || record?.strength === 'pattern'
}

/** Another repeated preference in the same expression family blocks a single-role title. */
export function familyContested(traitId: string, ledger: Ledger): boolean {
  const family = traitFamily(traitId)
  if (!family) return false
  const own = ledger.get(traitId)
  if (!own || own.strength === 'contrast' || own.strength === 'omit') return true
  for (const record of ledger.values()) {
    if (record.traitId === traitId || traitFamily(record.traitId) !== family) continue
    if (record.strength === 'tentative' || record.strength === 'pattern' || record.strength === 'contrast') return true
  }
  return false
}

export function expressionRecords(ledger: Ledger): TraitRecord[] {
  return [...ledger.values()].filter((record) => record.traitId.startsWith('expression.') && record.strength !== 'omit')
}
