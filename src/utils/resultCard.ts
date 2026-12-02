import { CRESTS } from '../data/art.ts'
import { HOUSES, houseList } from '../data/houses.ts'
import { DNA, REVEAL } from '../data/visualCopy.ts'
import type { Dictionary } from '../i18n/en.ts'
import { jointKey, type HouseId, type Lang } from '../types.ts'
import type { MatchResult } from './scoring.ts'

export interface CardCopy {
  t: Dictionary
  match: MatchResult
  origin: string
  lang: Lang
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Emblem failed to load'))
    image.src = src
  })
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}

function alpha(hex: string, amount: number): string {
  const value = hex.replace('#', '')
  const red = Number.parseInt(value.slice(0, 2), 16)
  const green = Number.parseInt(value.slice(2, 4), 16)
  const blue = Number.parseInt(value.slice(4, 6), 16)
  return `rgba(${red}, ${green}, ${blue}, ${amount})`
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, width, height, radius)
}

function cardStory(copy: CardCopy): { title: string; archetype: string; keywords: string; statement: string; blend: string } {
  const { t, match, lang } = copy
  if (match.primary.length > 1) {
    return {
      title: houseList(match.primary),
      archetype: t.result.jointLabel,
      keywords: match.primary
        .slice(0, 3)
        .map((house) => REVEAL[house].keywords[0][lang])
        .join('  ·  '),
      statement: t.joints[jointKey(match.primary) as keyof typeof t.joints],
      blend: '',
    }
  }
  const house = match.primary[0]
  const pair = match.secondary.length === 1 ? DNA[`${house}${match.secondary[0]}`] : undefined
  const withName = match.secondary[0] ? HOUSES[match.secondary[0]].name : ''
  return {
    title: HOUSES[house].name,
    archetype: t.houses[house].archetype,
    keywords: REVEAL[house].keywords.map((word) => word[lang]).join('  ·  '),
    statement: REVEAL[house].statement[lang],
    blend: pair && withName ? `${t.result.secondary} · ${withName} — ${pair.archetype[lang]}` : '',
  }
}

function cornerMarks(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, color: string) {
  ctx.strokeStyle = color
  ctx.lineWidth = 2
  const length = 22
  const points = [
    [x, y, 1, 1],
    [x + width, y, -1, 1],
    [x, y + height, 1, -1],
    [x + width, y + height, -1, -1],
  ] as const
  for (const [px, py, dx, dy] of points) {
    ctx.beginPath()
    ctx.moveTo(px, py + dy * length)
    ctx.lineTo(px, py)
    ctx.lineTo(px + dx * length, py)
    ctx.stroke()
  }
}

