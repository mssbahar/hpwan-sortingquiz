import { beforeEach, describe, expect, it } from 'vitest'
import { en } from '../src/i18n/en.ts'
import { ms } from '../src/i18n/ms.ts'
import { createAttempt, clearAttempt, loadAttempt, loadLanguage, saveAttempt, saveLanguage } from '../src/utils/storage.ts'
import { sceneForQuestion } from '../src/utils/scenes.ts'

function paths(value: unknown, prefix = ''): string[] {
  if (typeof value === 'function') return [prefix]
  if (Array.isArray(value)) return value.flatMap((item, index) => paths(item, `${prefix}[${index}]`))
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) => paths(child, prefix ? `${prefix}.${key}` : key))
  }
  return [prefix]
}

describe('language and progress', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  it('has the same English and Malay copy keys', () => {
    expect(paths(ms)).toEqual(paths(en))
    expect(ms.ceremony.messages).toHaveLength(3)
    expect(en.ceremony.messages).toHaveLength(3)
  })

  it('keeps answers when the language changes and restores them after refresh', () => {
    const attempt = createAttempt(() => 0.25)
    attempt.selections = { [attempt.questionOrder[0]]: attempt.answerOrder[attempt.questionOrder[0]][0] }
    attempt.index = 4
    saveAttempt(attempt)
    saveLanguage('ms')
    expect(loadLanguage()).toBe('ms')
    expect(loadAttempt()).toEqual(attempt)
  })

  it('clears the attempt on retake without forgetting the language', () => {
    saveAttempt(createAttempt(() => 0.9))
    saveLanguage('ms')
    clearAttempt()
    expect(loadAttempt()).toBeNull()
    expect(loadLanguage()).toBe('ms')
  })

  it('moves the backdrop through the castle without using house colours', () => {
    expect(sceneForQuestion(0)).toBe('entrance')
    expect(sceneForQuestion(4)).toBe('corridor')
    expect(sceneForQuestion(8)).toBe('library')
    expect(sceneForQuestion(10)).toBe('moonlight')
    expect(sceneForQuestion(14)).toBe('greathall')
  })
})
