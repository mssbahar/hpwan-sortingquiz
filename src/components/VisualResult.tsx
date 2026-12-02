import { motion, useReducedMotion } from 'framer-motion'
import { Compass, Eye, Flame, Moon, Scale, Sparkles, Sun, Swords, Users, WandSparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CRESTS } from '../data/art.ts'
import { HOUSES } from '../data/houses.ts'
import {
  DNA,
  jointLetter,
  LETTER_MOMENT,
  letterFor,
  OBSERVATIONS,
  OBSERVE_QUESTIONS,
  POWER_QUESTIONS,
  POWERS,
  REVEAL,
  SIDE_QUESTIONS,
  SIDES,
} from '../data/visualCopy.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { type AnswerId, type HouseId } from '../types.ts'
import type { MatchResult } from '../utils/scoring.ts'
import { HouseEmblem } from './HouseEmblem.tsx'

const KEYWORD_ICONS = [Flame, Eye, Sparkles] as const
const POWER_ICONS = [WandSparkles, Swords, Users, Compass] as const
const NOTE_ICONS = { Q13: Scale, Q02: Users, Q06: Flame, Q10: Sparkles, Q03: Compass } as const

function pick<T>(table: Record<string, Record<AnswerId, T>>, questionId: string, selections: Record<string, AnswerId>) {
  const answerId = selections[questionId]
  if (!answerId) return null
  return table[questionId]?.[answerId] ?? null
}

