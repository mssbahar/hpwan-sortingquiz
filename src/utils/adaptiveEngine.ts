import { COMPARISON_QUESTIONS, EXPRESSION_QUESTIONS, expressionTrait, HOUSE_QUESTIONS, questionById } from '../data/questionBank.ts'
import { sortHouses, type HouseId } from '../types.ts'
import type { AdaptiveSlot, V5Question } from '../types/assessment.ts'
import { buildLedger, traitFamily } from './evidence.ts'
import { hashString } from './random.ts'
import { closeHouses, scoreHouse } from './houseScoring.ts'

const NEAR_DUPLICATE = 0.72

function tokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((word) => word.length > 3),
  )
}

function jaccard(left: Set<string>, right: Set<string>): number {
  let shared = 0
  for (const token of left) if (right.has(token)) shared += 1
  const union = left.size + right.size - shared
  return union === 0 ? 0 : shared / union
}

const stemTokens = new Map(HOUSE_QUESTIONS.concat(EXPRESSION_QUESTIONS, COMPARISON_QUESTIONS).map((question) => [question.id, tokens(question.stem.en)]))

const nearDuplicates = new Map<string, Set<string>>()
for (const question of [...HOUSE_QUESTIONS, ...EXPRESSION_QUESTIONS, ...COMPARISON_QUESTIONS]) {
  nearDuplicates.set(question.id, new Set())
}
const allQuestions = [...HOUSE_QUESTIONS, ...EXPRESSION_QUESTIONS, ...COMPARISON_QUESTIONS]
for (let index = 0; index < allQuestions.length; index += 1) {
  for (let other = index + 1; other < allQuestions.length; other += 1) {
    const left = allQuestions[index]
    const right = allQuestions[other]
    if (left.kind !== right.kind) continue
    const score = jaccard(stemTokens.get(left.id) ?? new Set(), stemTokens.get(right.id) ?? new Set())
    if (score < NEAR_DUPLICATE) continue
    nearDuplicates.get(left.id)?.add(right.id)
    nearDuplicates.get(right.id)?.add(left.id)
  }
}

function paraphrasesUsed(id: string, used: ReadonlySet<string>): boolean {
  const group = nearDuplicates.get(id)
  if (!group) return false
  for (const other of group) if (used.has(other)) return true
  return false
}

function pairsOf(houses: readonly HouseId[]): Array<[HouseId, HouseId]> {
  const ordered = sortHouses(houses)
  const pairs: Array<[HouseId, HouseId]> = []
  for (let index = 0; index < ordered.length; index += 1) {
    for (let other = index + 1; other < ordered.length; other += 1) {
      pairs.push([ordered[index], ordered[other]])
    }
  }
  return pairs
}

export function separationScore(question: V5Question, close: readonly HouseId[]): number {
  const pairs = pairsOf(close)
  if (pairs.length === 0) return 0
  let sum = 0
  let count = 0
  for (const option of question.options) {
    for (const [left, right] of pairs) {
      const diff = option.house[left] - option.house[right]
      sum += diff * diff
      count += 1
    }
  }
  return count === 0 ? 0 : sum / count
}

function seededOrder(seed: number, id: string, salt: string): number {
  return hashString(`${salt}:${seed}:${id}`)
}

function samePair(pair: readonly [HouseId, HouseId] | undefined, houses: readonly HouseId[]): boolean {
  if (!pair || houses.length !== 2) return false
  return pair.includes(houses[0]) && pair.includes(houses[1])
}

export function chooseAdaptive(input: {
  selections: Readonly<Record<string, string>>
  usedIds: readonly string[]
  seed: number
  slot: 0 | 1 | 2 | 3
}): AdaptiveSlot {
  const used = new Set(input.usedIds)
  if (input.slot === 3) return pickExpression(input.selections, used, input.seed, 'q25-expression')
  const breakdown = scoreHouse(input.selections)
  const close = closeHouses(breakdown)
  if (close.length >= 2) return pickHouseSlot(input, used, close)
  return pickExpression(input.selections, used, input.seed, 'expression-clear')
}

