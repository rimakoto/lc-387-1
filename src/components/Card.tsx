import React, { memo } from 'react'

interface CardProps {
  id: string
  symbol: string
  isSelected: boolean
  isMatched: boolean
  isWrong?: boolean
  onClick: (id: string) => void
  index: number
}

const CardBase: React.FC<CardProps> = ({ id, symbol, isSelected, isMatched, isWrong, onClick, index }) => {
  const handleClick = () => {
    if (!isMatched) {
      onClick(id)
    }
  }

  const baseClasses = `
    relative flex items-center justify-center
    w-full aspect-square rounded-2xl
    cursor-pointer select-none
    transition-all duration-200 ease-out
    transform-gpu
  `

  const stateClasses = isMatched
    ? `
        bg-gradient-to-br from-neon-yellow/20 to-neon-pink/20
        border-2 border-neon-yellow/40
        animate-match_success
        opacity-0 scale-0 pointer-events-none
      `
    : isSelected
    ? `
        bg-gradient-to-br from-neon-purple/40 to-neon-cyan/30
        border-2 border-neon-cyan
        shadow-neon-cyan
        scale-105 -translate-y-1
      `
    : isWrong
    ? `
        bg-gradient-to-br from-red-500/30 to-red-600/20
        border-2 border-red-400
        animate-shake
      `
    : `
        bg-gradient-to-br from-bg-dark3/90 to-bg-dark2/90
        border-2 border-neon-purple/30
        hover:border-neon-cyan/60 hover:shadow-neon-cyan/30
        hover:scale-102 hover:-translate-y-0.5
        active:scale-95
      `

  const symbolSizeClasses = `
    text-3xl sm:text-4xl md:text-5xl
    ${isMatched ? 'animate-bounce' : ''}
    ${isSelected ? 'scale-110' : ''}
    transition-transform duration-200
  `

  return (
    <div
      className={`${baseClasses} ${stateClasses} animate-card_appear`}
      style={{ animationDelay: `${Math.min(index * 0.03, 0.5)}s` }}
      onClick={handleClick}
      role="button"
      tabIndex={isMatched ? -1 : 0}
      aria-label={`符号卡片 ${symbol}${isMatched ? ' 已配对' : ''}${isSelected ? ' 已选中' : ''}`}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !isMatched) {
          e.preventDefault()
          handleClick()
        }
      }}
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.15) 0%, transparent 50%)',
        }}
      />

      <span className={symbolSizeClasses} style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
        {symbol}
      </span>

      {isSelected && (
        <div className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden">
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background:
                'linear-gradient(135deg, transparent 0%, rgba(0,206,201,0.1) 50%, transparent 100%)',
              animation: 'shimmer 1.5s ease-in-out infinite',
            }}
          />
        </div>
      )}

      {isMatched && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 30px rgba(253,203,110,0.4)',
          }}
        />
      )}
    </div>
  )
}

export const Card = memo(CardBase)
