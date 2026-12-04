import { COMPARISON_REFINE_MIN } from '../data/scoringConfig.ts'
import { questionById } from '../data/questionBank.ts'
import { sortHouses, type AnswerId, type HouseId } from '../types.ts'
import type { HouseScores } from '../types/assessment.ts'
import { closeHouses, primaryHouses, secondaryHouses, type HouseBreakdown } from './houseScoring.ts'

export interface ComparisonHit {
  id: string
  pair: readonly [HouseId, HouseId]
  score: number
}

export interface RefinedHouse {
  primary: HouseId[]
  secondary: HouseId[]
  refined: boolean
  note: 'none' | 'supported' | 'unchanged'
}

export function scoreComparisons(selections: Readonly<Record<string, AnswerId>>): ComparisonHit[] {
  const hits: ComparisonHit[] = []
  for (const [id, answerId] of Object.entries(selections)) {
    if (!answerId) continue
    const question = questionById(id)
    if (question.type !== 'comparison') continue
    const answer = question.answers.find((item) => item.id === answerId)
    if (!answer) continue
    hits.push({ id, pair: question.pair, score: answer.comparisonScore })
  }
  return hits
}

function samePair(left: readonly HouseId[], right: readonly HouseId[]): boolean {
  return sortHouses(left).join('') === sortHouses(right).join('')
}

export function refineHouse(
  breakdown: HouseBreakdown,
  comparisons: readonly ComparisonHit[],
): RefinedHouse {
  const original = primaryHouses(breakdown.scores)
  const secondary = secondaryHouses(breakdown.scores, original)
  if (comparisons.length === 0) return { primary: original, secondary, refined: false, note: 'none' }

  const pairHits = comparisons.filter((hit) => comparisons.every((item) => samePair(item.pair, hit.pair)))
  const close = closeHouses(breakdown)
  const targeted = pairHits.length > 0 && pairHits.every((hit) => hit.pair.every((house) => close.includes(house)))

  if (comparisons.length === 1 || !targeted || pairHits.length < 2) {
    return { primary: original, secondary, refined: false, note: comparisons.length > 0 ? 'supported' : 'none' }
  }

  const signs = pairHits.map((hit) => Math.sign(hit.score))
  const combined = pairHits.reduce((sum, hit) => sum + hit.score, 0)
  const sameDirection = signs.every((sign) => sign !== 0 && sign === signs[0])
  const enoughEvidence = breakdown.answered >= 15
  if (!sameDirection || Math.abs(combined) < COMPARISON_REFINE_MIN || !enoughEvidence) {
    return { primary: original, secondary, refined: false, note: 'unchanged' }
  }

  const favoured = combined > 0 ? pairHits[0].pair[0] : pairHits[0].pair[1]
  const other = pairHits[0].pair.find((house) => house !== favoured) ?? secondary[0]
  return {
    primary: [favoured],
    secondary: secondaryHouses(breakdown.scores, [favoured]).length > 0 ? secondaryHouses(breakdown.scores, [favoured]) : other ? [other] : [],
    refined: original.length !== 1 || original[0] !== favoured,
    note: 'supported',
  }
}

export function comparisonsAgree(breakdown: HouseBreakdown, comparisons: readonly ComparisonHit[]): boolean {
  if (comparisons.length < 2 || breakdown.answered < 15) return false
  const pairHits = comparisons.filter((hit) => comparisons.every((item) => samePair(item.pair, hit.pair)))
  if (pairHits.length < 2) return false
  const close = closeHouses(breakdown)
  if (!pairHits.every((hit) => hit.pair.every((house) => close.includes(house)))) return false
  const signs = pairHits.map((hit) => Math.sign(hit.score))
  const combined = pairHits.reduce((sum, hit) => sum + hit.score, 0)
  return signs.every((sign) => sign !== 0 && sign === signs[0]) && Math.abs(combined) >= COMPARISON_REFINE_MIN
}

export function percentageSnapshot(scores: HouseScores): HouseScores {
  return { ...scores }
}
