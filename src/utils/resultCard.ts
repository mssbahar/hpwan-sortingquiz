import { CRESTS, HOUSE_SCENES } from '../data/art.ts'
import { HOUSES, houseList } from '../data/houses.ts'
import type { Dictionary } from '../i18n/en.ts'
import { HOUSE_IDS, type Lang } from '../types.ts'
import { line, type PersonalityProfile } from './personalityAnalysis.ts'

export interface CardCopy {
  t: Dictionary
  profile: PersonalityProfile
  origin: string
  lang: Lang
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = src
  })
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let lineText = ''
  for (const word of words) {
    const next = lineText ? `${lineText} ${word}` : word
    if (ctx.measureText(next).width > maxWidth && lineText) {
      lines.push(lineText)
      lineText = word
    } else {
      lineText = next
    }
  }
  if (lineText) lines.push(lineText)
  return lines
}

function arch(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.beginPath()
  ctx.moveTo(x, y + h)
  ctx.lineTo(x, y + h * 0.4)
  ctx.quadraticCurveTo(x, y, x + w / 2, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + h * 0.4)
  ctx.lineTo(x + w, y + h)
  ctx.closePath()
}

function cover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const scale = Math.max(w / image.width, h / image.height)
  const dw = image.width * scale
  const dh = image.height * scale
  ctx.drawImage(image, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh)
}

export async function renderResultCard(copy: CardCopy): Promise<Blob> {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is unavailable')
  const lead = copy.profile.primary[0] ?? 'G'
  const theme = HOUSES[lead]
  const title = copy.profile.primary.length > 1 ? houseList(copy.profile.primary) : theme.name
  const code = copy.profile.mbti.code

  ctx.fillStyle = '#120c09'
  ctx.fillRect(0, 0, 1080, 1350)

  const scene = await loadImage(HOUSE_SCENES[lead])
  if (scene) {
    ctx.save()
    arch(ctx, 110, 70, 860, 620)
    ctx.clip()
    cover(ctx, scene, 110, 70, 860, 620)
    const shade = ctx.createLinearGradient(0, 360, 0, 690)
    shade.addColorStop(0, 'rgba(18,12,9,0)')
    shade.addColorStop(1, 'rgba(18,12,9,0.55)')
    ctx.fillStyle = shade
    ctx.fillRect(110, 360, 860, 330)
    ctx.restore()
    ctx.strokeStyle = '#c9a45c'
    ctx.lineWidth = 3
    arch(ctx, 110, 70, 860, 620)
    ctx.stroke()
  } else {
    ctx.fillStyle = theme.primary
    arch(ctx, 110, 70, 860, 620)
    ctx.fill()
  }

  const portrait = await loadImage(`/art/mbti/${code}.jpg`)
  if (portrait) {
    ctx.save()
    arch(ctx, 360, 390, 360, 460)
    ctx.clip()
    cover(ctx, portrait, 360, 390, 360, 460)
    ctx.restore()
    ctx.strokeStyle = '#e7d3a1'
    ctx.lineWidth = 4
    arch(ctx, 360, 390, 360, 460)
    ctx.stroke()
  }

  const crest = await loadImage(CRESTS[lead])
  if (crest) {
    ctx.save()
    ctx.beginPath()
    ctx.arc(540, 150, 62, 0, Math.PI * 2)
    ctx.clip()
    cover(ctx, crest, 478, 88, 124, 124)
    ctx.restore()
    ctx.strokeStyle = '#c9a45c'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(540, 150, 62, 0, Math.PI * 2)
    ctx.stroke()
  }

  ctx.textAlign = 'center'
  ctx.fillStyle = '#c9a45c'
  ctx.font = '600 22px Cinzel, Palatino, serif'
  ctx.fillText(copy.t.title.toUpperCase(), 540, 900)

  ctx.fillStyle = '#f5e9d0'
  ctx.font = '600 48px Cinzel, Palatino, serif'
  const archetypeLines = wrap(ctx, line(copy.lang, copy.profile.archetype), 820).slice(0, 2)
  archetypeLines.forEach((row, index) => ctx.fillText(row, 540, 968 + index * 56))
  const afterTitle = 968 + archetypeLines.length * 56

  ctx.fillStyle = '#c9a45c'
  ctx.font = '500 26px Cinzel, Palatino, serif'
  ctx.fillText(`${title}  ·  ${code}`, 540, afterTitle + 6)

  if (copy.profile.answered >= 15) {
    const barW = 150
    const gap = 28
    const total = HOUSE_IDS.length * barW + (HOUSE_IDS.length - 1) * gap
    let x = (1080 - total) / 2
    const y = 1148
    for (const house of HOUSE_IDS) {
      const pct = copy.profile.percentages[house]
      ctx.fillStyle = 'rgba(245,233,208,0.16)'
      ctx.fillRect(x, y, barW, 6)
      ctx.fillStyle = house === lead || copy.profile.primary.includes(house) ? '#c9a45c' : 'rgba(201,164,92,0.45)'
      ctx.fillRect(x, y, barW * (pct / 100), 6)
      ctx.fillStyle = '#f5e9d0'
      ctx.font = '500 16px Cinzel, Palatino, serif'
      ctx.fillText(`${HOUSES[house].name}  ${pct}%`, x + barW / 2, y + 32)
      x += barW + gap
    }
  }

  ctx.fillStyle = 'rgba(245,233,208,0.88)'
  ctx.font = '400 22px Inter, sans-serif'
  const story = wrap(ctx, line(copy.lang, copy.profile.matters), 760).slice(0, 2)
  story.forEach((row, index) => ctx.fillText(row, 540, 1236 + index * 30))

  ctx.fillStyle = 'rgba(201,164,92,0.8)'
  ctx.font = '500 16px Inter, sans-serif'
  ctx.fillText(copy.origin.replace(/^https?:\/\//, ''), 540, 1316)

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
