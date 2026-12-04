import type { AnswerId, HouseId } from '../types.ts'
import type {
  AuditNote,
  ComparisonQuestion,
  Dimension,
  HouseAnswer,
  HouseQuestion,
  HouseScores,
  HybridQuestion,
  MbtiAxis,
  MbtiQuestion,
  QuestionContext,
  QuestionFormat,
  Strength,
  TraitTag,
} from '../types/assessment.ts'
import { emptyScores, sameScores, scoreTotal } from '../utils/tally.ts'

const ANSWER_IDS: AnswerId[] = ['A', 'B', 'C', 'D']

export function parseScores(code: string): HouseScores {
  const scores = emptyScores()
  const parts = code.match(/[GRHS]\d/g) ?? []
  for (const part of parts) {
    const house = part[0] as HouseId
    scores[house] = Number(part[1])
  }
  if (scoreTotal(scores) !== 4) {
    throw new Error(`House points must total 4, received ${code}`)
  }
  return scores
}

function tags(value: string): TraitTag[] {
  return value.split('+').filter(Boolean) as TraitTag[]
}

export interface AnswerDraft {
  en: string
  ms: string
  scores?: string
  tags: string
  evidenceEn: string
  evidenceMs: string
  mbtiScore?: Strength | 1 | -1
  comparisonScore?: Strength
}

export interface QuestionDraft {
  id: string
  dimension: Dimension
  format: QuestionFormat
  context: QuestionContext
  theme: string
  intent: string
  en: string
  ms: string
  rationale: string
  ambiguity: string
  desirability: string
  predictability: string
  answers: readonly [AnswerDraft, AnswerDraft, AnswerDraft, AnswerDraft]
  axis?: MbtiAxis
  pair?: readonly [HouseId, HouseId]
}

function evidenceId(questionId: string, answerId: AnswerId): string {
  return `${questionId}-${answerId}`
}

function baseAnswer(questionId: string, draft: AnswerDraft, index: number) {
  const id = ANSWER_IDS[index]
  return {
    id,
    text: { en: draft.en, ms: draft.ms },
    traitTags: tags(draft.tags),
    evidenceId: evidenceId(questionId, id),
    evidence: { en: draft.evidenceEn, ms: draft.evidenceMs },
  }
}

export function auditFrom(draft: QuestionDraft): AuditNote {
  const pattern = draft.answers.map((answer) => `${answer.scores ?? (answer.mbtiScore ?? answer.comparisonScore ?? '')} [${answer.tags}]`).join('; ')
  return {
    id: draft.id,
    intent: draft.intent,
    rationale: `${draft.en} Each option: ${pattern}`,
    ambiguity: draft.ambiguity,
    desirability: draft.desirability,
    predictability: draft.predictability,
    edits: `English and Malay checked for this stem. Malay: ${draft.ms}`,
  }
}

export function makeHouse(draft: QuestionDraft): HouseQuestion {
  const answers = draft.answers.map((answer, index) => ({
    ...baseAnswer(draft.id, answer, index),
    houseScores: parseScores(answer.scores ?? ''),
  })) as unknown as HouseQuestion['answers']
  const totals = emptyScores()
  for (const answer of answers) {
    for (const house of ['G', 'R', 'H', 'S'] as HouseId[]) totals[house] += answer.houseScores[house]
  }
  if (['G', 'R', 'H', 'S'].some((house) => totals[house as HouseId] !== 4)) {
    throw new Error(`${draft.id} must offer 4 points to each house across its answers`)
  }
  return {
    type: 'house',
    id: draft.id,
    dimension: draft.dimension,
    format: draft.format,
    context: draft.context,
    theme: draft.theme,
    intent: draft.intent,
    text: { en: draft.en, ms: draft.ms },
    answers,
  }
}

export function makeHybrid(draft: QuestionDraft): HybridQuestion {
  if (!draft.axis || !draft.pair) throw new Error(`${draft.id} is missing a hybrid axis or pair`)
  const answers = draft.answers.map((answer, index) => {
    const built: HouseAnswer & { mbtiScore: 1 | -1 } = {
      ...baseAnswer(draft.id, answer, index),
      houseScores: parseScores(answer.scores ?? ''),
      mbtiScore: answer.mbtiScore === -1 ? -1 : 1,
    }
    return built
  }) as unknown as HybridQuestion['answers']
  const positives = answers.filter((answer) => answer.mbtiScore > 0)
  const negatives = answers.filter((answer) => answer.mbtiScore < 0)
  if (positives.length !== 2 || negatives.length !== 2) {
    throw new Error(`${draft.id} must offer two answers on each MBTI pole`)
  }
  if (!sameScores(answers[0].houseScores, answers[1].houseScores) || !sameScores(answers[2].houseScores, answers[3].houseScores)) {
    throw new Error(`${draft.id} must keep house scores stable across an MBTI split`)
  }
  const [first, second] = draft.pair
  const primary = answers[0].houseScores
  const other = answers[2].houseScores
  if (primary[first] !== 3 || primary[second] !== 1 || other[second] !== 3 || other[first] !== 1) {
    throw new Error(`${draft.id} must use a 3+1 split across ${first} and ${second}`)
  }
  return {
    type: 'hybrid',
    id: draft.id,
    axis: draft.axis,
    pair: draft.pair,
    dimension: draft.dimension,
    format: draft.format,
    context: draft.context,
    theme: draft.theme,
    intent: draft.intent,
    text: { en: draft.en, ms: draft.ms },
    answers,
  }
}

export function makeMbti(draft: QuestionDraft): MbtiQuestion {
  if (!draft.axis) throw new Error(`${draft.id} is missing an axis`)
  const answers = draft.answers.map((answer, index) => ({
    ...baseAnswer(draft.id, answer, index),
    mbtiScore: answer.mbtiScore as Strength,
  })) as unknown as MbtiQuestion['answers']
  const values = answers.map((answer) => answer.mbtiScore).join(',')
  if (values !== '2,1,-1,-2') throw new Error(`${draft.id} must use +2,+1,-1,-2 in answer order`)
  return {
    type: 'mbti',
    id: draft.id,
    axis: draft.axis,
    dimension: draft.dimension,
    format: draft.format,
    context: draft.context,
    theme: draft.theme,
    intent: draft.intent,
    text: { en: draft.en, ms: draft.ms },
    answers,
  }
}

export function makeComparison(draft: QuestionDraft): ComparisonQuestion {
  if (!draft.pair) throw new Error(`${draft.id} is missing a pair`)
  const answers = draft.answers.map((answer, index) => ({
    ...baseAnswer(draft.id, answer, index),
    comparisonScore: answer.comparisonScore as Strength,
  })) as unknown as ComparisonQuestion['answers']
  const values = answers.map((answer) => answer.comparisonScore).join(',')
  if (values !== '2,1,-1,-2') throw new Error(`${draft.id} must use +2,+1,-1,-2 in answer order`)
  return {
    type: 'comparison',
    id: draft.id,
    pair: draft.pair,
    dimension: draft.dimension,
    format: draft.format,
    context: draft.context,
    theme: draft.theme,
    intent: draft.intent,
    text: { en: draft.en, ms: draft.ms },
    answers,
  }
}

export function pairCode(pair: readonly [HouseId, HouseId]): string {
  return `${pair[0]}${pair[1]}`
}
