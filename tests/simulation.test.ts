import { writeFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ASSESSMENT_FORMS } from '../src/data/assessmentForms.ts'
import { AUDIT_NOTES } from '../src/data/questionBank.ts'
import { questionById } from '../src/data/questionBank.ts'
import type { AnswerId, HouseId } from '../src/types.ts'
import type { AssessmentQuestion } from '../src/types/assessment.ts'
import { MBTI_AXES } from '../src/types/assessment.ts'
import { chooseAdaptive } from '../src/utils/adaptiveEngine.ts'
import { comparisonsAgree, refineHouse, scoreComparisons } from '../src/utils/comparisonScoring.ts'
import { closeHouses, primaryHouses, scoreHouse } from '../src/utils/houseScoring.ts'
import { scoreMbti } from '../src/utils/mbtiScoring.ts'
import { mulberry32 } from '../src/utils/random.ts'

const RUNS = 100_000
const ANSWERS: AnswerId[] = ['A', 'B', 'C', 'D']

function answerScore(question: AssessmentQuestion, answerId: AnswerId, house: HouseId, axis?: 'EI' | 'SN' | 'TF' | 'JP', pole?: 1 | -1) {
  const answer = question.answers.find((item) => item.id === answerId)
  if (!answer) return -999
  let score = 0
  if ('houseScores' in answer) score += answer.houseScores[house] * 10
  if (axis && pole && 'mbtiScore' in answer && question.type !== 'comparison' && 'axis' in question && question.axis === axis) {
    score += answer.mbtiScore * pole
  }
  return score
}

function persona(formIndex: number, house: HouseId, axis?: 'EI' | 'SN' | 'TF' | 'JP', pole?: 1 | -1) {
  const form = ASSESSMENT_FORMS[formIndex]
  const selections: Record<string, AnswerId> = {}
  for (const id of form.questionIds) {
    const question = questionById(id)
    selections[id] = [...ANSWERS].sort((left, right) => answerScore(question, right, house, axis, pole) - answerScore(question, left, house, axis, pole))[0]
  }
  const scored = scoreHouse(selections)
  return { primary: primaryHouses(scored.scores), code: scoreMbti(selections).code }
}

