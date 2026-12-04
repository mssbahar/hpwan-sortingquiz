import { MBTI_MIN_RESPONSES, MBTI_MODERATE_MAX, MBTI_SLIGHT_MAX } from '../data/scoringConfig.ts'
import { questionById } from '../data/questionBank.ts'
import type { AnswerId } from '../types.ts'
import { MBTI_AXES, type MbtiAxis, type MbtiLetter } from '../types/assessment.ts'

const FIRST: Record<MbtiAxis, MbtiLetter> = { EI: 'E', SN: 'S', TF: 'T', JP: 'J' }
const SECOND: Record<MbtiAxis, MbtiLetter> = { EI: 'I', SN: 'N', TF: 'F', JP: 'P' }

export type PreferenceBand = 'undetermined' | 'slight' | 'moderate' | 'consistent'

export interface AxisScore {
  axis: MbtiAxis
  signed: number
  max: number
  count: number
  index: number
  firstPercent: number
  secondPercent: number
  letter: MbtiLetter
  band: PreferenceBand
  insufficient: boolean
  dedicated: boolean
  hybridOnly: boolean
}

export interface MbtiProfile {
  axes: Record<MbtiAxis, AxisScore>
  code: string
  alternatives: string[]
  partial: boolean
}

function emptyAxis(axis: MbtiAxis): AxisScore {
  return {
    axis,
    signed: 0,
    max: 0,
    count: 0,
    index: 0,
    firstPercent: 50,
    secondPercent: 50,
    letter: 'X',
    band: 'undetermined',
    insufficient: true,
    dedicated: false,
    hybridOnly: false,
  }
}

export function scoreMbti(selections: Readonly<Record<string, AnswerId>>, seed = 1): MbtiProfile {
  const axes = {
    EI: emptyAxis('EI'),
    SN: emptyAxis('SN'),
    TF: emptyAxis('TF'),
    JP: emptyAxis('JP'),
  }
  const poles: Record<MbtiAxis, { positive: number; negative: number }> = {
    EI: { positive: 0, negative: 0 },
    SN: { positive: 0, negative: 0 },
    TF: { positive: 0, negative: 0 },
    JP: { positive: 0, negative: 0 },
  }

  for (const [id, answerId] of Object.entries(selections)) {
    if (!answerId) continue
    const question = questionById(id)
    if (question.type !== 'hybrid' && question.type !== 'mbti') continue
    const answer = question.answers.find((item) => item.id === answerId)
    if (!answer) continue
    const axis = axes[question.axis]
    axis.signed += answer.mbtiScore
    axis.max += Math.abs(question.type === 'mbti' ? answer.mbtiScore : 1)
    axis.count += 1
    if (answer.mbtiScore > 0) poles[question.axis].positive += 1
    if (answer.mbtiScore < 0) poles[question.axis].negative += 1
    if (question.type === 'mbti') axis.dedicated = true
  }

  MBTI_AXES.forEach((axis, index) => {
    const item = axes[axis]
    item.hybridOnly = item.count > 0 && !item.dedicated
    item.index = item.max > 0 ? item.signed / item.max : 0
    item.firstPercent = 50 + 50 * item.index
    item.secondPercent = 100 - item.firstPercent
    item.insufficient = item.count < MBTI_MIN_RESPONSES
    if (item.signed > 0) item.letter = FIRST[axis]
    else if (item.signed < 0) item.letter = SECOND[axis]
    else if (poles[axis].positive !== poles[axis].negative) item.letter = poles[axis].positive > poles[axis].negative ? FIRST[axis] : SECOND[axis]
    else item.letter = (seed + index) % 2 === 0 ? FIRST[axis] : SECOND[axis]
    if (item.signed === 0) {
      item.band = 'undetermined'
      return
    }
    const magnitude = Math.abs(item.index)
    item.band = magnitude <= MBTI_SLIGHT_MAX ? 'slight' : magnitude <= MBTI_MODERATE_MAX ? 'moderate' : 'consistent'
  })

  const code = MBTI_AXES.map((axis) => axes[axis].letter).join('')
  const undetermined = MBTI_AXES.filter((axis) => axes[axis].letter === 'X')
  const slight = MBTI_AXES.filter((axis) => axes[axis].band === 'slight')
  const alternatives: string[] = []
  if (undetermined.length === 0 && slight.length === 1) {
    const axis = slight[0]
    const flipped = MBTI_AXES.map((item) => (item === axis ? (axes[item].signed > 0 ? SECOND[item] : FIRST[item]) : axes[item].letter)).join('')
    alternatives.push(flipped)
  }

  return { axes, code, alternatives, partial: undetermined.length > 0 }
}

export function axisLabel(axis: MbtiAxis, letter: MbtiLetter): string {
  if (letter === 'X') return `${FIRST[axis]}/${SECOND[axis]}`
  return letter
}

export function isAxisClear(axis: AxisScore): boolean {
  return !axis.insufficient && axis.band !== 'undetermined' && axis.band !== 'slight'
}

export function unclearAxes(profile: MbtiProfile): MbtiAxis[] {
  return [...MBTI_AXES].sort((left, right) => {
    const a = profile.axes[left]
    const b = profile.axes[right]
    if (a.insufficient !== b.insufficient) return a.insufficient ? -1 : 1
    if (a.letter === 'X' && b.letter !== 'X') return -1
    if (b.letter === 'X' && a.letter !== 'X') return 1
    return Math.abs(a.index) - Math.abs(b.index)
  })
}
