import { describe, expect, it } from 'vitest'
import { QUESTIONS } from '../src/data/questions.ts'
import { HOUSE_IDS, type AnswerId, type HouseId } from '../src/types.ts'

const EXPECTED: Record<string, Record<AnswerId, [HouseId, HouseId]>> = {
  Q01: { A: ['G', 'R'], B: ['R', 'S'], C: ['H', 'G'], D: ['S', 'H'] },
  Q02: { A: ['G', 'S'], B: ['R', 'G'], C: ['H', 'R'], D: ['S', 'H'] },
  Q03: { A: ['G', 'S'], B: ['R', 'G'], C: ['H', 'R'], D: ['S', 'H'] },
  Q04: { A: ['G', 'R'], B: ['R', 'H'], C: ['H', 'S'], D: ['S', 'G'] },
  Q05: { A: ['G', 'R'], B: ['R', 'G'], C: ['H', 'S'], D: ['S', 'H'] },
  Q06: { A: ['G', 'S'], B: ['R', 'G'], C: ['H', 'R'], D: ['S', 'H'] },
  Q07: { A: ['G', 'H'], B: ['R', 'S'], C: ['H', 'R'], D: ['S', 'G'] },
  Q08: { A: ['G', 'S'], B: ['R', 'G'], C: ['H', 'R'], D: ['S', 'H'] },
  Q09: { A: ['G', 'H'], B: ['R', 'G'], C: ['H', 'S'], D: ['S', 'R'] },
  Q10: { A: ['G', 'H'], B: ['R', 'G'], C: ['H', 'S'], D: ['S', 'R'] },
  Q11: { A: ['G', 'S'], B: ['R', 'G'], C: ['H', 'R'], D: ['S', 'H'] },
  Q12: { A: ['G', 'S'], B: ['R', 'G'], C: ['H', 'R'], D: ['S', 'H'] },
  Q13: { A: ['G', 'R'], B: ['R', 'S'], C: ['H', 'G'], D: ['S', 'H'] },
  Q14: { A: ['G', 'S'], B: ['R', 'G'], C: ['H', 'R'], D: ['S', 'H'] },
  Q15: { A: ['G', 'S'], B: ['R', 'G'], C: ['H', 'R'], D: ['S', 'H'] },
}

describe('question bank', () => {
  it('contains exactly 15 questions with four answers', () => {
    expect(QUESTIONS).toHaveLength(15)
    for (const question of QUESTIONS) {
      expect(question.answers).toHaveLength(4)
      expect(question.text.en.length).toBeGreaterThan(0)
      expect(question.text.ms.length).toBeGreaterThan(0)
      for (const answer of question.answers) {
        expect(answer.text.en.length).toBeGreaterThan(0)
        expect(answer.text.ms.length).toBeGreaterThan(0)
      }
    }
  })

  it('gives every house one primary and one secondary opportunity', () => {
    for (const question of QUESTIONS) {
      const expected = EXPECTED[question.id]
      const primaries = new Set<HouseId>()
      const secondaries = new Set<HouseId>()
      for (const answer of question.answers) {
        expect([answer.primary, answer.secondary]).toEqual(expected[answer.id])
        expect(answer.primary).not.toBe(answer.secondary)
        primaries.add(answer.primary)
        secondaries.add(answer.secondary)
      }
      expect([...primaries].sort()).toEqual([...HOUSE_IDS].sort())
      expect([...secondaries].sort()).toEqual([...HOUSE_IDS].sort())
    }
  })
})
