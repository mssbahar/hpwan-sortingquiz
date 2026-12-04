import { CRESTS } from '../data/art.ts'
import type { HouseId } from '../types.ts'

const SHIELD = 'M60 8 L102 28 V72 C102 98 80 120 60 132 C40 120 18 98 18 72 V28 Z'

const MARKS: Record<HouseId, string> = {
  G: 'M60 38c16 0 26 14 22 28 10 2 16 14 8 22-10 6-12 16-4 24-12-10-28-10-40 0 8-8 6-18-4-24-8-8-2-20 8-22-4-14 6-28 22-28zm-14 24c2 10 8 16 14 16s12-6 14-16',
  R: 'M60 36c10 8 22 10 34 8-8 10-8 18-2 28-12-2-20 2-28 10-8-8-16-12-28-10 6-10 6-18-2-28 12 2 24 0 34-8zM60 58v28',
  H: 'M40 70c0-16 8-28 20-28s20 12 20 28c8 2 14 10 14 18H26c0-8 6-16 14-18zm-6-6h12M74 64h12M52 78h16',
  S: 'M78 40c-16-8-36 2-32 16 4 12 22 10 26 20-2 14-22 18-36 10 6 8 20 12 32 8 18-6 22-28 12-40-6-8-8-12-2-14z',
}

export function emblemSvg(id: HouseId, color = '#C9A45C'): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" fill="none">
    <path d="${SHIELD}" stroke="${color}" stroke-width="2.5" fill="rgba(11,13,23,0.35)"/>
    <path d="${MARKS[id]}" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
}

export function HouseEmblem({ id, title, photo = true }: { id: HouseId; title: string; photo?: boolean }) {
  if (!photo) {
    return <span className="crest crest-mark" role="img" aria-label={title} dangerouslySetInnerHTML={{ __html: emblemSvg(id) }} />
  }
  return <img className="crest" src={CRESTS[id]} alt={title} />
}
