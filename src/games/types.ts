export type GameId = 'secret' | 'compare'
export type ComparisonSign = '>' | '<' | '='

export interface SecretQuestion {
  expression: string
  answer: number
}

export interface CompareQuestion {
  left: string
  right: string
  answer: ComparisonSign
}
