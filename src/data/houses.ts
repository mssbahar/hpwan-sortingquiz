import { HOUSE_IDS, type HouseId } from '../types.ts'

export interface HouseTheme {
  id: HouseId
  name: string
  primary: string
  accent: string
  ink: string
  motif: 'embers' | 'stars' | 'sun' | 'mist'
}

export const HOUSES: Record<HouseId, HouseTheme> = {
  G: { id: 'G', name: 'Gryffindor', primary: '#740001', accent: '#D3A625', ink: '#F5E9D0', motif: 'embers' },
  R: { id: 'R', name: 'Ravenclaw', primary: '#0E1A40', accent: '#946B2D', ink: '#F5E9D0', motif: 'stars' },
  H: { id: 'H', name: 'Hufflepuff', primary: '#372E29', accent: '#ECB939', ink: '#F5E9D0', motif: 'sun' },
  S: { id: 'S', name: 'Slytherin', primary: '#1A472A', accent: '#AAAAAA', ink: '#F5E9D0', motif: 'mist' },
}

export function houseName(id: HouseId): string {
  return HOUSES[id].name
}

export function houseList(ids: readonly HouseId[]): string {
  return ids.map((id) => HOUSES[id].name).join(' · ')
}

export { HOUSE_IDS }
