import type { CompareQuestion, SecretQuestion } from './types'

export const secretQuestions: SecretQuestion[] = [
  { expression: '23 079 + 12 546', answer: 35_625 },
  { expression: '102 576 + 35 705', answer: 138_281 },
  { expression: '335 625 + 113 268', answer: 448_893 },
  { expression: '789 043 - 345 779', answer: 443_264 },
  { expression: '36 950 - 13 677', answer: 23_273 },
  { expression: '658 105 - 593 216', answer: 64_889 },
  { expression: '36 512 × 3', answer: 109_536 },
  { expression: '12 365 × 7', answer: 86_555 },
  { expression: '50 607 ÷ 9', answer: 5_623 },
  { expression: '9 740 ÷ 4', answer: 2_435 },
]

export const compareQuestions: CompareQuestion[] = [
  { left: '23 079', right: '12 546', answer: '>' },
  { left: '102 576', right: '135 705', answer: '<' },
  { left: '335 625', right: '113 268', answer: '>' },
  { left: '789 043', right: '345 779', answer: '>' },
  { left: '36 950', right: '313 677', answer: '<' },
  { left: '658 105', right: '593 216', answer: '>' },
  { left: '7 068', right: '2 356 × 3', answer: '=' },
  { left: '12 365 ÷ 5', right: '2 473', answer: '=' },
  { left: '50 607', right: '50 600 + 7', answer: '=' },
  { left: '9 740', right: '1 563 × 4', answer: '>' },
]
