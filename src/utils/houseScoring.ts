import { CLOSE_HOUSE_RATIO, HOUSE_POINTS_PER_ANSWER } from '../data/scoringConfig.ts'
import { questionById } from '../data/questionBank.ts'
import { HOUSE_IDS, type HouseId } from '../types.ts'
import type { HouseScores } from '../types/assessment.ts'
import { buildLedger, motiveRecords } from './evidence.ts'
import { emptyScores, housesAt, leadingScore, scoreTotal } from './tally.ts'

export interface HouseBreakdown {
  scores: HouseScores
  allocated: number
  total: number
  answered: number
}

export function scoreHouse(selections: Readonly<Record<string, string>>): HouseBreakdown {
  const scores = emptyScores()
  let answered = 0
  for (const [id, optionId] of Object.entries(selections)) {
    if (!optionId) continue
    const question = questionById(id)
    if (question.kind !== 'house') continue
    const option = question.options.find((item) => item.id === optionId)
    if (!option) continue
    for (const house of HOUSE_IDS) scores[house] += option.house[house]
    answered += 1
  }
  const allocated = HOUSE_POINTS_PER_ANSWER * answered
  return { scores, allocated, total: scoreTotal(scores), answered }
}

export function closeHouses(breakdown: HouseBreakdown): HouseId[] {
  if (breakdown.allocated <= 0) return []
  const lead = leadingScore(breakdown.scores)
  const limit = breakdown.allocated * CLOSE_HOUSE_RATIO
  return HOUSE_IDS.filter((house) => lead - breakdown.scores[house] <= limit)
}

export function largestRemainder(scores: HouseScores, total: number, seed: number): Record<HouseId, number> {
  const percentages = emptyScores()
  if (total <= 0) return percentages
  const parts = HOUSE_IDS.map((house, index) => {
    const exact = (scores[house] / total) * 100
    const floor = Math.floor(exact)
    return { house, floor, fraction: exact - floor, raw: scores[house], turn: (seed + index) % HOUSE_IDS.length }
  })
  for (const part of parts) percentages[part.house] = part.floor
  let remaining = 100 - parts.reduce((sum, part) => sum + part.floor, 0)
  const ranked = [...parts].sort((a, b) => {
    if (b.fraction !== a.fraction) return b.fraction - a.fraction
    if (b.raw !== a.raw) return b.raw - a.raw
    return a.turn - b.turn
  })
  for (const part of ranked) {
    if (remaining <= 0) break
    percentages[part.house] += 1
    remaining -= 1
  }
  return percentages
}

export function primaryHouses(scores: HouseScores): HouseId[] {
  if (scoreTotal(scores) <= 0) return []
  return housesAt(scores, leadingScore(scores))
}

/** A secondary House needs a unique second raw score and two supporting answers in different contexts. */
export function secondaryHouse(selections: Readonly<Record<string, string>>, scores: HouseScores, primary: readonly HouseId[]): HouseId | null {
  const rest = HOUSE_IDS.filter((house) => !primary.includes(house))
  if (rest.length === 0) return null
  const top = Math.max(...rest.map((house) => scores[house]))
  const tied = rest.filter((house) => scores[house] === top)
  if (tied.length !== 1 || top <= 0) return null
  const house = tied[0]
  const supports = motiveRecords(buildLedger(selections)).find((record) => record.house === house)?.supports ?? []
  const contexts = new Set(supports.map((item) => item.context))
  if (supports.length < 2 || contexts.size < 2) return null
  return house
}
