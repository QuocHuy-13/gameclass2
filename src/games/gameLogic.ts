import type { ComparisonSign, GameProgress, RoundingPlace } from './types'

export function parseStudentAnswer(value: string): number | null {
  const normalized = value.replace(/[\s,]/g, '')
  if (!/^\d+$/.test(normalized)) return null

  const answer = Number(normalized)
  return Number.isSafeInteger(answer) ? answer : null
}

export function isCorrectComparison(
  selected: ComparisonSign,
  expected: ComparisonSign,
): boolean {
  return selected === expected
}

export function isCorrectNumericAnswer(value: string, expected: number): boolean {
  return parseStudentAnswer(value) === expected
}

export function roundToPlace(value: number, place: RoundingPlace): number {
  const placeValue: Record<RoundingPlace, number> = {
    tens: 10,
    hundreds: 100,
    thousands: 1_000,
    tenThousands: 10_000,
    hundredThousands: 100_000,
  }
  const unit = placeValue[place]
  return Math.round(value / unit) * unit
}

export function formatNumberWithSpaces(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

export function createGameProgress(): GameProgress {
  return { questionIndex: 0, score: 0, feedback: null }
}

export function submitGameAnswer(progress: GameProgress, isCorrect: boolean): GameProgress {
  if (progress.feedback === 'correct') return progress
  return {
    ...progress,
    score: progress.score + Number(isCorrect),
    feedback: isCorrect ? 'correct' : 'wrong',
  }
}

export function advanceGameProgress(progress: GameProgress, total: number): GameProgress {
  if (progress.feedback !== 'correct' || progress.questionIndex >= total) return progress
  return { ...progress, questionIndex: progress.questionIndex + 1, feedback: null }
}
