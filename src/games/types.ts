export type GameId = 'secret' | 'compare' | 'mystery' | 'rounding'
export type ComparisonSign = '>' | '<' | '='
export type RoundingPlace = 'tens' | 'hundreds' | 'thousands' | 'tenThousands' | 'hundredThousands'
export type GameFeedback = 'correct' | 'wrong' | 'choose' | null

export interface GameProgress {
  questionIndex: number
  score: number
  feedback: GameFeedback
}

export interface BilingualHint {
  vi: string
  en: string
}

export interface SecretQuestion {
  expression: string
  answer: number
}

export interface CompareQuestion {
  left: string
  right: string
  answer: ComparisonSign
}

interface MysteryQuestionBase {
  answer: number
  hint: BilingualHint
}

export type MysteryQuestion =
  | (MysteryQuestionBase & {
      kind: 'expression'
      expression: string
    })
  | (MysteryQuestionBase & {
      kind: 'missingDigit'
      left: string
      operator: '<' | '>'
      rightPrefix: string
      rightSuffix: string
    })
  | (MysteryQuestionBase & {
      kind: 'sequence'
      before: string[]
      after: string[]
    })

export interface RoundingQuestion {
  value: number
  place: RoundingPlace
  answer: number
}
