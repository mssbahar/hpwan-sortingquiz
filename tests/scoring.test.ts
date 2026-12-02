import { describe, expect, it } from 'vitest'
import { QUESTIONS } from '../src/data/questions.ts'
import { shuffle } from '../src/utils/shuffle.ts'
import { largestRemainderPercentages, resolveMatch, resultFromSelections, scoreSelections, emptyTally } from '../src/utils/scoring.ts'
import type { AnswerId, HouseId } from '../src/types.ts'

function allOf(answerId: AnswerId): Record<string, AnswerId> {
  return Object.fromEntries(QUESTIONS.map((question) => [question.id, answerId]))
}

describe('scoring', () => {
  it('allocates exactly 60 points from final answers', () => {
    for (const answerId of ['A', 'B', 'C', 'D'] as AnswerId[]) {
      const result = scoreSelections(allOf(answerId))
      expect(result.total).toBe(60)
      expect(Object.values(result.scores).reduce((sum, score) => sum + score, 0)).toBe(60)
    }
  })

  it('does not duplicate points when an answer changes', () => {
    const first = scoreSelections(allOf('A'))
    const changed = scoreSelections({ ...allOf('A'), Q01: 'C' })
    expect(changed.total).toBe(first.total)
    expect(changed.scores.G).toBe(first.scores.G - 3 + 1)
    expect(changed.primaryCounts.G).toBe(first.primaryCounts.G - 1)
    expect(changed.primaryCounts.H).toBe(first.primaryCounts.H + 1)
  })

  it('keeps the same score after question and answer order changes', () => {
    const selections = allOf('B')
    const direct = scoreSelections(selections)
    const questionOrder = shuffle(QUESTIONS.map((question) => question.id), () => 0.42)
    const scores = emptyTally()
    for (const questionId of questionOrder) {
      const question = QUESTIONS.find((item) => item.id === questionId)
      const displayed = shuffle(question?.answers ?? [], () => 0.17)
      const chosen = displayed.find((answer) => answer.id === selections[questionId])
      if (!chosen) throw new Error('missing answer')
      scores[chosen.primary] += 3
      scores[chosen.secondary] += 1
    }
    expect(scores).toEqual(direct.scores)
  })

  it('makes displayed percentages add up to 100', () => {
    const result = resultFromSelections(allOf('D'))
    expect(Object.values(result.percentages).reduce((sum, value) => sum + value, 0)).toBe(100)
    const rounded = largestRemainderPercentages(
      { G: 16, R: 16, H: 14, S: 14 },
      { G: 4, R: 4, H: 4, S: 3 },
      60,
    )
    expect(rounded).toEqual({ G: 27, R: 27, H: 23, S: 23 })
  })

  it('resolves exact ties by primary count, then as a joint match', () => {
    const joint = resolveMatch({
      scores: { G: 20, R: 20, H: 10, S: 10 },
      primaryCounts: { G: 5, R: 5, H: 3, S: 2 },
      total: 60,
    })
    expect(joint.primary).toEqual(['G', 'R'])
    expect(joint.secondary).toEqual(['H'])
    expect(joint.closeMatch).toBe(false)

    const broken = resolveMatch({
      scores: { G: 20, R: 20, H: 12, S: 8 },
      primaryCounts: { G: 6, R: 4, H: 3, S: 2 },
      total: 60,
    })
    expect(broken.primary).toEqual(['G'])
    expect(broken.secondary).toEqual(['R'])
    expect(broken.closeMatch).toBe(true)
  })

  it('marks a unique leader within 3 points as a close match', () => {
    const close = resolveMatch({
      scores: { G: 24, R: 21, H: 9, S: 6 },
      primaryCounts: { G: 6, R: 5, H: 2, S: 2 },
      total: 60,
    })
    expect(close.primary).toEqual(['G'])
    expect(close.closeMatch).toBe(true)

    const clear = resolveMatch({
      scores: { G: 30, R: 18, H: 8, S: 4 },
      primaryCounts: { G: 8, R: 4, H: 2, S: 1 },
      total: 60,
    })
    expect(clear.closeMatch).toBe(false)
  })

  it('uses primary count only as a display tie-break for equal remainders', () => {
    const percentages = largestRemainderPercentages(
      { G: 30, R: 10, H: 10, S: 10 },
      { G: 8, R: 1, H: 4, S: 2 },
      60,
    )
    expect(percentages).toEqual({ G: 50, R: 16, H: 17, S: 17 })
  })
})
