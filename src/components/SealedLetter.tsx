import { useState } from 'react'
import { HouseEmblem } from './HouseEmblem.tsx'
import type { HouseId } from '../types.ts'

export function SealedLetter({
  eyebrow,
  paragraphs,
  signature,
  openLabel,
  house,
}: {
  eyebrow: string
  paragraphs: string[]
  signature: string
  openLabel: string
  house: HouseId
}) {
  const [open, setOpen] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  if (!open) {
    return (
      <section className="letter-panel panel">
        <h2>{eyebrow}</h2>
        <div className="envelope">
          <button className="envelope-body" type="button" onClick={() => setOpen(true)} aria-label={openLabel}>
            <span className="envelope-flap" />
            <span className="envelope-pocket" />
            <span className="wax" aria-hidden="true">
              <HouseEmblem id={house} title="" photo={false} />
            </span>
          </button>
          <button className="button primary" type="button" onClick={() => setOpen(true)}>
            {openLabel}
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="letter-panel panel">
      <h2>{eyebrow}</h2>
      <article className="letter-sheet">
        <span className="wax" aria-hidden="true">
          <HouseEmblem id={house} title="" photo={false} />
        </span>
        {paragraphs.map((paragraph, index) =>
          index === 0 ? (
            <p key={paragraph}>
              <span className="dropcap">{paragraph.slice(0, 1)}</span>
              {paragraph.slice(1)}
            </p>
          ) : (
            <p key={paragraph}>{paragraph}</p>
          ),
        )}
        <p className="signature">{signature}</p>
      </article>
    </section>
  )
}

const MBTI_CODES = new Set([
  'ENFJ', 'ENFP', 'ENTJ', 'ENTP', 'ESFJ', 'ESFP', 'ESTJ', 'ESTP',
  'INFJ', 'INFP', 'INTJ', 'INTP', 'ISFJ', 'ISFP', 'ISTJ', 'ISTP',
])

export function TypePortrait({ code }: { code: string }) {
  if (!MBTI_CODES.has(code)) return null
  return <img className="type-portrait" src={`/art/mbti/${code}.jpg`} alt="" />
}

export function TypeLetters({ code }: { code: string }) {
  return (
    <div className="type-letters" aria-label={code}>
      {code.split('').map((letter, index) => (
        <span key={`${letter}-${index}`}>{letter}</span>
      ))}
    </div>
  )
}
