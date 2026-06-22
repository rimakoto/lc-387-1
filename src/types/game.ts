export interface CardItem {
  id: string
  symbolId: number
  symbol: string
  isMatched: boolean
  matchKey: string
}

export type GamePhase = 'idle' | 'playing' | 'gameover'

export interface GameState {
  phase: GamePhase
  round: number
  cards: CardItem[]
  selectedIds: string[]
  matchedPairs: number
  totalPairs: number
  timeLeft: number
  totalTime: number
  isLocked: boolean
  completedRounds: number
  showRoundClear: boolean
}

export interface RoundConfig {
  pairs: number
  cols: number
  rows: number
  time: number
}
