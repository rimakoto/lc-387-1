import { SYMBOLS } from './symbols'
import type { CardItem, RoundConfig } from '../types/game'

function shuffleArray<T>(array: T[]): T[] {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function getRoundConfig(round: number): RoundConfig {
  if (round === 1) return { pairs: 6, cols: 4, rows: 3, time: 30 }
  if (round === 2) return { pairs: 8, cols: 4, rows: 4, time: 35 }
  if (round === 3) return { pairs: 10, cols: 5, rows: 4, time: 40 }
  if (round === 4) return { pairs: 12, cols: 6, rows: 4, time: 45 }
  if (round === 5) return { pairs: 15, cols: 6, rows: 5, time: 50 }
  const time = Math.max(15, 50 - (round - 5) * 3)
  return { pairs: 18, cols: 6, rows: 6, time }
}

export function generateCards(pairs: number): CardItem[] {
  const availableSymbols = shuffleArray(SYMBOLS).slice(0, pairs)
  const cardPairs: CardItem[] = []

  availableSymbols.forEach((symbol, index) => {
    const matchKey = `sym-${index}`
    for (let i = 0; i < 2; i++) {
      cardPairs.push({
        id: `${matchKey}-${i}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        symbolId: index,
        symbol,
        isMatched: false,
        matchKey,
      })
    }
  })

  return shuffleArray(cardPairs)
}
