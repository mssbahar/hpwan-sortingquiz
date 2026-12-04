import { describe, expect, it } from 'vitest'
import { PILOT_EXAMPLES } from '../src/data/pilotExamples.ts'
import { scoreHouse } from '../src/utils/houseScoring.ts'
import { scoreMbti } from '../src/utils/mbtiScoring.ts'
import { buildProfile } from '../src/utils/personalityAnalysis.ts'
import { isComplete } from '../src/utils/storage.ts'

describe('pilot examples', () => {
  it('saves complete attempts and keeps the two Gryffindor results apart', () => {
    expect(PILOT_EXAMPLES.map((example) => example.id)).toEqual(expect.arrayContaining(['close', 'joint', 'refined', 'slight-thinking', 'tied-thinking']))
    for (const example of PILOT_EXAMPLES) {
      expect(isComplete(example.attempt)).toBe(true)
      const profile = buildProfile(example.attempt.selections, example.attempt.seed)
      expect(profile.story.statement.en.length).toBeGreaterThan(20)
      expect(profile.story.statement.ms.length).toBeGreaterThan(20)
      expect(profile.story.hat.length).toBeGreaterThan(0)
    }
    const belief = PILOT_EXAMPLES.find((example) => example.id === 'gryffindor-belief')
    const promise = PILOT_EXAMPLES.find((example) => example.id === 'gryffindor-promise')
    expect(belief && promise).toBeTruthy()
    expect(buildProfile(belief!.attempt.selections, belief!.attempt.seed).mbti.code).toBe('INTJ')
    expect(buildProfile(promise!.attempt.selections, promise!.attempt.seed).mbti.code).toBe('INTJ')
    expect(buildProfile(belief!.attempt.selections, belief!.attempt.seed).story.statement.en)
      .not.toBe(buildProfile(promise!.attempt.selections, promise!.attempt.seed).story.statement.en)
    const beliefHouse = scoreHouse(belief!.attempt.selections).scores
    const promiseHouse = scoreHouse(promise!.attempt.selections).scores
    expect(beliefHouse.G).not.toBe(promiseHouse.G)
  })

  it('includes a slight MBTI axis when the sheet can produce one', () => {
    const slight = PILOT_EXAMPLES.find((example) => example.id === 'slight-thinking')
    expect(slight).toBeTruthy()
    const mbti = scoreMbti(slight!.attempt.selections, slight!.attempt.seed)
    expect(mbti.axes.TF.band).toBe('slight')
    const tied = PILOT_EXAMPLES.find((example) => example.id === 'tied-thinking')
    expect(tied).toBeTruthy()
    expect(scoreMbti(tied!.attempt.selections, tied!.attempt.seed).axes.TF.band).toBe('undetermined')
  })
})
