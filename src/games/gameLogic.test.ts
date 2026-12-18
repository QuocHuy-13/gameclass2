import { describe, expect, it } from 'vitest'
import { compareQuestions, secretQuestions } from './questions'
import { isCorrectComparison, parseStudentAnswer } from './gameLogic'

describe('official game questions', () => {
  it('contains all ten calculation questions with their supplied answers', () => {
    expect(secretQuestions).toHaveLength(10)
    expect(secretQuestions.map(({ answer }) => answer)).toEqual([
      35625, 138281, 448893, 443264, 23273, 64889, 109536, 86555, 5623, 2435,
    ])
  })

  it('contains all ten comparison questions with their supplied signs', () => {
    expect(compareQuestions).toHaveLength(10)
    expect(compareQuestions.map(({ answer }) => answer)).toEqual([
      '>', '<', '>', '>', '<', '>', '=', '=', '=', '>',
    ])
  })
})

describe('answer validation', () => {
  it('accepts grouped whole numbers but rejects partial and unsafe input', () => {
    expect(parseStudentAnswer('35 625')).toBe(35625)
    expect(parseStudentAnswer('35,625')).toBe(35625)
    expect(parseStudentAnswer('35.625')).toBeNull()
    expect(parseStudentAnswer('')).toBeNull()
    expect(parseStudentAnswer('9007199254740992')).toBeNull()
  })

  it('only accepts the selected comparison sign when it matches', () => {
    expect(isCorrectComparison('=', '=')).toBe(true)
    expect(isCorrectComparison('<', '>')).toBe(false)
  })
})