export async function renderResultCard(copy: CardCopy): Promise<Blob> {
  await document.fonts.load('600 64px Cinzel')
  await document.fonts.load('500 28px Inter')
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is unavailable')

  const houses = copy.match.primary
  const lead = HOUSES[houses[0] ?? 'G']
  const story = cardStory(copy)
  ctx.fillStyle = '#100e14'
  ctx.fillRect(0, 0, 1080, 1350)
  const glow = ctx.createRadialGradient(540, 360, 20, 540, 380, 460)
  glow.addColorStop(0, alpha(lead.accent, 0.28))
  glow.addColorStop(1, 'rgba(16, 14, 20, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 1080, 1350)
  const shade = ctx.createLinearGradient(0, 0, 0, 1350)
  shade.addColorStop(0, alpha(lead.primary, 0.55))
  shade.addColorStop(0.42, 'rgba(16, 14, 20, 0.2)')
  shade.addColorStop(1, '#09080d')
  ctx.fillStyle = shade
  ctx.fillRect(0, 0, 1080, 1350)

  ctx.strokeStyle = alpha(lead.accent, 0.9)
  ctx.lineWidth = 2
  ctx.strokeRect(40, 40, 1000, 1270)
  ctx.strokeStyle = alpha(lead.accent, 0.35)
  ctx.lineWidth = 1
  ctx.strokeRect(56, 56, 968, 1238)
  cornerMarks(ctx, 56, 56, 968, 1238, lead.accent)

  ctx.fillStyle = '#F5E9D0'
  ctx.textAlign = 'center'
  ctx.font = '600 28px Cinzel'
  ctx.fillText(copy.t.title.toUpperCase(), 540, 118)

  const images = await Promise.all(houses.map((house) => loadImage(CRESTS[house])))
  const size = houses.length > 2 ? 132 : 188
  const crestY = 150
  const gap = 28
  const totalWidth = images.length * size + (images.length - 1) * gap
  let crestX = (1080 - totalWidth) / 2
  for (const image of images) {
    const center = crestX + size / 2
    ctx.save()
    ctx.beginPath()
    ctx.arc(center, crestY + size / 2, size / 2 - 4, 0, Math.PI * 2)
    ctx.clip()
    ctx.drawImage(image, crestX, crestY, size, size)
    ctx.restore()
    ctx.beginPath()
    ctx.arc(center, crestY + size / 2, size / 2 - 2, 0, Math.PI * 2)
    ctx.strokeStyle = lead.accent
    ctx.lineWidth = 3
    ctx.stroke()
    crestX += size + gap
  }

  ctx.fillStyle = lead.accent
  ctx.font = '600 58px Cinzel'
  const titleLines = wrap(ctx, story.title, 880)
  let y = crestY + size + (houses.length > 2 ? 78 : 86)
  for (const line of titleLines) {
    ctx.fillText(line, 540, y)
    y += 66
  }

  ctx.fillStyle = '#F5E9D0'
  ctx.font = '500 28px Cinzel'
  ctx.fillText(story.archetype, 540, y + 6)
  y += 58
  ctx.fillStyle = alpha(lead.accent, 0.95)
  let keywordSize = 22
  ctx.font = `500 ${keywordSize}px Inter`
  while (ctx.measureText(story.keywords).width > 820 && keywordSize > 16) {
    keywordSize -= 1
    ctx.font = `500 ${keywordSize}px Inter`
  }
  ctx.fillText(story.keywords, 540, y)
  y += 52

  ctx.fillStyle = 'rgba(245, 233, 208, 0.92)'
  ctx.font = '400 28px Inter'
  for (const line of wrap(ctx, story.statement, 820).slice(0, 4)) {
    ctx.fillText(line, 540, y)
    y += 40
  }
  if (story.blend) {
    y += 16
    ctx.fillStyle = 'rgba(245, 233, 208, 0.62)'
    ctx.font = '400 20px Inter'
    ctx.fillText(story.blend, 540, y)
    y += 12
  }

  const barTop = Math.min(Math.max(y + 36, 800), 1040)
  const rowHeight = Math.min(76, Math.floor((1188 - barTop) / 4))
  y = barTop
  for (const house of ['G', 'R', 'H', 'S'] as HouseId[]) {
    const isPrimary = copy.match.primary.includes(house)
    const isSecondary = copy.match.secondary.includes(house)
    const pct = copy.match.percentages[house]
    ctx.textAlign = 'left'
    ctx.font = isPrimary ? '600 24px Inter' : '500 24px Inter'
    ctx.fillStyle = isPrimary ? '#F5E9D0' : isSecondary ? 'rgba(245, 233, 208, 0.78)' : 'rgba(245, 233, 208, 0.5)'
    ctx.fillText(HOUSES[house].name, 128, y)
    ctx.textAlign = 'right'
    ctx.fillText(`${pct}%`, 952, y)
    ctx.textAlign = 'left'
    ctx.fillStyle = 'rgba(245, 233, 208, 0.14)'
    roundRect(ctx, 128, y + 16, 824, 12, 6)
    ctx.fill()
    ctx.fillStyle = alpha(HOUSES[house].accent, isPrimary ? 1 : isSecondary ? 0.7 : 0.38)
    roundRect(ctx, 128, y + 16, Math.max(12, 824 * (pct / 100)), 12, 6)
    ctx.fill()
    y += rowHeight
  }

  ctx.textAlign = 'center'
  if (copy.match.secondary.length > 0 && !story.blend) {
    const label = copy.match.secondary.length > 1 ? copy.t.result.secondaryMany : copy.t.result.secondary
    ctx.fillStyle = '#F5E9D0'
    ctx.font = '400 22px Inter'
    ctx.fillText(`${label}: ${houseList(copy.match.secondary)}`, 540, 1236)
  }
  ctx.fillStyle = alpha(lead.accent, 0.85)
  ctx.font = '500 20px Inter'
  ctx.fillText(copy.origin.replace(/^https?:\/\//, ''), 540, 1280)

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('Could not create the result card')
  return blob
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
