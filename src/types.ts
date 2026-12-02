export const HOUSE_IDS = ['G', 'R', 'H', 'S'] as const

export type HouseId = (typeof HOUSE_IDS)[number]
export type AnswerId = 'A' | 'B' | 'C' | 'D'
export type Lang = 'en' | 'ms'

export interface Localized {
  en: string
  ms: string
}

export interface Answer {
  id: AnswerId
  text: Localized
  primary: HouseId
  secondary: HouseId
}

export interface Question {
  id: string
  text: Localized
  answers: readonly Answer[]
}

export const HOUSE_ORDER: Record<HouseId, number> = {
  G: 0,
  R: 1,
  H: 2,
  S: 3,
}

export function sortHouses(houses: readonly HouseId[]): HouseId[] {
  return [...houses].sort((a, b) => HOUSE_ORDER[a] - HOUSE_ORDER[b])
}

export function jointKey(houses: readonly HouseId[]): string {
  return sortHouses(houses).join('')
}
