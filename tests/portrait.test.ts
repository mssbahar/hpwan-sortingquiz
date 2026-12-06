import { describe, expect, it } from 'vitest'
import { EXPRESSION_QUESTIONS, HOUSE_QUESTIONS, questionById } from '../src/data/questionBank.ts'
import type { HouseId } from '../src/types.ts'
import { buildProfile } from '../src/utils/portrait.ts'

function prefer(questionId: string, house: HouseId): string {
  const question = questionById(questionId)
  return [...question.options].sort((left, right) => right.house[house] - left.house[house] || left.id.localeCompare(right.id))[0].id
}

function pure(questionId: string, house: HouseId): string | null {
  const option = questionById(questionId).options.find((item) => item.house[house] === 4)
  return option?.id ?? null
}

const housePool = HOUSE_QUESTIONS.filter((question) => question.options.some((option) => option.house.S === 4))

function houseAnswers(house: HouseId, count = 16): Record<string, string> {
  const selections: Record<string, string> = {}
  for (const question of housePool) {
    if (Object.keys(selections).length >= count) break
    const optionId = pure(question.id, house)
    if (optionId) selections[question.id] = optionId
  }
  return selections
}

function addTrait(selections: Record<string, string>, traitId: string, count: number): void {
  const matches = EXPRESSION_QUESTIONS.filter((question) => question.options.some((option) => option.evidence.some((item) => item.traitId === traitId)))
  const contexts = new Set<string>()
  for (const question of matches) {
    if (contexts.size >= count) break
    if (selections[question.id] || contexts.has(question.context)) continue
    const option = question.options.find((item) => item.evidence.some((evidence) => evidence.traitId === traitId))
    if (!option) continue
    selections[question.id] = option.id
    contexts.add(question.context)
  }
  if (contexts.size < count) throw new Error(`Could not place ${traitId} in ${count} contexts`)
}

function trace(profile: ReturnType<typeof buildProfile>, selections: Record<string, string>): void {
  const cited = [
    ...profile.sections.flatMap((section) => section.evidenceIds),
    ...profile.titleEvidence,
    ...profile.letterEvidence.flat(),
  ]
  expect(cited.length).toBeGreaterThan(0)
  for (const id of cited) {
    const [questionId, optionId] = id.split(':')
    expect(selections[questionId]).toBe(optionId)
  }
  for (const paragraph of profile.letterEvidence) expect(paragraph.length).toBeGreaterThan(0)
}

