import type { AnswerId, HouseId } from '../types.ts'
import type { Dimension, MbtiAxis, QuestionContext, QuestionFormat } from '../types/assessment.ts'
import type { AnswerDraft, QuestionDraft } from './questionFactory.ts'

type Row = [en: string, ms: string, scores: string, tags: string, evidenceEn: string, evidenceMs: string, weight?: number]

export function answers(rows: readonly [Row, Row, Row, Row]): QuestionDraft['answers'] {
  return rows.map((row) => {
    const draft: AnswerDraft = {
      en: row[0],
      ms: row[1],
      scores: row[2],
      tags: row[3],
      evidenceEn: row[4],
      evidenceMs: row[5],
    }
    if (row[6] !== undefined) {
      draft.mbtiScore = row[6] as AnswerDraft['mbtiScore']
      draft.comparisonScore = row[6] as AnswerDraft['comparisonScore']
    }
    return draft
  }) as unknown as QuestionDraft['answers']
}

export function q(
  id: string,
  dimension: Dimension,
  format: QuestionFormat,
  context: QuestionContext,
  intent: string,
  en: string,
  ms: string,
  rows: readonly [Row, Row, Row, Row],
): QuestionDraft {
  return {
    id,
    dimension,
    format,
    context,
    theme: id,
    intent,
    en,
    ms,
    rationale: intent,
    ambiguity: 'More than one answer may feel partly true. The question asks which priority is closest.',
    desirability: 'Each option names a value and a limit, so none is only the admirable choice.',
    predictability: 'Motivations overlap. No option is the obvious brave, studious, kind, or scheming response.',
    answers: answers(rows),
  }
}

export const ANSWER_IDS: AnswerId[] = ['A', 'B', 'C', 'D']

type Side = [en: string, ms: string, tags: string, evidenceEn: string, evidenceMs: string]

function split(primary: HouseId, secondary: HouseId): string {
  return `${primary}3${secondary}1`
}

type Pole = [en: string, ms: string, tags: string, evidenceEn: string, evidenceMs: string]

export function strengthDraft(
  id: string,
  _kind: 'mbti' | 'comparison',
  axis: MbtiAxis | undefined,
  pair: readonly [HouseId, HouseId] | undefined,
  dimension: Dimension,
  format: QuestionFormat,
  context: QuestionContext,
  intent: string,
  en: string,
  ms: string,
  poles: readonly [Pole, Pole, Pole, Pole],
): QuestionDraft {
  const weights = [2, 1, -1, -2] as const
  const rows = poles.map((pole, index) => {
    const row: Row = [pole[0], pole[1], 'G0', pole[2], pole[3], pole[4], weights[index]]
    return row
  }) as unknown as [Row, Row, Row, Row]
  return {
    ...q(id, dimension, format, context, intent, en, ms, rows),
    axis,
    pair,
  }
}

export function hy(
  id: string,
  axis: MbtiAxis,
  pair: readonly [HouseId, HouseId],
  dimension: Dimension,
  format: QuestionFormat,
  context: QuestionContext,
  intent: string,
  en: string,
  ms: string,
  firstPositive: Side,
  firstNegative: Side,
  secondPositive: Side,
  secondNegative: Side,
): QuestionDraft {
  const first = split(pair[0], pair[1])
  const second = split(pair[1], pair[0])
  const row = (side: Side, scores: string, weight: 1 | -1): Row => [
    side[0],
    side[1],
    scores,
    side[2],
    side[3],
    side[4],
    weight,
  ]
  return {
    ...q(id, dimension, format, context, intent, en, ms, [
      row(firstPositive, first, 1),
      row(firstNegative, first, -1),
      row(secondPositive, second, 1),
      row(secondNegative, second, -1),
    ]),
    axis,
    pair,
  }
}
