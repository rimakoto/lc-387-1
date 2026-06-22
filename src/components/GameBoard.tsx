import React from 'react'
import type { CardItem } from '../types/game'
import { Card } from './Card'
import { getRoundConfig } from '../utils/cards'

interface GameBoardProps {
  round: number
  cards: CardItem[]
  selectedIds: string[]
  onCardClick: (id: string) => void
}

export const GameBoard: React.FC<GameBoardProps> = ({ round, cards, selectedIds, onCardClick }) => {
  const config = getRoundConfig(round)

  const gridColsClass = {
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
    6: 'grid-cols-6',
  }[config.cols] || 'grid-cols-4'

  const responsiveGrid = `
    grid-cols-3 sm:${config.cols >= 4 ? 'grid-cols-4' : 'grid-cols-3'}
    md:${gridColsClass}
  `

  const maxWidthClass = {
    3: 'max-w-md',
    4: 'max-w-xl',
    5: 'max-w-2xl',
    6: 'max-w-4xl',
  }[config.cols] || 'max-w-2xl'

  const visibleCards = cards.filter(c => !c.isMatched)
  const wrongIds = selectedIds.length === 2
    ? (() => {
        const [id1, id2] = selectedIds
        const c1 = cards.find(c => c.id === id1)
        const c2 = cards.find(c => c.id === id2)
        if (c1 && c2 && c1.matchKey !== c2.matchKey) return selectedIds
        return []
      })()
    : []

  return (
    <div className={`w-full ${maxWidthClass} mx-auto`}>
      <div className={`grid ${responsiveGrid} gap-2 sm:gap-3 md:gap-4`}>
        {cards.map((card, index) => (
          <Card
            key={card.id}
            id={card.id}
            symbol={card.symbol}
            isSelected={selectedIds.includes(card.id)}
            isMatched={card.isMatched}
            isWrong={wrongIds.includes(card.id)}
            onClick={onCardClick}
            index={index}
          />
        ))}
      </div>

      <div className="mt-4 text-center">
        <p className="text-sm text-white/40 font-sans">
          剩余卡片: <span className="text-white/60 font-medium">{visibleCards.length}</span> 张
        </p>
      </div>
    </div>
  )
}