describe('individual portraits', () => {
  it('gives the same House points a different portrait when the behaviour differs', () => {
    const leader = houseAnswers('S')
    addTrait(leader, 'expression.coordinates', 2)
    const independent = houseAnswers('S')
    addTrait(independent, 'expression.independent', 2)
    addTrait(independent, 'expression.adapts', 2)
    const collaborative = houseAnswers('S')
    addTrait(collaborative, 'expression.supports', 2)
    const leaderProfile = buildProfile(leader, 5)
    const independentProfile = buildProfile(independent, 5)
    const collaborativeProfile = buildProfile(collaborative, 5)
    expect(leaderProfile.scores).toEqual(independentProfile.scores)
    expect(leaderProfile.scores).toEqual(collaborativeProfile.scores)
    expect(leaderProfile.primary).toEqual(['S'])
    expect(leaderProfile.titleId).toBe('strategic-leader')
    expect(independentProfile.titleId).toBe('independent-strategist')
    expect(collaborativeProfile.titleId).toBe('collaborative-strategist')
    expect(leaderProfile.letter.map((item) => item.en).join(' ')).not.toBe(independentProfile.letter.map((item) => item.en).join(' '))
    trace(leaderProfile, leader)
    trace(independentProfile, independent)
    trace(collaborativeProfile, collaborative)
    expect(leaderProfile.letter.map((item) => item.en).join(' ').split(/\s+/).length).toBeLessThanOrEqual(230)
  })

  it('does not award a leadership title for one coordinating answer', () => {
    const selections = houseAnswers('S')
    addTrait(selections, 'expression.coordinates', 1)
    const profile = buildProfile(selections, 2)
    expect(profile.titleId).not.toBe('strategic-leader')
    expect(profile.letter.map((item) => item.en).join(' ')).not.toMatch(/Strategic Leader/)
  })

  it('describes a reserved Gryffindor and an outspoken Ravenclaw from their answers', () => {
    const quiet = houseAnswers('G')
    addTrait(quiet, 'expression.reflective', 2)
    const outspoken = houseAnswers('R')
    addTrait(outspoken, 'expression.direct', 2)
    const quietProfile = buildProfile(quiet, 8)
    const outspokenProfile = buildProfile(outspoken, 8)
    expect(quietProfile.primary).toEqual(['G'])
    expect(quietProfile.titleId).toBe('quiet-gryffindor')
    expect(outspokenProfile.primary).toEqual(['R'])
    expect(outspokenProfile.titleId).toBe('outspoken-thinker')
    expect(quietProfile.statement.en).not.toMatch(/outgoing|fearless/i)
    expect(outspokenProfile.sections.find((section) => section.id === 'approach')?.body.en).toMatch(/directly|plainly|say what you/i)
    trace(quietProfile, quiet)
    trace(outspokenProfile, outspoken)
  })

  it('keeps an ambitious or assertive Hufflepuff inside Hufflepuff', () => {
    const ambitious = houseAnswers('H', 14)
    const slytherin = HOUSE_QUESTIONS.filter((question) => !ambitious[question.id] && pure(question.id, 'S'))
    const first = slytherin[0]
    const second = slytherin.find((question) => question.context !== first.context) ?? slytherin[1]
    ambitious[first.id] = pure(first.id, 'S')!
    ambitious[second.id] = pure(second.id, 'S')!
    const assertive = houseAnswers('H')
    addTrait(assertive, 'expression.direct', 2)
    const ambition = buildProfile(ambitious, 3)
    const voice = buildProfile(assertive, 3)
    expect(ambition.primary).toEqual(['H'])
    expect(ambition.secondary).toBe('S')
    expect(ambition.sections.some((section) => section.id === 'tension' && section.body.en.includes('aspiration'))).toBe(true)
    expect(voice.primary).toEqual(['H'])
    expect(voice.titleId).toBe('plain-spoken')
    expect(voice.statement.en).not.toMatch(/submissive|agreeable/i)
    trace(ambition, ambitious)
    trace(voice, assertive)
  })

  it('explains a conflict instead of forcing one role, and omits a title when expression evidence is thin', () => {
    const conflict = houseAnswers('S')
    addTrait(conflict, 'expression.coordinates', 2)
    addTrait(conflict, 'expression.independent', 2)
    const conflicted = buildProfile(conflict, 6)
    expect(conflicted.titleId).toBeNull()
    expect(conflicted.sections.find((section) => section.id === 'approach')?.body.en).toMatch(/do not collapse into one role/i)
    const thin = houseAnswers('G')
    const thinProfile = buildProfile(thin, 6)
    expect(thinProfile.title).toBeNull()
    expect(thinProfile.headline.en).toMatch(/courage and conviction|do not yet support/i)
    trace(conflicted, conflict)
    trace(thinProfile, thin)
  })

  it('does not change the portrait when only the language or display order would change', () => {
    const selections = houseAnswers('R')
    addTrait(selections, 'expression.options', 2)
    const first = buildProfile(selections, 9)
    const reversed = Object.fromEntries(Object.entries(selections).reverse())
    const second = buildProfile(reversed, 9)
    expect(second.titleId).toBe(first.titleId)
    expect(second.scores).toEqual(first.scores)
    expect(second.letter.map((item) => item.ms).join(' ')).not.toBe(second.letter.map((item) => item.en).join(' '))
    expect(prefer(HOUSE_QUESTIONS[0].id, 'G')).toBe(questionById(HOUSE_QUESTIONS[0].id).options.find((option) => option.house.G === Math.max(...questionById(HOUSE_QUESTIONS[0].id).options.map((option) => option.house.G)))?.id)
  })
})
