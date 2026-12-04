import { ASSESSMENT_FORMS } from './assessmentForms.ts'
import { questionById } from './questionBank.ts'
import type { AnswerId, HouseId } from '../types.ts'
import type { MbtiAxis } from '../types/assessment.ts'
import { chooseAdaptive } from '../utils/adaptiveEngine.ts'
import { comparisonsAgree, refineHouse, scoreComparisons } from '../utils/comparisonScoring.ts'
import { closeHouses, primaryHouses, scoreHouse } from '../utils/houseScoring.ts'
import { isAxisClear, scoreMbti } from '../utils/mbtiScoring.ts'
import { answerOrderFor, type AttemptState } from '../utils/storage.ts'

const FIRST: Record<MbtiAxis, string> = { EI: 'E', SN: 'S', TF: 'T', JP: 'J' }

export interface PilotExample {
  id: string
  title: string
  detail: string
  attempt: AttemptState
}

function signFor(axis: MbtiAxis, letter: string): number {
  return letter === FIRST[axis] ? 1 : -1
}

function pick(id: string, target: HouseId, code: string): AnswerId {
  const question = questionById(id)
  if (question.type === 'mbti') {
    const want = signFor(question.axis, code[['EI', 'SN', 'TF', 'JP'].indexOf(question.axis)])
    return want > 0 ? 'A' : 'D'
  }
  if (question.type === 'hybrid') {
    const want = signFor(question.axis, code[['EI', 'SN', 'TF', 'JP'].indexOf(question.axis)])
    const candidates = question.answers.filter((answer) => Math.sign(answer.mbtiScore) === want)
    const ranked = [...candidates].sort((a, b) => b.houseScores[target] - a.houseScores[target] || a.id.localeCompare(b.id))
    return ranked[0].id
  }
  if (question.type === 'house') {
    const ranked = [...question.answers].sort((a, b) => b.houseScores[target] - a.houseScores[target] || a.id.localeCompare(b.id))
    return ranked[0].id
  }
  const want = question.pair[0] === target ? 1 : -1
  return want > 0 ? 'A' : 'D'
}

function attemptFrom(formIndex: number, seed: number, selections: Record<string, AnswerId>, adaptive: AttemptState['adaptive']): AttemptState {
  const form = ASSESSMENT_FORMS[formIndex]
  const answerOrder: AttemptState['answerOrder'] = {}
  for (const id of [...form.questionIds, ...adaptive.map((slot) => slot?.id).filter(Boolean) as string[]]) {
    answerOrder[id] = answerOrderFor(seed, id)
  }
  return {
    schemaVersion: 4,
    seed,
    formId: form.id,
    coreOrder: [...form.questionIds],
    answerOrder,
    selections,
    index: 24,
    adaptive,
    revealStage: 'combined',
    ceremonySeen: true,
    mbtiCeremonySeen: true,
  }
}

function finish(formIndex: number, seed: number, target: HouseId, code: string, overrides: Record<string, AnswerId> = {}): AttemptState {
  const form = ASSESSMENT_FORMS[formIndex]
  const selections: Record<string, AnswerId> = {}
  for (const id of form.questionIds) selections[id] = overrides[id] ?? pick(id, target, code)
  const first = chooseAdaptive({ selections, usedIds: form.questionIds, seed, slot: 0 })
  selections[first.id] = overrides[first.id] ?? pick(first.id, target, code)
  const second = chooseAdaptive({ selections, usedIds: [...form.questionIds, first.id], seed, slot: 1 })
  selections[second.id] = overrides[second.id] ?? pick(second.id, target, code)
  return attemptFrom(formIndex, seed, selections, [first, second])
}

function balanced(formIndex: number, seed: number): AttemptState {
  const form = ASSESSMENT_FORMS[formIndex]
  const selections: Record<string, AnswerId> = {}
  for (const id of form.questionIds) {
    const question = questionById(id)
    if (question.type === 'mbti') {
      selections[id] = 'B'
      continue
    }
    if (question.type !== 'house' && question.type !== 'hybrid') continue
    const soFar = scoreHouse(selections).scores
    const ranked = [...question.answers].sort((a, b) => {
      const spread = (answer: typeof a) => {
        const next = { G: soFar.G + answer.houseScores.G, R: soFar.R + answer.houseScores.R, H: soFar.H + answer.houseScores.H, S: soFar.S + answer.houseScores.S }
        return Math.max(next.G, next.R, next.H, next.S) - Math.min(next.G, next.R, next.H, next.S)
      }
      return spread(a) - spread(b) || a.id.localeCompare(b.id)
    })
    selections[id] = ranked[0].id
  }
  const first = chooseAdaptive({ selections, usedIds: form.questionIds, seed, slot: 0 })
  selections[first.id] = questionById(first.id).type === 'comparison' ? 'A' : 'B'
  const second = chooseAdaptive({ selections, usedIds: [...form.questionIds, first.id], seed, slot: 1 })
  selections[second.id] = questionById(second.id).type === 'comparison' ? 'A' : 'B'
  return attemptFrom(formIndex, seed, selections, [first, second])
}

