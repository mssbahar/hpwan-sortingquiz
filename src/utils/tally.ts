import { HOUSE_IDS, type HouseId } from '../types.ts'
import type { HouseScores } from '../types/assessment.ts'

export function emptyScores(): HouseScores {
  return { G: 0, R: 0, H: 0, S: 0 }
}

export function addScores(target: HouseScores, source: HouseScores, weight = 1): void {
  for (const house of HOUSE_IDS) target[house] += source[house] * weight
}

export function scoreTotal(scores: HouseScores): number {
  return HOUSE_IDS.reduce((sum, house) => sum + scores[house], 0)
}

export function sameScores(left: HouseScores, right: HouseScores): boolean {
  return HOUSE_IDS.every((house) => left[house] === right[house])
}

export function leadingScore(scores: HouseScores): number {
  return Math.max(...HOUSE_IDS.map((house) => scores[house]))
}

export function housesAt(scores: HouseScores, score: number): HouseId[] {
  return HOUSE_IDS.filter((house) => scores[house] === score)
}