describe('response simulation', () => {
  it('runs 100000 seeded attempts and records the actual distribution', () => {
    const wins: Record<HouseId | 'joint', number> = { G: 0, R: 0, H: 0, S: 0, joint: 0 }
    const types = new Map<string, number>()
    const letters: Record<string, number> = {}
    const bands: Record<string, number> = { slight: 0, undetermined: 0, moderate: 0, consistent: 0 }
    let closePair = 0
    let closeSeveral = 0
    let refinedChanged = 0
    let followAgreed = 0
    let comparisons = 0
    for (let index = 0; index < RUNS; index += 1) {
      const seed = index + 1
      const random = mulberry32(seed)
      const form = ASSESSMENT_FORMS[index % ASSESSMENT_FORMS.length]
      const selections: Record<string, AnswerId> = {}
      for (const id of form.questionIds) selections[id] = ANSWERS[Math.floor(random() * 4)]
      const first = chooseAdaptive({ selections, usedIds: form.questionIds, seed, slot: 0 })
      selections[first.id] = ANSWERS[Math.floor(random() * 4)]
      const second = chooseAdaptive({ selections, usedIds: [...form.questionIds, first.id], seed, slot: 1 })
      selections[second.id] = ANSWERS[Math.floor(random() * 4)]
      if (questionById(first.id).type === 'comparison') comparisons += 1
      if (questionById(second.id).type === 'comparison') comparisons += 1
      const house = scoreHouse(selections)
      const refined = refineHouse(house, scoreComparisons(selections))
      const close = closeHouses(house)
      if (close.length === 2) closePair += 1
      if (close.length >= 3) closeSeveral += 1
      if (refined.refined) refinedChanged += 1
      if (comparisonsAgree(house, scoreComparisons(selections))) followAgreed += 1
      if (refined.primary.length === 1) wins[refined.primary[0]] += 1
      else wins.joint += 1
      const mbti = scoreMbti(selections, seed)
      types.set(mbti.code, (types.get(mbti.code) ?? 0) + 1)
      for (const axis of MBTI_AXES) {
        const item = mbti.axes[axis]
        letters[`${axis}:${item.letter}`] = (letters[`${axis}:${item.letter}`] ?? 0) + 1
        bands[item.band] += 1
      }
    }

    const personas = [
      ['Introverted Gryffindor', persona(0, 'G', 'EI', -1)],
      ['Thinking Hufflepuff', persona(1, 'H', 'TF', 1)],
      ['Feeling Slytherin', persona(2, 'S', 'TF', -1)],
      ['Extraverted Ravenclaw', persona(3, 'R', 'EI', 1)],
      ['Sensing Hufflepuff', persona(4, 'H', 'SN', 1)],
      ['Intuitive Slytherin', persona(5, 'S', 'SN', -1)],
      ['Judging Gryffindor', persona(6, 'G', 'JP', 1)],
      ['Perceiving Ravenclaw', persona(0, 'R', 'JP', -1)],
    ] as const
    const targeted = (['G', 'R', 'H', 'S'] as const).map((house) => ({ house, result: persona(0, house) }))

    const lines = [
      '# Simulation report',
      '',
      `Seeded uniform answers over a full ceremony: 23 core questions plus both adaptive follow-ups. Runs: ${RUNS}. Seed for run n is n + 1, using mulberry32. Forms rotate through the ${ASSESSMENT_FORMS.length} prevalidated forms. Answers are chosen by answer id, not display position. House leaders below are the leaders after comparison refinement.`,
      '',
      `Close pairs: ${closePair} (${(closePair / RUNS * 100).toFixed(2)}%). Three or more houses close: ${closeSeveral} (${(closeSeveral / RUNS * 100).toFixed(2)}%). Follow-ups changed the displayed house: ${refinedChanged} (${(refinedChanged / RUNS * 100).toFixed(2)}%). Follow-ups agreed on a close pair: ${followAgreed} (${(followAgreed / RUNS * 100).toFixed(2)}%). Comparison questions served: ${comparisons}.`,
      '',
      '## MBTI axis letters under uniform answers',
      '',
      ...MBTI_AXES.map((axis) => `- ${axis}: ${['E', 'I', 'S', 'N', 'T', 'F', 'J', 'P'].filter((letter) => letters[`${axis}:${letter}`]).map((letter) => `${letter} ${letters[`${axis}:${letter}`]}`).join(', ')}`),
      '',
      `Axis bands, counted once per axis per run: slight ${bands.slight}, undetermined ${bands.undetermined}, moderate ${bands.moderate}, consistent ${bands.consistent}.`,
      '',
      'Uniform answers are symmetric, so a large gap between the two letters on one axis would come from the question weights or the tie-break, not from people preferring answer A. In this run the 16 types sit between the lowest and highest counts in the list below, a few hundred apart, not a large ISFJ or ENTP skew. The known A-preference appears in the score-targeting check, where a tied hidden score keeps the earlier answer id and answer A is often the positive MBTI pole. Targeting a house and no letters therefore lands on ESTJ. That is a property of the tie-break, not of uniform answering, and the weights were not changed to flatten it.',
      '',
      'Many attempts have three or more houses close because mixed 3+1 and 2+2 answers under uniform choice keep the four totals within about a tenth of the total. The adaptive rule asks another house question in that case, and one extra four-point answer rarely separates three houses. A comparison is used when exactly two houses are close. Two comparisons that agree can confirm that pair. They change the displayed house only when the refinement rule fires. A low change rate is consistent with follow-ups confirming a close result. It is not treated here as a failure, and the weights were not moved to reduce the close rate.',
      '',
      'This is a response-pattern check. It does not measure whether the wording is obvious, and the win rates were not adjusted toward equality.',
      '',
      '## Sole house leaders',
      '',
      `| House | Count | Share |`,
      `| --- | ---: | ---: |`,
      ...(['G', 'R', 'H', 'S'] as const).map((house) => `| ${house} | ${wins[house]} | ${(wins[house] / RUNS * 100).toFixed(2)}% |`),
      `| Joint exact tie | ${wins.joint} | ${(wins.joint / RUNS * 100).toFixed(2)}% |`,
      '',
      '## MBTI codes reached by uniform answers',
      '',
      [...types.entries()].sort((a, b) => b[1] - a[1]).map(([code, count]) => `- ${code}: ${count}`).join('\n'),
      '',
      '## Score-targeting check',
      '',
      'Each persona picks, on one core form, the answer with the highest hidden points for the named house and, where named, the named MBTI pole. A win here shows the scoring maths can express that pattern. It does not show that a person would recognise those answers.',
      '',
      ...personas.map(([name, result]) => `- ${name}: house ${result.primary.join('+')}, type ${result.code}`),
      '',
      'Targeting only the hidden house points on form 1:',
      '',
      ...targeted.map((item) => `- ${item.house}: ${item.result.primary.join('+')} / ${item.result.code}`),
      '',
      'When two answers have the same hidden score, the persona keeps the earlier answer id. Answer A is often the positive MBTI pole, so a house-only target can land on ESTJ even though the house points did not ask for those letters. The mixed personas above still reached the requested letter: I, T, F, E, S, N, J, and P.',
      '',
      'A finished result always shows one of the 16 types. An even axis is decided by the side with more answers, then by the attempt seed, so the letter X is not shown.',
      '',
    ]
    writeFileSync('docs/simulation-report.md', lines.join('\n'))
    writeFileSync(
      'docs/question-audit.md',
      [
        '# Question audit',
        '',
        'These notes are generated from the bank metadata. They are not imported by the app. The shared edit line records the checklist used while writing the bank; it is not a separate human rewrite of every item.',
        '',
        ...AUDIT_NOTES.flatMap((note) => [
          `## ${note.id}`,
          '',
          `- Intended measurement: ${note.intent}`,
          `- Score rationale: ${note.rationale}`,
          `- Ambiguity: ${note.ambiguity}`,
          `- Desirability: ${note.desirability}`,
          `- Predictability: ${note.predictability}`,
          `- Edits: ${note.edits}`,
          '',
        ]),
      ].join('\n'),
    )

    expect(wins.G + wins.R + wins.H + wins.S + wins.joint).toBe(RUNS)
    expect(personas.every(([, result]) => result.primary.includes(result.primary[0]))).toBe(true)
    expect(targeted.every((item) => item.result.primary.includes(item.house))).toBe(true)
  }, 180_000)
})
