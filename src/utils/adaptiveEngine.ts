import { COMPARISON_QUESTIONS, HOUSE_QUESTIONS, MBTI_QUESTIONS, questionById } from '../data/questionBank.ts'
import { sortHouses, type AnswerId, type HouseId } from '../types.ts'
import type { AdaptiveSlot, MbtiAxis, QuestionContext } from '../types/assessment.ts'
import { hashString, mulberry32 } from './random.ts'
import { closeHouses, scoreHouse } from './houseScoring.ts'
import { isAxisClear, scoreMbti, unclearAxes } from './mbtiScoring.ts'

export function chooseAdaptive(input: {
  selections: Readonly<Record<string, AnswerId>>
  usedIds: readonly string[]
  seed: number
  slot: 0 | 1
}): AdaptiveSlot {
  const house = scoreHouse(input.selections)
  const mbti = scoreMbti(input.selections, input.seed)
  const close = closeHouses(house)
  const unclear = unclearAxes(mbti).filter((axis) => !isAxisClear(mbti.axes[axis]))
  const used = new Set(input.usedIds)
  const contexts = new Set(
    input.usedIds.map((id) => questionById(id).context),
  )

  if (close.length >= 3) {
    if (input.slot === 0 || unclear.length === 0) {
      return pickHouse(used, contexts, input.seed, 'several-close-houses')
    }
    return pickMbti(unclear[0], used, contexts, input.seed, `several-close-houses:${unclear[0]}`)
  }

  if (close.length === 2 && unclear.length === 0) {
    return pickComparison(close, used, contexts, input.seed, 'two-close-houses') ?? pickHouse(used, contexts, input.seed, 'two-close-houses-fallback')
  }

  if (close.length === 2 && unclear.length > 0) {
    if (input.slot === 0) {
      return pickComparison(close, used, contexts, input.seed, 'close-house-and-mbti') ?? pickHouse(used, contexts, input.seed, 'close-house-and-mbti-fallback')
    }
    return pickMbti(unclear[0], used, contexts, input.seed, `close-house-and-mbti:${unclear[0]}`)
  }

  if (unclear.length > 0) {
    const axis = unclear[Math.min(input.slot, unclear.length - 1)]
    return pickMbti(axis, used, contexts, input.seed, `unclear-mbti:${axis}`)
  }

  if (input.slot === 0) return pickHouse(used, contexts, input.seed, 'both-clear')
  const weakest = unclearAxes(mbti)[0]
  return pickMbti(weakest, used, contexts, input.seed, `both-clear:${weakest}`)
}

function pickHouse(used: Set<string>, contexts: Set<QuestionContext>, seed: number, reason: string): AdaptiveSlot {
  const pool = HOUSE_QUESTIONS.filter((question) => !used.has(question.id))
  const freshContext = pool.filter((question) => !contexts.has(question.context))
  const choice = seeded(freshContext.length > 0 ? freshContext : pool, seed, reason)
  return { id: choice.id, reason }
}

function pickMbti(axis: MbtiAxis, used: Set<string>, contexts: Set<QuestionContext>, seed: number, reason: string): AdaptiveSlot {
  const pool = MBTI_QUESTIONS.filter((question) => question.axis === axis && !used.has(question.id))
  const source = pool.length > 0 ? pool : MBTI_QUESTIONS.filter((question) => !used.has(question.id))
  const fresh = source.filter((question) => !contexts.has(question.context))
  const choice = seeded(fresh.length > 0 ? fresh : source, seed, reason)
  return { id: choice.id, reason }
}

function pickComparison(
  houses: readonly HouseId[],
  used: Set<string>,
  contexts: Set<QuestionContext>,
  seed: number,
  reason: string,
): AdaptiveSlot | null {
  const key = sortHouses(houses).join('')
  const pool = COMPARISON_QUESTIONS.filter((question) => question.pair.join('') === key && !used.has(question.id))
  if (pool.length === 0) return null
  const fresh = pool.filter((question) => !contexts.has(question.context))
  const choice = seeded(fresh.length > 0 ? fresh : pool, seed, reason)
  return { id: choice.id, reason: `${reason}:${key}` }
}

function seeded<T extends { id: string }>(items: readonly T[], seed: number, salt: string): T {
  if (items.length === 0) throw new Error(`No adaptive question available for ${salt}`)
  const ranked = [...items].sort((a, b) => a.id.localeCompare(b.id))
  const random = mulberry32(seed ^ hashString(salt))
  return ranked[Math.floor(random() * ranked.length)]
}
