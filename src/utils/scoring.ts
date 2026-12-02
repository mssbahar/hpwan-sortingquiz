import { questionById, QUESTIONS } from '../data/questions.ts'
import { HOUSE_IDS, sortHouses, type AnswerId, type HouseId } from '../types.ts'

export interface ScoreBreakdown {
  scores: Record<HouseId, number>
  primaryCounts: Record<HouseId, number>
  total: number
}

export interface MatchResult extends ScoreBreakdown {
  primary: HouseId[]
  secondary: HouseId[]
  closeMatch: boolean
  percentages: Record<HouseId, number>
}

export function emptyTally(): Record<HouseId, number> {
  return { G: 0, R: 0, H: 0, S: 0 }
}

export function scoreSelections(selections: Readonly<Record<string, AnswerId>>): ScoreBreakdown {
  const scores = emptyTally()
  const primaryCounts = emptyTally()
  let total = 0

  for (const question of QUESTIONS) {
    const answerId = selections[question.id]
    if (!answerId) continue
    const answer = question.answers.find((item) => item.id === answerId)
    if (!answer) continue
    scores[answer.primary] += 3
    scores[answer.secondary] += 1
    primaryCounts[answer.primary] += 1
    total += 4
  }

  return { scores, primaryCounts, total }
}

export function largestRemainderPercentages(
  scores: Record<HouseId, number>,
  primaryCounts: Record<HouseId, number>,
  total: number,
): Record<HouseId, number> {
  const percentages = emptyTally()
  if (total <= 0) return percentages

  const parts = HOUSE_IDS.map((house) => {
    const exact = (scores[house] / total) * 100
    const floor = Math.floor(exact)
    return { house, floor, fraction: exact - floor }
  })

  for (const part of parts) percentages[part.house] = part.floor
  let remaining = 100 - parts.reduce((sum, part) => sum + part.floor, 0)

  const ranked = [...parts].sort((a, b) => {
    if (b.fraction !== a.fraction) return b.fraction - a.fraction
    if (scores[b.house] !== scores[a.house]) return scores[b.house] - scores[a.house]
    if (primaryCounts[b.house] !== primaryCounts[a.house]) {
      return primaryCounts[b.house] - primaryCounts[a.house]
    }
    return 0
  })

  for (const part of ranked) {
    if (remaining <= 0) break
    percentages[part.house] += 1
    remaining -= 1
  }

  return percentages
}

function leadingGroup(candidates: readonly HouseId[], scores: Record<HouseId, number>, primaryCounts: Record<HouseId, number>): HouseId[] {
  if (candidates.length === 0) return []
  const topScore = Math.max(...candidates.map((house) => scores[house]))
  const tied = candidates.filter((house) => scores[house] === topScore)
  const topPrimary = Math.max(...tied.map((house) => primaryCounts[house]))
  return sortHouses(tied.filter((house) => primaryCounts[house] === topPrimary))
}

export function resolveMatch(breakdown: ScoreBreakdown): MatchResult {
  const primary = leadingGroup(HOUSE_IDS, breakdown.scores, breakdown.primaryCounts)
  const rest = HOUSE_IDS.filter((house) => !primary.includes(house))
  const secondary = leadingGroup(rest, breakdown.scores, breakdown.primaryCounts)
  const closeMatch =
    primary.length === 1 &&
    secondary.length > 0 &&
    breakdown.scores[primary[0]] - breakdown.scores[secondary[0]] <= 3

  return {
    ...breakdown,
    primary,
    secondary,
    closeMatch,
    percentages: largestRemainderPercentages(breakdown.scores, breakdown.primaryCounts, breakdown.total),
  }
}

export function resultFromSelections(selections: Readonly<Record<string, AnswerId>>): MatchResult {
  return resolveMatch(scoreSelections(selections))
}

export function answerFor(questionId: string, answerId: AnswerId) {
  return questionById(questionId).answers.find((answer) => answer.id === answerId)
}
