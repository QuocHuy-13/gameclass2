import { describe, expect, it } from 'vitest'
import { compareQuestions, mysteryQuestions, roundingQuestions, secretQuestions } from './questions'
import {
  advanceGameProgress,
  createGameProgress,
  formatNumberWithSpaces,
  isCorrectComparison,
  isCorrectNumericAnswer,
  parseStudentAnswer,
  roundToPlace,
  submitGameAnswer,
} from './gameLogic'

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

  it('contains all ten mysterious-number questions with the verified answers', () => {
    expect(mysteryQuestions).toHaveLength(10)
    expect(mysteryQuestions.map(({ answer }) => answer)).toEqual([
      1563, 3229, 4, 5, 9, 0, 47, 4003, 32, 235,
    ])
    expect(mysteryQuestions[4]).toMatchObject({
      kind: 'missingDigit',
      left: '23 823',
      operator: '<',
      rightPrefix: '23 ',
      rightSuffix: '23',
    })
    expect(mysteryQuestions[5]).toMatchObject({
      kind: 'missingDigit',
      left: '56 015',
      operator: '>',
      rightPrefix: '56 0',
      rightSuffix: '9',
    })
    expect(mysteryQuestions[6]).toMatchObject({
      kind: 'sequence',
      before: ['21', '34'],
      after: ['60'],
    })
  })

  it('contains all ten rounding questions with accurate expected results', () => {
    expect(roundingQuestions).toHaveLength(10)
    expect(roundingQuestions.map(({ answer }) => answer)).toEqual([
      23600, 100000, 360000, 247000, 26600, 10000, 90000, 1000000, 4290, 400000,
    ])
    roundingQuestions.forEach(({ value, place, answer }) => {
      expect(roundToPlace(value, place)).toBe(answer)
    })
  })
})

describe('answer validation', () => {
  it('accepts grouped whole numbers but rejects partial and unsafe input', () => {
    expect(parseStudentAnswer('35 625')).toBe(35625)
    expect(parseStudentAnswer('35,625')).toBe(35625)
    expect(parseStudentAnswer('1 000 000')).toBe(1000000)
    expect(parseStudentAnswer('1,000,000')).toBe(1000000)
    expect(parseStudentAnswer('35.625')).toBeNull()
    expect(parseStudentAnswer('')).toBeNull()
    expect(parseStudentAnswer('9007199254740992')).toBeNull()
  })

  it('requires an exact numeric answer after grouping separators are normalized', () => {
    expect(isCorrectNumericAnswer('4 003', 4003)).toBe(true)
    expect(isCorrectNumericAnswer('400000', 400000)).toBe(true)
    expect(isCorrectNumericAnswer('399 999', 400000)).toBe(false)
    expect(isCorrectNumericAnswer('10', 0)).toBe(false)
    expect(formatNumberWithSpaces(1000000)).toBe('1 000 000')
  })

  it('only accepts the selected comparison sign when it matches', () => {
    expect(isCorrectComparison('=', '=')).toBe(true)
    expect(isCorrectComparison('<', '>')).toBe(false)
  })
})

describe('game progress', () => {
  it('scores each correct answer once and only advances after a correct answer', () => {
    const initial = createGameProgress()
    const wrong = submitGameAnswer(initial, false)
    expect(wrong.score).toBe(0)
    expect(advanceGameProgress(wrong, 10)).toBe(wrong)

    const correct = submitGameAnswer(wrong, true)
    expect(correct.score).toBe(1)
    expect(submitGameAnswer(correct, true)).toBe(correct)

    const next = advanceGameProgress(correct, 10)
    expect(next).toEqual({ questionIndex: 1, score: 1, feedback: null })
  })

  it('resets progress, score, and feedback when a new game is started', () => {
    const completedQuestion = submitGameAnswer(createGameProgress(), true)
    expect(createGameProgress()).toEqual({
      questionIndex: 0,
      score: 0,
      feedback: null,
    })
    expect(completedQuestion.score).toBe(1)
  })
})