function describe(attempt: AttemptState): string {
  const house = scoreHouse(attempt.selections)
  const mbti = scoreMbti(attempt.selections, attempt.seed)
  const refined = refineHouse(house, scoreComparisons(attempt.selections))
  const bands = (['EI', 'SN', 'TF', 'JP'] as const).map((axis) => `${mbti.axes[axis].letter} ${mbti.axes[axis].band}`).join(', ')
  return `${refined.primary.join('+')} · ${mbti.code} · ${bands} · houses ${house.scores.G}/${house.scores.R}/${house.scores.H}/${house.scores.S} · close ${closeHouses(house).join('') || 'none'} · follow-up ${refined.note}`
}

function findJoint(): AttemptState | null {
  for (let formIndex = 0; formIndex < ASSESSMENT_FORMS.length; formIndex += 1) {
    for (const seed of [1, 3, 5, 7, 11, 19, 23]) {
      const attempt = balanced(formIndex, seed)
      if (primaryHouses(scoreHouse(attempt.selections).scores).length > 1) return attempt
    }
  }
  return null
}

function nudgeClose(formIndex: number, seed: number, target: HouseId, second: HouseId, code: string, agree: boolean): AttemptState | null {
  const form = ASSESSMENT_FORMS[formIndex]
  const base: Record<string, AnswerId> = {}
  const houseIds = form.questionIds.filter((id) => questionById(id).type === 'house')
  for (const id of form.questionIds) base[id] = pick(id, target, code)
  for (let mask = 1; mask < 2 ** houseIds.length; mask += 1) {
    const selections = { ...base }
    for (let index = 0; index < houseIds.length; index += 1) {
      if ((mask & (2 ** index)) === 0) continue
      const question = questionById(houseIds[index])
      if (question.type !== 'house') continue
      const ranked = [...question.answers].sort((left, right) => right.houseScores[second] - left.houseScores[second] || left.id.localeCompare(right.id))
      selections[houseIds[index]] = ranked[0].id
    }
    const house = scoreHouse(selections)
    const close = closeHouses(house)
    const mbti = scoreMbti(selections, seed)
    const clear = (['EI', 'SN', 'TF', 'JP'] as const).every((axis) => isAxisClear(mbti.axes[axis]))
    if (!clear || primaryHouses(house.scores).length !== 1 || close.length !== 2) continue
    if (!close.includes(target) || !close.includes(second)) continue
    const first = chooseAdaptive({ selections, usedIds: form.questionIds, seed, slot: 0 })
    if (questionById(first.id).type !== 'comparison') continue
    selections[first.id] = 'A'
    const follow = chooseAdaptive({ selections, usedIds: [...form.questionIds, first.id], seed, slot: 1 })
    if (questionById(follow.id).type !== 'comparison') continue
    selections[follow.id] = agree ? 'A' : 'D'
    const finalHouse = scoreHouse(selections)
    const agreed = comparisonsAgree(finalHouse, scoreComparisons(selections))
    if (agreed !== agree) continue
    return attemptFrom(formIndex, seed, selections, [first, follow])
  }
  return null
}

function findNudged(agree: boolean): AttemptState | null {
  for (let formIndex = 0; formIndex < ASSESSMENT_FORMS.length; formIndex += 1) {
    for (const seed of [7, 11, 3]) {
      for (const second of ['H', 'R', 'S'] as const) {
        const attempt = nudgeClose(formIndex, seed, 'G', second, 'INTJ', agree)
        if (attempt) return attempt
      }
    }
  }
  return null
}

