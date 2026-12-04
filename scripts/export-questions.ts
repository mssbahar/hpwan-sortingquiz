import { writeFileSync } from 'node:fs'
import { HOUSES } from '../src/data/houses.ts'
import { ALL_QUESTIONS } from '../src/data/questionBank.ts'
import type { HouseId } from '../src/types.ts'
import type { AssessmentQuestion, HouseScores } from '../src/types/assessment.ts'

const HOUSE_ORDER: HouseId[] = ['G', 'R', 'H', 'S']
const POLE: Record<string, [string, string]> = {
  EI: ['E', 'I'],
  SN: ['S', 'N'],
  TF: ['T', 'F'],
  JP: ['J', 'P'],
}

function cell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\n/g, ' ')
}

function houses(scores: HouseScores): string {
  return HOUSE_ORDER.filter((id) => scores[id] > 0)
    .map((id) => `${HOUSES[id].name} ${scores[id]}`)
    .join(', ')
}

function pole(axis: string, score: number): string {
  const [positive, negative] = POLE[axis]
  const side = score > 0 ? positive : negative
  return `${side} ${score > 0 ? '+' : ''}${score}`
}

function answerRows(question: AssessmentQuestion): string[] {
  return question.answers.map((answer) => {
    const score =
      question.type === 'house' || question.type === 'hybrid'
        ? houses(answer.houseScores)
        : question.type === 'mbti'
          ? pole(question.axis, answer.mbtiScore)
          : `${answer.comparisonScore > 0 ? HOUSES[question.pair[0]].name : HOUSES[question.pair[1]].name} ${answer.comparisonScore > 0 ? '+' : ''}${answer.comparisonScore}`
    const mind = question.type === 'hybrid' ? pole(question.axis, answer.mbtiScore) : ''
    return `| ${answer.id} | ${cell(answer.text.en)} | ${cell(answer.text.ms)} | ${cell(score)} | ${mind} | ${cell(answer.traitTags.join(', '))} | ${cell(answer.evidence.en)} |`
  })
}

function section(title: string, items: AssessmentQuestion[]): string[] {
  const lines = [`## ${title}`, '', `${items.length} questions.`, '']
  for (const question of items) {
    const meta = [
      question.type,
      question.dimension,
      question.format,
      question.context,
      question.type === 'hybrid' || question.type === 'mbti' ? question.axis : '',
      question.type === 'hybrid' || question.type === 'comparison'
        ? question.pair.map((id) => HOUSES[id].name).join(' vs ')
        : '',
    ].filter(Boolean)
    lines.push(`### ${question.id}`, '')
    lines.push(meta.join(' · '))
    lines.push('')
    lines.push(`**Measures:** ${question.intent}`)
    lines.push('')
    lines.push(`**Theme:** ${question.theme}`)
    lines.push('')
    lines.push(question.text.en)
    lines.push('')
    lines.push(`*${question.text.ms}*`)
    lines.push('')
    lines.push('| | English | Bahasa Melayu | Score | Mind | Traits | What the answer is taken to mean |')
    lines.push('| --- | --- | --- | --- | --- | --- | --- |')
    lines.push(...answerRows(question))
    lines.push('')
  }
  return lines
}

const house = ALL_QUESTIONS.filter((question) => question.type === 'house')
const hybrid = ALL_QUESTIONS.filter((question) => question.type === 'hybrid')
const mbti = ALL_QUESTIONS.filter((question) => question.type === 'mbti')
const comparison = ALL_QUESTIONS.filter((question) => question.type === 'comparison')

const lines = [
  '# Sorting Ceremony questions',
  '',
  `All ${ALL_QUESTIONS.length} questions in the bank. A finished ceremony asks 23 of the core items plus 2 adaptive follow-ups, not this whole list.`,
  '',
  'House points on one question always add to 4. A positive mind score leans to the first letter of the axis (E, S, T, J). A negative score leans to the second (I, N, F, P). On a comparison question, a positive score leans to the first house named in the pair.',
  '',
  '## Contents',
  '',
  ...ALL_QUESTIONS.map((question) => `- [${question.id}](#${question.id.toLowerCase()}) — ${question.text.en}`),
  '',
  ...section('House questions', house),
  ...section('Hybrid questions', hybrid),
  ...section('MBTI questions', mbti),
  ...section('Comparison questions', comparison),
]

writeFileSync(new URL('../docs/questions.md', import.meta.url), lines.join('\n'))
console.log(`Wrote ${ALL_QUESTIONS.length} questions`)
