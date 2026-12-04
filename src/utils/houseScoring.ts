import { CLOSE_HOUSE_RATIO } from '../data/scoringConfig.ts'
import { questionById } from '../data/questionBank.ts'
import { HOUSE_IDS, type AnswerId, type HouseId } from '../types.ts'
import type { HouseScores } from '../types/assessment.ts'
import { addScores, emptyScores, housesAt, leadingScore, scoreTotal } from './tally.ts'

export interface HouseBreakdown {
  scores: HouseScores
  total: number
  answered: number
}

export function isGeneralHouseQuestion(id: string): boolean {
  const question = questionById(id)
  return question.type === 'house' || question.type === 'hybrid'
}

export function scoreHouse(selections: Readonly<Record<string, AnswerId>>): HouseBreakdown {
  const scores = emptyScores()
  let answered = 0
  for (const [id, answerId] of Object.entries(selections)) {
    if (!answerId) continue
    const question = questionById(id)
    if (question.type !== 'house' && question.type !== 'hybrid') continue
    const answer = question.answers.find((item) => item.id === answerId)
    if (!answer) continue
    addScores(scores, answer.houseScores)
    answered += 1
  }
  return { scores, total: scoreTotal(scores), answered }
}

export function closeHouses(breakdown: HouseBreakdown): HouseId[] {
  if (breakdown.total <= 0) return []
  const lead = leadingScore(breakdown.scores)
  return HOUSE_IDS.filter((house) => (lead - breakdown.scores[house]) * 10 <= breakdown.total * CLOSE_HOUSE_RATIO * 10)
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

export function secondaryHouses(scores: HouseScores, primary: readonly HouseId[]): HouseId[] {
  const rest = HOUSE_IDS.filter((house) => !primary.includes(house))
  if (rest.length === 0) return []
  const top = Math.max(...rest.map((house) => scores[house]))
  return rest.filter((house) => scores[house] === top)
}
