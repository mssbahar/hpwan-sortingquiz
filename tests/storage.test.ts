import { beforeEach, describe, expect, it } from 'vitest'
import { en } from '../src/i18n/en.ts'
import { ms } from '../src/i18n/ms.ts'
import { clearAttempt, createAttempt, loadAttempt, loadLanguage, saveAttempt, saveLanguage } from '../src/utils/storage.ts'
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
    expect(ms.ceremony.messages).toHaveLength(4)
    expect(en.ceremony.messages).toHaveLength(4)
  })

  it('keeps answers when the language changes and restores them after refresh', () => {
    const attempt = createAttempt(() => 0.25)
    attempt.selections = { [attempt.coreOrder[0]]: attempt.answerOrder[attempt.coreOrder[0]][0] }
    attempt.index = 4
    saveAttempt(attempt)
    saveLanguage('ms')
    expect(loadLanguage()).toBe('ms')
    const restored = loadAttempt()
    expect(restored?.coreOrder).toEqual(attempt.coreOrder)
    expect(restored?.selections).toEqual(attempt.selections)
    expect(restored?.answerOrder).toEqual(attempt.answerOrder)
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
    expect(sceneForQuestion(5)).toBe('corridor')
    expect(sceneForQuestion(9)).toBe('library')
    expect(sceneForQuestion(13)).toBe('courtyard')
    expect(sceneForQuestion(17)).toBe('observatory')
    expect(sceneForQuestion(22)).toBe('greathall')
  })

  it('rejects an old 15-question session and a version 4 attempt', () => {
    sessionStorage.setItem('sorting-ceremony-attempt', JSON.stringify({ questionOrder: Array(15).fill('Q01') }))
    expect(loadAttempt()).toBeNull()
    sessionStorage.setItem('sorting-ceremony-attempt', JSON.stringify({ schemaVersion: 4, coreOrder: Array(23).fill('V5-CV-01') }))
    expect(loadAttempt()).toBeNull()
    expect(loadLanguage()).toBe('en')
  })
})