function pickHouseSlot(
  input: { selections: Readonly<Record<string, string>>; seed: number; slot: 0 | 1 | 2 | 3 },
  used: Set<string>,
  close: HouseId[],
): AdaptiveSlot {
  const contexts = new Set([...used].map((id) => questionById(id).context))
  const dimensionCounts = new Map<string, number>()
  for (const id of used) {
    const question = questionById(id)
    if (question.kind !== 'house') continue
    dimensionCounts.set(question.dimension, (dimensionCounts.get(question.dimension) ?? 0) + 1)
  }
  const ranked = rankGeneral(used, close, contexts, dimensionCounts, input.seed)
  const useful = ranked.filter((item) => item.separation > 0)
  const freshUseful = useful.filter((item) => item.fresh)
  const comparisonUsed = [...used].some((id) => questionById(id).kind === 'comparison')
  if (input.slot === 2 && close.length === 2 && !comparisonUsed && (useful.length === 0 || freshUseful.length === 0)) {
    const comparison = pickComparison(close, used, contexts, input.seed)
    if (comparison) return comparison
  }
  const pool = useful.length > 0 ? useful : ranked
  const choice = pool.find((item) => !paraphrasesUsed(item.question.id, used)) ?? pool[0]
  if (!choice) throw new Error('Release-blocking configuration: no unused general House question')
  const reason = useful.length === 0 ? `close-houses-no-separator:${close.join('')}` : `close-houses:${close.join('')}`
  return { id: choice.question.id, reason }
}

function rankGeneral(
  used: Set<string>,
  close: readonly HouseId[],
  contexts: Set<string>,
  dimensionCounts: Map<string, number>,
  seed: number,
) {
  return HOUSE_QUESTIONS.filter((question) => !used.has(question.id))
    .map((question) => ({
      question,
      separation: separationScore(question, close),
      fresh: !contexts.has(question.context),
      coverage: dimensionCounts.get(question.dimension) ?? 0,
      order: seededOrder(seed, question.id, 'general'),
    }))
    .sort((left, right) => {
      if (right.separation !== left.separation) return right.separation - left.separation
      if (left.fresh !== right.fresh) return Number(right.fresh) - Number(left.fresh)
      if (left.coverage !== right.coverage) return left.coverage - right.coverage
      return left.order - right.order
    })
}

function pickComparison(close: readonly HouseId[], used: Set<string>, contexts: Set<string>, seed: number): AdaptiveSlot | null {
  const pool = COMPARISON_QUESTIONS.filter((question) => !used.has(question.id) && samePair(question.pair, close))
  if (pool.length === 0) return null
  const ranked = [...pool].sort((left, right) => {
    const fresh = Number(!contexts.has(right.context)) - Number(!contexts.has(left.context))
    if (fresh !== 0) return fresh
    return seededOrder(seed, left.id, 'comparison') - seededOrder(seed, right.id, 'comparison')
  })
  const choice = ranked.find((question) => !paraphrasesUsed(question.id, used)) ?? ranked[0]
  return { id: choice.id, reason: `comparison:${sortHouses(close).join('')}` }
}

function pickExpression(selections: Readonly<Record<string, string>>, used: Set<string>, seed: number, reason: string): AdaptiveSlot {
  const ledger = buildLedger(selections)
  const contexts = new Set([...used].map((id) => questionById(id).context))
  const supportedFamilies = new Set(
    [...ledger.values()].filter((record) => record.supports.length > 0).map((record) => traitFamily(record.traitId)).filter((family): family is string => Boolean(family)),
  )
  let pool = EXPRESSION_QUESTIONS.filter((question) => !used.has(question.id) && !paraphrasesUsed(question.id, used))
  if (pool.length === 0) pool = EXPRESSION_QUESTIONS.filter((question) => !used.has(question.id))
  if (pool.length === 0) throw new Error('Release-blocking configuration: no unused expression question')
  const ranked = pool
    .map((question) => ({
      question,
      priority: expressionPriority(question, ledger, supportedFamilies),
      fresh: !contexts.has(question.context),
      order: seededOrder(seed, question.id, 'expression'),
    }))
    .sort((left, right) => {
      if (right.priority !== left.priority) return right.priority - left.priority
      if (left.fresh !== right.fresh) return Number(right.fresh) - Number(left.fresh)
      return left.order - right.order
    })
  const choice = ranked[0]
  const detail = choice.priority >= 200 ? 'second-context' : choice.priority >= 120 ? 'contrast' : choice.priority >= 50 ? 'missing-family' : 'unused'
  return { id: choice.question.id, reason: `${reason}:${detail}` }
}

function expressionPriority(question: V5Question, ledger: ReturnType<typeof buildLedger>, supportedFamilies: Set<string>): number {
  const traits = question.options.map((option) => expressionTrait(option)).filter((trait): trait is string => Boolean(trait))
  let best = supportedFamilies.has(question.dimension) ? 0 : 50
  for (const trait of traits) {
    const record = ledger.get(trait)
    if (!record || record.supports.length === 0) continue
    const seen = new Set(record.supports.map((item) => item.context))
    if (record.supports.length === 1 && !seen.has(question.context)) best = Math.max(best, 200)
    else if (traits.some((other) => other !== trait)) best = Math.max(best, 120)
  }
  return best
}

export function countAdaptiveKinds(ids: readonly string[]): Record<'house' | 'expression' | 'comparison', number> {
  const counts = { house: 0, expression: 0, comparison: 0 }
  for (const id of ids) counts[questionById(id).kind] += 1
  return counts
}