export function VisualResult({
  match,
  selections,
}: {
  match: MatchResult
  selections: Record<string, AnswerId>
}) {
  const { t, lang } = useI18n()
  const reduce = useReducedMotion()
  const [opened, setOpened] = useState(false)
  const [opening, setOpening] = useState(false)
  const labels = t.result.visual
  const lead = match.primary[0]
  const joint = match.primary.length > 1
  const secondary = match.secondary
  const pairKey = !joint && secondary.length === 1 ? `${lead}${secondary[0]}` : ''
  const dna = pairKey ? DNA[pairKey] : null
  const revealHouses = joint ? match.primary.slice(0, 3) : [lead]
  const keywords = joint
    ? revealHouses.map((house, index) => ({ icon: KEYWORD_ICONS[index % 3], label: REVEAL[house].keywords[0] }))
    : REVEAL[lead].keywords.map((label, index) => ({ icon: KEYWORD_ICONS[index], label }))
  const statement = joint
    ? lang === 'ms'
      ? 'Jawapan anda meletakkan lebih daripada satu house pada tahap yang sama.'
      : 'Your answers keep more than one house level with each other.'
    : REVEAL[lead].statement[lang]
  const archetype = joint ? t.result.jointLabel : t.houses[lead].archetype
  const dnaText = joint
    ? lang === 'ms'
      ? 'Tiada satu house yang dipilih sebagai pemenang. Dua atau lebih gaya ini berdiri seiring, dan masing-masing jujur dalam jawapan anda.'
      : 'No single house is placed first. Two or more of these styles stand together, and each one is honest in your answers.'
    : dna
      ? dna.text[lang]
      : secondary.length > 1
        ? lang === 'ms'
          ? `${HOUSES[secondary[0]].name} dan ${HOUSES[secondary[1]].name} berkongsi tempat kedua. Tiada satu yang dipilih sebagai sisi kegemaran.`
          : `${HOUSES[secondary[0]].name} and ${HOUSES[secondary[1]].name} share second place. Neither is chosen as the favourite side.`
        : REVEAL[lead].statement[lang]

  const powers = POWER_QUESTIONS.map((questionId, index) => {
    const card = pick(POWERS, questionId, selections)
    return card ? { ...card, icon: POWER_ICONS[index], id: questionId } : null
  }).filter((card) => card !== null)

  const sides = SIDE_QUESTIONS.map((questionId) => {
    const card = pick(SIDES, questionId, selections)
    return card ? { ...card, id: questionId } : null
  }).filter((card) => card !== null)

  const notes = OBSERVE_QUESTIONS.map((questionId) => {
    const card = pick(OBSERVATIONS, questionId, selections)
    return card ? { ...card, id: questionId } : null
  }).filter((card) => card !== null)

  const secondaryName = !joint && secondary[0] ? HOUSES[secondary[0]].name : null
  const moment = selections.Q06 ? LETTER_MOMENT[selections.Q06][lang] : ''
  const names = match.primary.map((house) => HOUSES[house].name).join(', ')
  const letter = joint
    ? jointLetter(names, moment, lang)
    : letterFor(lead, secondaryName, moment, lang)

  useEffect(() => {
    if (!opening || opened) return
    const timer = window.setTimeout(() => setOpened(true), reduce ? 0 : 720)
    return () => window.clearTimeout(timer)
  }, [opening, opened, reduce])

  const rise = reduce ? {} : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }

  return (
    <div className="visual-result">
      <section className="reveal-block">
        <div className={`emblem-row ${joint ? 'is-joint' : ''}`}>
          {match.primary.map((house) => (
            <HouseEmblem key={house} id={house} title={HOUSES[house].name} />
          ))}
        </div>
        <h1>{joint ? match.primary.map((house) => HOUSES[house].name).join(' · ') : HOUSES[lead].name}</h1>
        <p className="archetype">{archetype}</p>
        <ul className="keyword-row">
          {keywords.map(({ icon: Icon, label }) => (
            <li key={label.en}>
              <Icon size={18} aria-hidden="true" />
              {label[lang]}
            </li>
          ))}
        </ul>
        <p className="statement">{statement}</p>
      </section>

      <motion.section className="panel" {...rise}>
        <h2>{labels.dna}</h2>
        <div className="dna-faces">
          <HouseFace id={lead} />
          {secondary[0] ? <HouseFace id={secondary[0]} /> : null}
        </div>
        <div className="bars" aria-label={labels.dna}>
          {(['G', 'R', 'H', 'S'] as HouseId[]).map((house) => (
            <div key={house} className={match.primary.includes(house) || match.secondary.includes(house) ? 'is-lead' : ''}>
              <div className="bar-label">
                <span className="bar-name">
                  {(match.primary.includes(house) || match.secondary.includes(house)) && <img src={CRESTS[house]} alt="" />}
                  {HOUSES[house].name}
                </span>
                <span>{match.percentages[house]}%</span>
              </div>
              <div className="bar-track">
                <span style={{ width: `${match.percentages[house]}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="dna-archetype">{dna ? dna.archetype[lang] : archetype}</p>
        <p className="dna-text">{dnaText}</p>
        {match.closeMatch ? <p className="close-note">{t.result.close}</p> : null}
        {match.primary.length === 4 ? <p className="close-note">{t.result.allTied}</p> : null}
      </motion.section>

      <section className="panel">
        <h2>{labels.powers}</h2>
        <div className="power-grid">
          {powers.map((card) => (
            <motion.article key={card.id} className="power-card" {...rise}>
              <card.icon size={22} aria-hidden="true" />
              <h3>{card.name[lang]}</h3>
              <p>{card.line[lang]}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>{labels.sides}</h2>
        <div className="side-list">
          {sides.map((card) => (
            <div key={card.id} className="side-pair">
              <p>
                <span className="side-tag"><Sun size={14} aria-hidden="true" /> {labels.light}</span>
                {card.light[lang]}
              </p>
              <p>
                <span className="side-tag"><Moon size={14} aria-hidden="true" /> {labels.shadow}</span>
                {card.shadow[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>{labels.sound}</h2>
        <ul className="observe-list">
          {notes.map((note) => {
            const Icon = NOTE_ICONS[note.id]
            return (
            <li key={note.id}>
              <Icon size={16} aria-hidden="true" />
              <div>
                <strong>{note.title[lang]}</strong>
                <p>{note.line[lang]}</p>
              </div>
            </li>
            )
          })}
        </ul>
      </section>

      <section className="panel letter-panel">
        <h2>{labels.letter}</h2>
        {opened ? (
          <motion.article
            className="letter-sheet"
            initial={reduce ? false : { opacity: 0, y: 16, scaleY: 0.92 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
          >
            <WaxSeal />
            <p>
              <span className="dropcap">{letter.slice(0, 1)}</span>
              {letter.slice(1)}
            </p>
            <p className="signature">The Sorting Hat</p>
          </motion.article>
        ) : (
          <div className={`envelope ${opening ? 'is-opening' : ''}`}>
            <div className="envelope-body">
              <div className="envelope-flap" />
              <div className="envelope-pocket" />
              <WaxSeal />
            </div>
            <button className="button primary" type="button" onClick={() => setOpening(true)}>
              {labels.open}
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

function WaxSeal() {
  return (
    <span className="wax" aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="21" fill="none" stroke="#f6ddb4" strokeWidth="1.3" />
        <circle cx="32" cy="32" r="16" fill="none" stroke="#f6ddb4" strokeWidth="0.7" />
        <path d="M32 14c1.6 7 5.2 11 12.4 13-7.2 2-10.8 6-12.4 13-1.6-7-5.2-11-12.4-13 7.2-2 10.8-6 12.4-13z" fill="#f6ddb4" />
      </svg>
    </span>
  )
}

function HouseFace({ id }: { id: HouseId }) {
  return (
    <figure>
      <img src={CRESTS[id]} alt="" />
      <figcaption>{HOUSES[id].name}</figcaption>
    </figure>
  )
}
