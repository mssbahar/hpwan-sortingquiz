import { describe, expect, it } from 'vitest'
import { ASSESSMENT_FORMS } from '../src/data/assessmentForms.ts'
import { questionById } from '../src/data/questionBank.ts'
import type { AnswerId, HouseId } from '../src/types.ts'
import type { MbtiAxis } from '../src/types/assessment.ts'
import { chooseAdaptive } from '../src/utils/adaptiveEngine.ts'
import { buildProfile } from '../src/utils/personalityAnalysis.ts'
import { answerOrderFor, type AttemptState } from '../src/utils/storage.ts'

const FIRST: Record<MbtiAxis, string> = { EI: 'E', SN: 'S', TF: 'T', JP: 'J' }
const BANNED = ['mood you drop', 'question itself is company', 'real shape of a thing', 'someone else arranged', 'Saya tahu anda di mana', 'mood yang anda buang']

function signFor(axis: MbtiAxis, letter: string): number {
  return letter === FIRST[axis] ? 1 : -1
}

function pick(id: string, target: HouseId, code: string): AnswerId {
  const question = questionById(id)
  const index = ['EI', 'SN', 'TF', 'JP'].indexOf('axis' in question ? question.axis : '')
  if (question.type === 'mbti') return signFor(question.axis, code[index]) > 0 ? 'A' : 'D'
  if (question.type === 'hybrid') {
    const want = signFor(question.axis, code[['EI', 'SN', 'TF', 'JP'].indexOf(question.axis)])
    const ranked = question.answers.filter((answer) => Math.sign(answer.mbtiScore) === want).sort((a, b) => b.houseScores[target] - a.houseScores[target] || a.id.localeCompare(b.id))
    return ranked[0].id
  }
  if (question.type === 'house') {
    return [...question.answers].sort((a, b) => b.houseScores[target] - a.houseScores[target] || a.id.localeCompare(b.id))[0].id
  }
  return question.pair[0] === target ? 'A' : 'D'
}

function attempt(target: HouseId, code: string, formIndex: number, seed: number): AttemptState {
  const form = ASSESSMENT_FORMS[formIndex]
  const selections: Record<string, AnswerId> = {}
  for (const id of form.questionIds) selections[id] = pick(id, target, code)
  const first = chooseAdaptive({ selections, usedIds: form.questionIds, seed, slot: 0 })
  selections[first.id] = pick(first.id, target, code)
  const second = chooseAdaptive({ selections, usedIds: [...form.questionIds, first.id], seed, slot: 1 })
  selections[second.id] = pick(second.id, target, code)
  const answerOrder: AttemptState['answerOrder'] = {}
  for (const id of Object.keys(selections)) answerOrder[id] = answerOrderFor(seed, id)
  return { schemaVersion: 4, seed, formId: form.id, coreOrder: [...form.questionIds], answerOrder, selections, index: 24, adaptive: [first, second], revealStage: 'combined', ceremonySeen: true, mbtiCeremonySeen: true }
}

describe('thinking and feeling', () => {
  const pairs: [HouseId, string, string][] = [
    ['G', 'INTJ', 'INFJ'],
    ['R', 'ENTP', 'ENFP'],
    ['H', 'ISTJ', 'ISFJ'],
    ['S', 'ENTJ', 'ENFJ'],
  ]

  it('changes the statement and the letter when the answers support a clear T or F', () => {
    for (const [house, thinking, feeling] of pairs) {
      for (const formIndex of [0, 1]) {
        const left = buildProfile(attempt(house, thinking, formIndex, 7).selections, 7)
        const right = buildProfile(attempt(house, feeling, formIndex, 7).selections, 7)
        expect(left.mbti.axes.TF.letter).toBe('T')
        expect(right.mbti.axes.TF.letter).toBe('F')
        expect(left.story.statement.en).not.toBe(right.story.statement.en)
        expect(left.story.statement.ms).not.toBe(right.story.statement.ms)
        expect(left.story.hat.map((part) => part.en).join('\n')).not.toBe(right.story.hat.map((part) => part.en).join('\n'))
        const letter = `${left.story.hat.map((part) => part.en).join(' ')} ${right.story.hat.map((part) => part.en).join(' ')} ${left.story.hat.map((part) => part.ms).join(' ')}`
        for (const phrase of BANNED) expect(letter).not.toContain(phrase)
        if (!left.close) expect(left.story.hat.map((part) => part.en).join(' ')).not.toMatch(/was close/i)
        if (!right.close) expect(right.story.hat.map((part) => part.en).join(' ')).not.toMatch(/was close/i)
      }
    }
  })
})
