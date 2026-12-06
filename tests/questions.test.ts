import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ASSESSMENT_FORMS, QUESTIONS, questionById } from '../src/data/questionBank.ts'
import { HOUSE_IDS, type HouseId } from '../src/types.ts'
import type { HouseScores } from '../src/types/assessment.ts'

interface ParsedOption {
  letter: string
  en: string
  ms: string
  house: HouseScores
  comparison?: number
  tags: string[]
}

interface ParsedQuestion {
  id: string
  en: string
  ms: string
  options: ParsedOption[]
}

function empty(): HouseScores {
  return { G: 0, R: 0, H: 0, S: 0 }
}

function parseScore(cell: string): { house: HouseScores; comparison?: number } {
  const text = cell.trim()
  if (text === '0') return { house: empty() }
  const comparison = text.match(/^([+-][12]) \(([GRHS])\/([GRHS])\)$/)
  if (comparison) return { house: empty(), comparison: Number(comparison[1]) }
  const house = empty()
  for (const part of text.split('+').map((item) => item.trim())) {
    const match = part.match(/^([GRHS])(\d+)$/)
    if (!match) throw new Error(`Bad score ${text}`)
    house[match[1] as HouseId] = Number(match[2])
  }
  return { house }
}

function parseBank(markdown: string): ParsedQuestion[] {
  const questions: ParsedQuestion[] = []
  for (const block of markdown.split(/\n(?=### V5-)/)) {
    const id = block.match(/^### (V5-[A-Z]+-\d+)/)?.[1]
    if (!id) continue
    const en = block.match(/\*\*EN:\*\* (.+)/)?.[1]
    const ms = block.match(/\*\*BM:\*\* (.+)/)?.[1]
    if (!en || !ms) throw new Error(`Missing stem ${id}`)
    const options: ParsedOption[] = []
    for (const line of block.split('\n')) {
      if (!line.startsWith('| ') || line.includes('---') || line.includes('English')) continue
      const cells = line.split('|').slice(1, -1).map((cell) => cell.trim())
      if (cells.length !== 5) throw new Error(`${id} table ${line}`)
      const score = parseScore(cells[3])
      options.push({
        letter: cells[0],
        en: cells[1],
        ms: cells[2],
        house: score.house,
        comparison: score.comparison,
        tags: cells[4].split(',').map((tag) => tag.trim().replace(/\.\s+/g, '.')).filter(Boolean),
      })
    }
    questions.push({ id, en, ms, options })
  }
  return questions
}

function tokens(text: string): Set<string> {
  return new Set(text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((word) => word.length > 3))
}

function jaccard(left: Set<string>, right: Set<string>): number {
  let shared = 0
  for (const token of left) if (right.has(token)) shared += 1
  const union = left.size + right.size - shared
  return union === 0 ? 0 : shared / union
}

describe('V5 question bank', () => {
  const markdown = parseBank(readFileSync('docs/sorting-v5-questions.md', 'utf8'))

  it('matches the approved Markdown wording, scores and tags', () => {
    expect(QUESTIONS).toHaveLength(144)
    expect(markdown).toHaveLength(144)
    expect(QUESTIONS.reduce((sum, question) => sum + question.options.length, 0)).toBe(576)
    for (const source of markdown) {
      const live = questionById(source.id)
      expect(live.stem.en).toBe(source.en)
      expect(live.stem.ms).toBe(source.ms)
      expect(live.options).toHaveLength(4)
      source.options.forEach((option, index) => {
        const liveOption = live.options[index]
        expect(liveOption.id).toBe(`${source.id}-${option.letter}`)
        expect(liveOption.text.en).toBe(option.en)
        expect(liveOption.text.ms).toBe(option.ms)
        expect(liveOption.house).toEqual(option.house)
        expect(liveOption.comparison).toBe(option.comparison)
        expect(liveOption.evidence.map((item) => item.traitId).sort()).toEqual([...option.tags].sort())
        expect(liveOption.evidence.every((item) => item.fact.en === option.en && item.fact.ms === option.ms)).toBe(true)
      })
    }
  })

  it('keeps House points off expression and comparison items', () => {
    for (const question of QUESTIONS) {
      expect(question.stem.en + question.stem.ms).not.toMatch(/\bMBTI\b|ENFJ|introvert|extrovert/i)
      if (question.kind === 'house') {
        for (const house of HOUSE_IDS) {
          expect(question.options.reduce((sum, option) => sum + option.house[house], 0)).toBe(4)
        }
      } else {
        for (const option of question.options) {
          expect(HOUSE_IDS.every((house) => option.house[house] === 0)).toBe(true)
        }
      }
      if (question.kind === 'comparison') {
        expect(question.options.map((option) => option.comparison).sort((a, b) => (a ?? 0) - (b ?? 0))).toEqual([-2, -1, 1, 2])
      }
    }
  })

  it('gives every form the same House-score opportunities', () => {
    const signatures = ASSESSMENT_FORMS.map((form) => {
      const magnitudes: Record<HouseId, number[]> = { G: [], R: [], H: [], S: [] }
      const contexts = new Map<string, number>()
      let overlap = 0
      const questions = form.questionIds.map((id) => questionById(id))
      for (let index = 0; index < questions.length; index += 1) {
        for (let other = index + 1; other < questions.length; other += 1) {
          overlap = Math.max(overlap, jaccard(tokens(questions[index].stem.en), tokens(questions[other].stem.en)))
        }
      }
      expect(overlap).toBeLessThan(0.85)
      for (const question of questions) {
        if (question.kind !== 'house') continue
        contexts.set(question.context, (contexts.get(question.context) ?? 0) + 1)
        for (const house of HOUSE_IDS) magnitudes[house].push(...question.options.map((option) => option.house[house]))
      }
      expect(contexts.size).toBeGreaterThanOrEqual(3)
      for (const count of contexts.values()) expect(count).toBeLessThanOrEqual(4)
      for (const house of HOUSE_IDS) magnitudes[house].sort((left, right) => left - right)
      const signature = HOUSE_IDS.map((house) => magnitudes[house].join(',')).join('|')
      expect(new Set(signature.split('|')).size).toBe(1)
      return signature
    })
    expect(new Set(signatures).size).toBe(1)
  })
})
