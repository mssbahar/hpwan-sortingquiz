import { describe, expect, it } from 'vitest'
import { ASSESSMENT_FORMS, COMPARISON_QUESTIONS, EXPRESSION_QUESTIONS, HOUSE_QUESTIONS, questionById } from '../src/data/questionBank.ts'
import { HOUSE_IDS, type HouseId } from '../src/types.ts'
import { chooseAdaptive } from '../src/utils/adaptiveEngine.ts'
import { closeHouses, largestRemainder, primaryHouses, scoreHouse, secondaryHouse } from '../src/utils/houseScoring.ts'
import { answerQuestion, createAttempt, moveTo } from '../src/utils/storage.ts'
import { mulberry32 } from '../src/utils/random.ts'

function prefer(questionId: string, house: HouseId): string {
  const question = questionById(questionId)
  return [...question.options].sort((left, right) => right.house[house] - left.house[house] || left.id.localeCompare(right.id))[0].id
}

function optionFor(questionId: string, house: HouseId, points: number): string | null {
  const match = questionById(questionId).options.find((option) => option.house[house] === points && HOUSE_IDS.every((item) => item === house || option.house[item] === 0))
  return match?.id ?? null
}

describe('House scoring', () => {
  it('keeps an exact top tie as a joint match', () => {
    const selections: Record<string, string> = {}
    const pool = HOUSE_QUESTIONS.slice(0, 16)
    pool.forEach((question, index) => {
      const house = index < 8 ? 'G' : 'R'
      selections[question.id] = prefer(question.id, house)
    })
    const scored = scoreHouse(selections)
    expect(scored.scores.G).toBe(scored.scores.R)
    expect(scored.scores.G).toBeGreaterThan(scored.scores.H)
    expect(primaryHouses(scored.scores)).toEqual(['G', 'R'])
    expect(scored.total).toBe(scored.allocated)
  })

  it('marks a small raw gap as close and a wide gap as clear', () => {
    const mixed = HOUSE_QUESTIONS.filter((question) => question.options.some((option) => option.house.G === 2 && option.house.R === 2))
    const pure = HOUSE_QUESTIONS.filter((question) => question.options.some((option) => option.house.G === 4))
    const selections: Record<string, string> = {}
    mixed.slice(0, 3).forEach((question) => {
      selections[question.id] = question.options.find((option) => option.house.G === 2 && option.house.R === 2)!.id
    })
    pure.filter((question) => !selections[question.id]).slice(0, 6).forEach((question) => {
      selections[question.id] = optionFor(question.id, 'G', 4)!
    })
    pure.filter((question) => !selections[question.id]).slice(0, 7).forEach((question) => {
      selections[question.id] = optionFor(question.id, 'R', 4)!
    })
    const close = scoreHouse(selections)
    expect(Object.keys(selections)).toHaveLength(16)
    expect(Math.abs(close.scores.G - close.scores.R)).toBe(4)
    expect(closeHouses(close).sort()).toEqual(['G', 'R'])
    const clear: Record<string, string> = {}
    HOUSE_QUESTIONS.slice(0, 16).forEach((question) => {
      clear[question.id] = prefer(question.id, 'S')
    })
    const slytherin = scoreHouse(clear)
    expect(primaryHouses(slytherin.scores)).toEqual(['S'])
    expect(closeHouses(slytherin)).toEqual(['S'])
    const shares = largestRemainder(slytherin.scores, slytherin.allocated, 3)
    expect(HOUSE_IDS.reduce((sum, house) => sum + shares[house], 0)).toBe(100)
  })

  it('names a secondary House only with two contexts', () => {
    const selections: Record<string, string> = {}
    const pool = HOUSE_QUESTIONS.filter((question) => question.options.some((option) => option.house.H === 4))
    pool.slice(0, 14).forEach((question) => {
      selections[question.id] = optionFor(question.id, 'H', 4)!
    })
    const slytherin = pool.filter((question) => !selections[question.id] && optionFor(question.id, 'S', 4))
    const first = slytherin.find((question) => question.context === 'friends') ?? slytherin[0]
    const second = slytherin.find((question) => question.context !== first.context) ?? slytherin[1]
    selections[first.id] = optionFor(first.id, 'S', 4)!
    selections[second.id] = optionFor(second.id, 'S', 4)!
    const scored = scoreHouse(selections)
    expect(primaryHouses(scored.scores)).toEqual(['H'])
    expect(secondaryHouse(selections, scored.scores, ['H'])).toBe('S')
    const thin = { ...selections }
    delete thin[second.id]
    thin[first.id] = optionFor(first.id, 'S', 4)!
    const replacement = pool.find((question) => !thin[question.id])
    if (replacement) thin[replacement.id] = optionFor(replacement.id, 'H', 4)!
    const thinScore = scoreHouse(thin)
    expect(secondaryHouse(thin, thinScore.scores, primaryHouses(thinScore.scores))).toBeNull()
  })

  it('does not let expression or comparison change House totals', () => {
    const selections: Record<string, string> = {}
    HOUSE_QUESTIONS.slice(0, 16).forEach((question) => {
      selections[question.id] = prefer(question.id, 'G')
    })
    const before = scoreHouse(selections)
    selections[EXPRESSION_QUESTIONS[0].id] = EXPRESSION_QUESTIONS[0].options[1].id
    selections[COMPARISON_QUESTIONS[0].id] = COMPARISON_QUESTIONS[0].options[3].id
    const after = scoreHouse(selections)
    expect(after.scores).toEqual(before.scores)
    expect(after.allocated).toBe(before.allocated)
    const ordered = [...EXPRESSION_QUESTIONS[0].options].reverse()
    expect(scoreHouse({ [EXPRESSION_QUESTIONS[0].id]: ordered[0].id }).scores).toEqual({ G: 0, R: 0, H: 0, S: 0 })
  })
})

