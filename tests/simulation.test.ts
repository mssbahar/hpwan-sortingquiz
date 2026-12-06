import { writeFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ASSESSMENT_FORMS, questionById } from '../src/data/questionBank.ts'
import { HOUSE_IDS } from '../src/types.ts'
import { chooseAdaptive } from '../src/utils/adaptiveEngine.ts'
import { closeHouses, primaryHouses, scoreHouse } from '../src/utils/houseScoring.ts'
import { mulberry32 } from '../src/utils/random.ts'

const RUNS = 100_000

describe('uniform response simulation', () => {
  it('runs 100000 seeded attempts and records the numerical distribution', () => {
    const wins: Record<string, number> = { G: 0, R: 0, H: 0, S: 0, joint: 0 }
    const closeSizes = [0, 0, 0, 0, 0]
    const adaptive = { house: 0, expression: 0, comparison: 0 }
    let changed = 0
    let exactTies = 0
    for (let index = 0; index < RUNS; index += 1) {
      const seed = index + 1
      const random = mulberry32(seed)
      const form = ASSESSMENT_FORMS[index % ASSESSMENT_FORMS.length]
      const selections: Record<string, string> = {}
      for (const id of form.questionIds) {
        const question = questionById(id)
        selections[id] = question.options[Math.floor(random() * 4)].id
      }
      const corePrimary = primaryHouses(scoreHouse(selections).scores).join('')
      const used = [...form.questionIds]
      for (let slot = 0; slot < 4; slot += 1) {
        const choice = chooseAdaptive({ selections, usedIds: used, seed, slot: slot as 0 | 1 | 2 | 3 })
        if (used.includes(choice.id)) throw new Error(`Repeated ${choice.id}`)
        used.push(choice.id)
        adaptive[questionById(choice.id).kind] += 1
        const question = questionById(choice.id)
        selections[choice.id] = question.options[Math.floor(random() * 4)].id
      }
      if (new Set(used).size !== 25) throw new Error('Attempt did not contain 25 questions')
      const scored = scoreHouse(selections)
      const primary = primaryHouses(scored.scores)
      if (primary.length > 1) {
        wins.joint += 1
        exactTies += 1
      } else if (primary[0]) wins[primary[0]] += 1
      closeSizes[closeHouses(scored).length] += 1
      if (primary.join('') !== corePrimary) changed += 1
      expect(HOUSE_IDS.reduce((sum, house) => sum + scored.scores[house], 0)).toBe(scored.allocated)
    }
    const report = {
      method: '100000 uniform seeded attempts. Each core form is used in rotation. Every option is chosen with equal probability. This is a numerical check of the selector and score totals, not a model of real answers and not a human recognition test.',
      runs: RUNS,
      bankVersion: 5,
      scoringVersion: 5,
      wins,
      exactTies,
      closeSetSizes: {
        one: closeSizes[1],
        two: closeSizes[2],
        three: closeSizes[3],
        four: closeSizes[4],
      },
      adaptiveQuestions: adaptive,
      coreToFinalLeaderChanges: changed,
    }
    writeFileSync('docs/simulation-v5-results.json', `${JSON.stringify(report, null, 2)}\n`)
    expect(wins.G + wins.R + wins.H + wins.S + wins.joint).toBe(RUNS)
    expect(adaptive.house + adaptive.expression + adaptive.comparison).toBe(RUNS * 4)
  }, 180_000)
})
