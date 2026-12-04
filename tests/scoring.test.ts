import { describe, expect, it } from 'vitest'
import { ASSESSMENT_FORMS } from '../src/data/assessmentForms.ts'
import { BASE_ARCHETYPES } from '../src/data/combinedArchetypes.ts'
import { questionById } from '../src/data/questionBank.ts'
import { chooseAdaptive } from '../src/utils/adaptiveEngine.ts'
import { refineHouse, scoreComparisons } from '../src/utils/comparisonScoring.ts'
import { largestRemainder, scoreHouse } from '../src/utils/houseScoring.ts'
import { scoreMbti } from '../src/utils/mbtiScoring.ts'
import { buildProfile, chooseArchetype } from '../src/utils/personalityAnalysis.ts'
import { createAttempt, loadAttempt, saveAttempt } from '../src/utils/storage.ts'
import type { AnswerId } from '../src/types.ts'

function answerAll(form = ASSESSMENT_FORMS[0], choice: AnswerId = 'A'): Record<string, AnswerId> {
  return Object.fromEntries(form.questionIds.map((id) => [id, choice]))
}

describe('scoring', () => {
  it('allocates four points per general house answer and 76 across a core form', () => {
    const scored = scoreHouse(answerAll())
    expect(scored.answered).toBe(19)
    expect(scored.total).toBe(76)
  })

  it('keeps the same score when answer order changes', () => {
    const selections = answerAll(ASSESSMENT_FORMS[0], 'C')
    const direct = scoreHouse(selections)
    const reversed = scoreHouse(Object.fromEntries(Object.entries(selections).reverse()))
    expect(reversed.scores).toEqual(direct.scores)
  })

  it('makes percentages add to 100 without using a fixed house winner', () => {
    const percentages = largestRemainder({ G: 20, R: 20, H: 18, S: 18 }, 76, 3)
    expect(Object.values(percentages).reduce((sum, value) => sum + value, 0)).toBe(100)
  })

  it('does not let MBTI change the house leader', () => {
    const selections = answerAll()
    const before = scoreHouse(selections).scores
    const mbti = scoreMbti(selections)
    expect(scoreHouse(selections).scores).toEqual(before)
    expect(mbti.code).toMatch(/^[EISNTFJPX]{4}$/)
  })

  it('reaches every personality letter direction', () => {
    const positive = answerAll(ASSESSMENT_FORMS[1], 'A')
    const negative = answerAll(ASSESSMENT_FORMS[1], 'D')
    expect(scoreMbti(positive).code).not.toBe(scoreMbti(negative).code)
    expect(scoreMbti(positive).axes.EI.letter).not.toBe('X')
  })

  it('does not let one comparison replace the house leader', () => {
    const selections = answerAll()
    const house = scoreHouse(selections)
    const comparison = questionById('CMP-GR-01')
    if (comparison.type !== 'comparison') throw new Error('missing comparison')
    const withOne = { ...selections, [comparison.id]: 'D' as AnswerId }
    const refined = refineHouse(scoreHouse(withOne), scoreComparisons(withOne))
    expect(refined.primary).toEqual(refineHouse(house, []).primary)
    expect(scoreHouse(withOne).total).toBe(house.total)
  })

  it('supports all 64 base titles and different titles for different patterns', () => {
    expect(Object.keys(BASE_ARCHETYPES)).toHaveLength(64)
    const calculated = chooseArchetype(['S'], 'INTJ')
    const protector = chooseArchetype(['S'], 'INTJ', 'curiosity')
    expect(calculated.en).not.toBe(protector.en)
  })

  it('builds a profile from evidence without using MBTI as a house tie-break', () => {
    const profile = buildProfile(answerAll(ASSESSMENT_FORMS[2], 'B'), 11)
    expect(profile.primary.length).toBeGreaterThan(0)
    expect(profile.why.length).toBeGreaterThan(0)
    expect(profile.hat.map((part) => part.en).join(' ').length).toBeGreaterThan(40)
    expect(profile.story.statement.en.length).toBeGreaterThan(20)
    expect(profile.story.discoveries.length).toBeGreaterThan(0)
    expect(profile.hat[0].ms.length).toBeGreaterThan(20)
  })

  it('chooses adaptive questions inside the 25-slot journey and drops stale ones', () => {
    const attempt = createAttempt(() => 0.2)
    const selections = Object.fromEntries(attempt.coreOrder.map((id) => [id, 'A' as AnswerId]))
    const first = chooseAdaptive({ selections, usedIds: attempt.coreOrder, seed: attempt.seed, slot: 0 })
    const second = chooseAdaptive({
      selections: { ...selections, [first.id]: 'A' },
      usedIds: [...attempt.coreOrder, first.id],
      seed: attempt.seed,
      slot: 1,
    })
    expect(first.id).not.toBe(second.id)
    expect(attempt.coreOrder).not.toContain(first.id)
    saveAttempt({ ...attempt, selections, adaptive: [first, second], index: 24 })
    expect(loadAttempt()?.adaptive[1]?.id).toBe(second.id)
    saveAttempt({ ...attempt, schemaVersion: 3 } as never)
    expect(loadAttempt()).toBeNull()
  })
})