describe('adaptive selection', () => {
  it('asks for expression when the House lead is clear and always ends on expression', () => {
    const form = ASSESSMENT_FORMS[0]
    const selections: Record<string, string> = {}
    for (const id of form.questionIds) {
      const question = questionById(id)
      selections[id] = question.kind === 'house' ? prefer(id, 'S') : question.options[1].id
    }
    const used = [...form.questionIds]
    const reasons: string[] = []
    for (let slot = 0 as 0 | 1 | 2 | 3; slot < 4; slot = (slot + 1) as 0 | 1 | 2 | 3) {
      const choice = chooseAdaptive({ selections, usedIds: used, seed: 11, slot })
      expect(used).not.toContain(choice.id)
      reasons.push(choice.reason)
      used.push(choice.id)
      const question = questionById(choice.id)
      if (slot < 3) expect(question.kind).toBe('expression')
      selections[choice.id] = question.options[0].id
    }
    expect(questionById(used[used.length - 1]).kind).toBe('expression')
    expect(new Set(used).size).toBe(25)
    expect(reasons[3].startsWith('q25-expression')).toBe(true)
  })

  it('uses a general House item for a close pair and a comparison only on question 24 when separators are gone', () => {
    const selections: Record<string, string> = {}
    const mixed = HOUSE_QUESTIONS.filter((question) => question.options.some((option) => option.house.G === 2 && option.house.R === 2))
    const pureG = HOUSE_QUESTIONS.filter((question) => optionFor(question.id, 'G', 4))
    mixed.slice(0, 3).forEach((question) => {
      selections[question.id] = question.options.find((option) => option.house.G === 2 && option.house.R === 2)!.id
    })
    pureG.filter((question) => !selections[question.id]).slice(0, 6).forEach((question) => {
      selections[question.id] = optionFor(question.id, 'G', 4)!
    })
    pureG.filter((question) => !selections[question.id]).slice(0, 7).forEach((question) => {
      selections[question.id] = optionFor(question.id, 'R', 4)!
    })
    const early = chooseAdaptive({ selections, usedIds: Object.keys(selections), seed: 4, slot: 0 })
    expect(questionById(early.id).kind).toBe('house')
    const exhausted = chooseAdaptive({
      selections,
      usedIds: HOUSE_QUESTIONS.map((question) => question.id),
      seed: 4,
      slot: 2,
    })
    expect(questionById(exhausted.id).kind).toBe('comparison')
    const final = chooseAdaptive({
      selections,
      usedIds: HOUSE_QUESTIONS.map((question) => question.id),
      seed: 4,
      slot: 3,
    })
    expect(questionById(final.id).kind).toBe('expression')
  })

  it('drops later adaptive answers when an earlier answer changes', () => {
    let attempt = createAttempt(() => 0.4)
    for (const id of attempt.coreOrder) attempt = answerQuestion(attempt, id, questionById(id).options[0].id)
    attempt = moveTo(attempt, 24)
    expect(attempt.adaptive.every((slot) => slot)).toBe(true)
    const firstAdaptive = attempt.adaptive[0]?.id
    expect(firstAdaptive).toBeTruthy()
    attempt = answerQuestion(attempt, attempt.coreOrder[0], questionById(attempt.coreOrder[0]).options[1].id)
    expect(attempt.adaptive).toEqual([null, null, null, null])
    attempt = moveTo(attempt, 22)
    expect(attempt.adaptive[0]).toBeTruthy()
    expect(attempt.adaptive[2]).toBeNull()
    const kept = attempt.adaptive[0]
    attempt = answerQuestion(attempt, kept!.id, questionById(kept!.id).options[0].id)
    expect(attempt.adaptive[0]?.id).toBe(kept?.id)
    expect(attempt.adaptive[1]).toBeNull()
  })

  it('does not repeat a question across 200 seeded attempts', () => {
    for (let index = 0; index < 200; index += 1) {
      const random = mulberry32(index + 1)
      let attempt = createAttempt(random)
      for (const id of attempt.coreOrder) {
        const question = questionById(id)
        attempt = answerQuestion(attempt, id, question.options[Math.floor(random() * 4)].id)
      }
      for (let slot = 0; slot < 4; slot += 1) {
        attempt = moveTo(attempt, 21 + slot)
        const chosen = attempt.adaptive[slot]
        if (!chosen) throw new Error('missing adaptive')
        const question = questionById(chosen.id)
        attempt = answerQuestion(attempt, chosen.id, question.options[Math.floor(random() * 4)].id)
      }
      const ids = [...attempt.coreOrder, ...attempt.adaptive.map((slot) => slot?.id)]
      expect(new Set(ids).size).toBe(25)
    }
  })
})
