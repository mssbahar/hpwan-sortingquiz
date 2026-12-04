import { describe, expect, it } from 'vitest'
import { PILOT_EXAMPLES } from '../src/data/pilotExamples.ts'
import { buildProfile } from '../src/utils/personalityAnalysis.ts'
import { hatWordCount } from '../src/utils/hatLetter.ts'

const BANNED = [
  'is why',
  'in these answers',
  'sits with',
  'rounding error',
  'on the record',
  'stayed near the door',
]

describe('sorting hat letters', () => {
  it('writes a multi-part letter for every saved attempt', () => {
    const letters = PILOT_EXAMPLES.map((example) => {
      const profile = buildProfile(example.attempt.selections, example.attempt.seed)
      return { id: example.id, hat: profile.story.hat, house: profile.primary }
    })
    for (const letter of letters) {
      const english = letter.hat.map((part) => part.en).join('\n')
      const malay = letter.hat.map((part) => part.ms).join('\n')
      expect(letter.hat.length).toBeGreaterThanOrEqual(5)
      expect(hatWordCount(letter.hat, 'en')).toBeGreaterThan(140)
      expect(hatWordCount(letter.hat, 'en')).toBeLessThan(280)
      expect(hatWordCount(letter.hat, 'ms')).toBeGreaterThan(100)
      expect(english).toMatch(/Gryffindor|Ravenclaw|Hufflepuff|Slytherin/)
      expect(malay).toMatch(/Gryffindor|Ravenclaw|Hufflepuff|Slytherin/)
      for (const phrase of BANNED) expect(english.toLowerCase()).not.toContain(phrase)
      const houseName = letter.house.length === 1 ? { G: 'Gryffindor', R: 'Ravenclaw', H: 'Hufflepuff', S: 'Slytherin' }[letter.house[0]] : ''
      if (houseName) expect(letter.hat.at(-1)?.en).toContain(houseName)
    }
    const belief = letters.find((letter) => letter.id === 'gryffindor-belief')
    const promise = letters.find((letter) => letter.id === 'gryffindor-promise')
    expect(belief?.hat.map((part) => part.en).join(' ')).not.toBe(promise?.hat.map((part) => part.en).join(' '))
    const beliefText = belief?.hat.map((part) => part.en).join(' ') ?? ''
    expect(beliefText).toMatch(/Ravenclaw/)
    expect(beliefText).toMatch(/Gryffindor/)
    expect(beliefText).toMatch(/make up your own mind/)
    const promiseText = promise?.hat.map((part) => part.en).join(' ') ?? ''
    expect(promiseText).toMatch(/say yes/)
    expect(promiseText).not.toMatch(/make up your own mind/)
    const textOf = (id: string) => letters.find((letter) => letter.id === id)?.hat.map((part) => part.en).join(' ')
    expect(textOf('slight-thinking')).not.toBe(textOf('tied-thinking'))
    expect(textOf('close')).not.toBe(textOf('refined'))
    expect(textOf('gryffindor-belief')).not.toBe(textOf('gryffindor-promise'))
  })
})
