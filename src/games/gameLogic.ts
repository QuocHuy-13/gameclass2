import type { ComparisonSign } from './types'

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