function slightAttempt(): AttemptState {
  const form = ASSESSMENT_FORMS[0]
  const selections: Record<string, AnswerId> = {}
  for (const id of form.questionIds) selections[id] = pick(id, 'G', 'INTJ')
  let flipped = 0
  for (const id of form.questionIds) {
    const question = questionById(id)
    if (question.type !== 'hybrid' || question.axis !== 'TF' || flipped >= 2) continue
    const opposite = question.answers.find((answer) => answer.mbtiScore < 0 && answer.houseScores.G >= 1)
    if (!opposite) continue
    selections[id] = opposite.id
    flipped += 1
  }
  const answerSlot = (id: string) => {
    const question = questionById(id)
    if ((question.type === 'mbti' || question.type === 'hybrid') && question.axis === 'TF') {
      let best: AnswerId = 'A'
      let bestRank = -1
      for (const answer of question.answers) {
        selections[id] = answer.id
        const axis = scoreMbti(selections, 7).axes.TF
        const rank = axis.band === 'slight' ? 3 + (axis.letter === 'T' ? 1 : 0) : 0
        if (rank > bestRank) {
          bestRank = rank
          best = answer.id
        }
      }
      selections[id] = best
      return
    }
    selections[id] = pick(id, 'G', 'INTJ')
  }
  const first = chooseAdaptive({ selections, usedIds: form.questionIds, seed: 7, slot: 0 })
  answerSlot(first.id)
  const second = chooseAdaptive({ selections, usedIds: [...form.questionIds, first.id], seed: 7, slot: 1 })
  answerSlot(second.id)
  return attemptFrom(0, 7, selections, [first, second])
}

function tiedAttempt(): AttemptState {
  const form = ASSESSMENT_FORMS[0]
  const selections: Record<string, AnswerId> = {}
  for (const id of form.questionIds) selections[id] = pick(id, 'G', 'INTJ')
  const mbtiId = form.questionIds.find((id) => {
    const question = questionById(id)
    return question.type === 'mbti' && question.axis === 'TF'
  })
  if (mbtiId) selections[mbtiId] = 'C'
  let flipped = 0
  for (const id of form.questionIds) {
    const question = questionById(id)
    if (question.type !== 'hybrid' || question.axis !== 'TF' || flipped >= 1) continue
    const opposite = question.answers.find((answer) => answer.mbtiScore < 0)
    if (!opposite) continue
    selections[id] = opposite.id
    flipped += 1
  }
  const answerSlot = (id: string) => {
    const question = questionById(id)
    if ((question.type !== 'mbti' && question.type !== 'hybrid') || question.axis !== 'TF') {
      selections[id] = pick(id, 'G', 'INTJ')
      return
    }
    let best: AnswerId = question.answers[0].id
    let bestRank = -1
    for (const answer of question.answers) {
      selections[id] = answer.id
      const axis = scoreMbti(selections, 7).axes.TF
      const rank = axis.signed === 0 ? 5 : axis.band === 'slight' ? 2 : 0
      if (rank > bestRank) {
        bestRank = rank
        best = answer.id
      }
    }
    selections[id] = best
  }
  const first = chooseAdaptive({ selections, usedIds: form.questionIds, seed: 7, slot: 0 })
  answerSlot(first.id)
  const second = chooseAdaptive({ selections, usedIds: [...form.questionIds, first.id], seed: 7, slot: 1 })
  answerSlot(second.id)
  return attemptFrom(0, 7, selections, [first, second])
}

const belief = finish(0, 7, 'G', 'INTJ')
const promise = finish(0, 7, 'G', 'INTJ', {
  'HOU-10': 'D',
  'HOU-15': 'D',
  'HOU-25': 'C',
  'HOU-36': 'C',
  'HOU-28': 'D',
})
const slight = slightAttempt()
const tied = tiedAttempt()

const specials = { close: findNudged(false), refined: findNudged(true) }
const joint = findJoint()

export const PILOT_EXAMPLES: PilotExample[] = [
  { id: 'ravenclaw-enfp', title: 'Ravenclaw ENFP', detail: describe(finish(0, 7, 'R', 'ENFP')), attempt: finish(0, 7, 'R', 'ENFP') },
  { id: 'gryffindor-belief', title: 'Gryffindor INTJ, belief', detail: describe(belief), attempt: belief },
  { id: 'gryffindor-promise', title: 'Gryffindor INTJ, promise', detail: describe(promise), attempt: promise },
  { id: 'slight-thinking', title: 'Slight thinking preference', detail: describe(slight), attempt: slight },
  { id: 'tied-thinking', title: 'Tied thinking preference', detail: describe(tied), attempt: tied },
  ...(specials.close ? [{ id: 'close', title: 'Close houses', detail: describe(specials.close), attempt: specials.close }] : []),
  ...(joint ? [{ id: 'joint', title: 'Joint houses', detail: describe(joint), attempt: joint }] : []),
  ...(specials.refined ? [{ id: 'refined', title: 'Follow-up refinement', detail: describe(specials.refined), attempt: specials.refined }] : []),
]
