import { writeFileSync } from 'node:fs'
import { EXPRESSION_QUESTIONS, HOUSE_QUESTIONS, questionById } from '../src/data/questionBank.ts'
import type { HouseId } from '../src/types.ts'
import { buildProfile, type PersonalityProfile } from '../src/utils/portrait.ts'

function pure(questionId: string, house: HouseId): string | null {
  return questionById(questionId).options.find((option) => option.house[house] === 4)?.id ?? null
}

const housePool = HOUSE_QUESTIONS.filter((question) => question.options.some((option) => option.house.S === 4))

function houseAnswers(house: HouseId, count = 16): Record<string, string> {
  const selections: Record<string, string> = {}
  for (const question of housePool) {
    if (Object.keys(selections).length >= count) break
    const optionId = pure(question.id, house)
    if (optionId) selections[question.id] = optionId
  }
  return selections
}

function addTrait(selections: Record<string, string>, traitId: string, count: number): void {
  const contexts = new Set<string>()
  for (const question of EXPRESSION_QUESTIONS) {
    if (contexts.size >= count) break
    if (selections[question.id] || contexts.has(question.context)) continue
    const option = question.options.find((item) => item.evidence.some((evidence) => evidence.traitId === traitId))
    if (!option) continue
    selections[question.id] = option.id
    contexts.add(question.context)
  }
}

function block(title: string, selections: Record<string, string>): string {
  const profile: PersonalityProfile = buildProfile(selections, 5)
  const letter = profile.letter.map((item) => item.en).join('\n\n')
  const sections = profile.sections.map((section) => `**${section.id}.** ${section.body.en}`).join('\n\n')
  return `## ${title}

Title: ${profile.title?.en ?? 'None'}.
House points: G ${profile.scores.G}, R ${profile.scores.R}, H ${profile.scores.H}, S ${profile.scores.S}.
Primary: ${profile.primary.join(', ') || 'none'}. Secondary: ${profile.secondary ?? 'none'}.

${profile.statement.en}

${sections}

${letter}
`
}

const leader = houseAnswers('S')
addTrait(leader, 'expression.coordinates', 2)
const independent = houseAnswers('S')
addTrait(independent, 'expression.independent', 2)
addTrait(independent, 'expression.adapts', 2)
const collaborative = houseAnswers('S')
addTrait(collaborative, 'expression.supports', 2)
const quiet = houseAnswers('G')
addTrait(quiet, 'expression.reflective', 2)
const outspoken = houseAnswers('R')
addTrait(outspoken, 'expression.direct', 2)
const ambitious = houseAnswers('H', 14)
const slytherin = HOUSE_QUESTIONS.filter((question) => !ambitious[question.id] && pure(question.id, 'S'))
ambitious[slytherin[0].id] = pure(slytherin[0].id, 'S')!
const second = slytherin.find((question) => question.context !== slytherin[0].context) ?? slytherin[1]
ambitious[second.id] = pure(second.id, 'S')!
const assertive = houseAnswers('H')
addTrait(assertive, 'expression.direct', 2)
const conflict = houseAnswers('S')
addTrait(conflict, 'expression.coordinates', 2)
addTrait(conflict, 'expression.independent', 2)
const thin = houseAnswers('G')

const body = `# Result examples (Version 5)

These portraits were produced by \`scripts/write-v5-examples.ts\` from controlled answer sheets and the live composer. They are not interviews, and they are not evidence that a person would recognise the text. The Version 4 examples are in [archive/result-examples-v4.md](archive/result-examples-v4.md).

The three Slytherin sheets use the same House answers. The expression answers differ. House points match. The titles and letters do not.

${block('Slytherin who organises', leader)}
${block('Slytherin who works independently', independent)}
${block('Slytherin who helps the group', collaborative)}
${block('Reserved Gryffindor', quiet)}
${block('Outspoken Ravenclaw', outspoken)}
${block('Hufflepuff with a Slytherin second', ambitious)}
${block('Plain-spoken Hufflepuff', assertive)}
${block('Conflicting role preferences', conflict)}
${block('House answers without a repeated expression', thin)}
`

writeFileSync('docs/result-examples.md', body)
console.log('wrote docs/result-examples.md')
