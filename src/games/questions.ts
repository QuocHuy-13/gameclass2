import type {
  CompareQuestion,
  MysteryQuestion,
  RoundingQuestion,
  SecretQuestion,
} from './types'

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

export const mysteryQuestions: MysteryQuestion[] = [
  {
    kind: 'expression',
    expression: '45 823 + ____ = 47 386',
    answer: 1_563,
    hint: {
      vi: 'Lấy tổng trừ đi số hạng đã biết để tìm số còn thiếu.',
      en: 'Subtract the known addend from the total.',
    },
  },
  {
    kind: 'expression',
    expression: '25 036 - ____ = 21 807',
    answer: 3_229,
    hint: {
      vi: 'Lấy số bị trừ trừ đi hiệu để tìm số trừ.',
      en: 'Subtract the difference from the starting number.',
    },
  },
  {
    kind: 'expression',
    expression: '7 236 × _____ = 28 944',
    answer: 4,
    hint: {
      vi: 'Chia tích 28 944 cho 7 236.',
      en: 'Divide 28,944 by 7,236.',
    },
  },
  {
    kind: 'expression',
    expression: '18 290 : ____ = 3 658',
    answer: 5,
    hint: {
      vi: 'Chia 18 290 cho thương 3 658.',
      en: 'Divide 18,290 by the quotient 3,658.',
    },
  },
  {
    kind: 'missingDigit',
    left: '23 823',
    operator: '<',
    rightPrefix: '23 ',
    rightSuffix: '23',
    answer: 9,
    hint: {
      vi: 'So sánh hai số từ trái sang phải; chữ số khác nhau đầu tiên quyết định kết quả.',
      en: 'Compare from left to right; the first different digit decides the result.',
    },
  },
  {
    kind: 'missingDigit',
    left: '56 015',
    operator: '>',
    rightPrefix: '56 0',
    rightSuffix: '9',
    answer: 0,
    hint: {
      vi: 'So sánh từng chữ số từ trái sang phải để giữ dấu lớn hơn.',
      en: 'Compare each digit from left to right to keep the greater-than sign true.',
    },
  },
  {
    kind: 'sequence',
    before: ['21', '34'],
    after: ['60'],
    answer: 47,
    hint: {
      vi: 'Tìm quy luật tăng đều giữa hai số liên tiếp.',
      en: 'Look for the constant increase between consecutive numbers.',
    },
  },
  {
    kind: 'expression',
    expression: '4 tấn 3 kg = ____ kg',
    answer: 4_003,
    hint: {
      vi: '1 tấn bằng 1 000 kg; sau đó cộng thêm 3 kg.',
      en: 'One metric ton is 1,000 kg; then add 3 kg.',
    },
  },
  {
    kind: 'expression',
    expression: '320 000 cm² = ____ m²',
    answer: 32,
    hint: {
      vi: '1 m² bằng 10 000 cm²; chia cho 10 000.',
      en: 'One square meter is 10,000 cm²; divide by 10,000.',
    },
  },
  {
    kind: 'expression',
    expression: '2 thế kỉ 35 năm = ____ năm',
    answer: 235,
    hint: {
      vi: '1 thế kỉ bằng 100 năm; cộng thêm 35 năm.',
      en: 'One century is 100 years; then add 35 years.',
    },
  },
]

export const roundingQuestions: RoundingQuestion[] = [
  { value: 23_568, place: 'hundreds', answer: 23_600 },
  { value: 145_067, place: 'hundredThousands', answer: 100_000 },
  { value: 356_212, place: 'tenThousands', answer: 360_000 },
  { value: 246_540, place: 'thousands', answer: 247_000 },
  { value: 26_555, place: 'hundreds', answer: 26_600 },
  { value: 9_540, place: 'thousands', answer: 10_000 },
  { value: 94_897, place: 'tenThousands', answer: 90_000 },
  { value: 994_897, place: 'hundredThousands', answer: 1_000_000 },
  { value: 4_294, place: 'tens', answer: 4_290 },
  { value: 394_897, place: 'hundredThousands', answer: 400_000 },
]
