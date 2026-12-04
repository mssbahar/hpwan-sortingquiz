import { describe, expect, it } from 'vitest'
import { ASSESSMENT_FORMS } from '../src/data/assessmentForms.ts'
import { AUDIT_NOTES, ALL_QUESTIONS, HOUSE_QUESTIONS, HYBRID_QUESTIONS, MBTI_QUESTIONS, COMPARISON_QUESTIONS } from '../src/data/questionBank.ts'
import { HOUSE_IDS, type HouseId } from '../src/types.ts'
import { MBTI_AXES } from '../src/types/assessment.ts'
import { emptyScores } from '../src/utils/tally.ts'

describe('question bank', () => {
  it('contains the full bilingual bank', () => {
    expect(HOUSE_QUESTIONS).toHaveLength(40)
    expect(HYBRID_QUESTIONS).toHaveLength(60)
    expect(MBTI_QUESTIONS).toHaveLength(40)
    expect(COMPARISON_QUESTIONS).toHaveLength(24)
    expect(ALL_QUESTIONS).toHaveLength(164)
    expect(new Set(ALL_QUESTIONS.map((question) => question.id)).size).toBe(164)
    expect(AUDIT_NOTES).toHaveLength(164)
  })

  it('gives every question four translated answers', () => {
    for (const question of ALL_QUESTIONS) {
      expect(question.answers).toHaveLength(4)
      expect(question.text.en.length).toBeGreaterThan(10)
      expect(question.text.ms.length).toBeGreaterThan(10)
      expect(new Set(question.answers.map((answer) => answer.id))).toEqual(new Set(['A', 'B', 'C', 'D']))
      for (const answer of question.answers) {
        expect(answer.text.en.length).toBeGreaterThan(0)
        expect(answer.text.ms.length).toBeGreaterThan(0)
        expect(answer.evidence.en.length).toBeGreaterThan(0)
        expect(answer.evidence.ms.length).toBeGreaterThan(0)
      }
    }
  })

  it('balances house-only opportunities and hybrid splits', () => {
    for (const question of HOUSE_QUESTIONS) {
      const totals = emptyScores()
      for (const answer of question.answers) {
        expect(HOUSE_IDS.reduce((sum, house) => sum + answer.houseScores[house], 0)).toBe(4)
        for (const house of HOUSE_IDS) totals[house] += answer.houseScores[house]
      }
      expect(totals).toEqual({ G: 4, R: 4, H: 4, S: 4 })
    }
    for (const question of HYBRID_QUESTIONS) {
      const poles = question.answers.map((answer) => answer.mbtiScore)
      expect(poles.filter((score) => score === 1)).toHaveLength(2)
      expect(poles.filter((score) => score === -1)).toHaveLength(2)
      expect(question.answers[0].houseScores).toEqual(question.answers[1].houseScores)
      expect(question.answers[2].houseScores).toEqual(question.answers[3].houseScores)
    }
  })

  it('covers every MBTI axis and house pair', () => {
    for (const axis of MBTI_AXES) {
      expect(HYBRID_QUESTIONS.filter((question) => question.axis === axis)).toHaveLength(15)
      expect(MBTI_QUESTIONS.filter((question) => question.axis === axis)).toHaveLength(10)
    }
    const pairs = ['GR', 'GH', 'GS', 'RH', 'RS', 'HS']
    for (const pair of pairs) {
      expect(COMPARISON_QUESTIONS.filter((question) => question.pair.join('') === pair)).toHaveLength(4)
    }
    for (const question of MBTI_QUESTIONS) {
      expect(question.answers.map((answer) => answer.mbtiScore)).toEqual([2, 1, -1, -2])
    }
  })

  it('prepares balanced 23-question forms', () => {
    expect(ASSESSMENT_FORMS.length).toBeGreaterThanOrEqual(4)
    for (const form of ASSESSMENT_FORMS) {
      expect(form.questionIds).toHaveLength(23)
      expect(new Set(form.questionIds).size).toBe(23)
      expect(form.houseIds).toHaveLength(7)
      expect(form.hybridIds).toHaveLength(12)
      expect(form.mbtiIds).toHaveLength(4)
      const totals = emptyScores()
      for (const id of [...form.houseIds, ...form.hybridIds]) {
        const question = ALL_QUESTIONS.find((item) => item.id === id)
        if (!question || (question.type !== 'house' && question.type !== 'hybrid')) throw new Error(id)
        for (const answer of question.answers) {
          for (const house of HOUSE_IDS) totals[house as HouseId] += answer.houseScores[house]
        }
      }
      expect(totals).toEqual({ G: 76, R: 76, H: 76, S: 76 })
      for (const axis of MBTI_AXES) {
        expect(form.hybridIds.filter((id) => HYBRID_QUESTIONS.find((question) => question.id === id)?.axis === axis)).toHaveLength(3)
        expect(form.mbtiIds.filter((id) => MBTI_QUESTIONS.find((question) => question.id === id)?.axis === axis)).toHaveLength(1)
      }
    }
  })
})
