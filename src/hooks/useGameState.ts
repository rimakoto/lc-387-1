import { useState, useCallback, useEffect, useRef } from 'react'
import type { GameState, CardItem } from '../types/game'
import { generateCards, getRoundConfig } from '../utils/cards'
import { useTimer } from './useTimer'

const INITIAL_STATE: GameState = {
  phase: 'idle',
  round: 0,
  cards: [],
  selectedIds: [],
  matchedPairs: 0,
  totalPairs: 0,
  timeLeft: 0,
  totalTime: 0,
  isLocked: false,
  completedRounds: 0,
  showRoundClear: false,
}

export function useGameState() {
  const [state, setState] = useState<GameState>(INITIAL_STATE)
  const matchTimeoutRef = useRef<number | null>(null)
  const clearFlashRef = useRef<number | null>(null)

  const handleTick = useCallback((delta: number) => {
    setState(prev => {
      if (prev.phase !== 'playing') return prev
      const newTime = Math.max(0, prev.timeLeft - delta)
      if (newTime <= 0) {
        return { ...prev, timeLeft: 0, phase: 'gameover' }
      }
      return { ...prev, timeLeft: newTime }
    })
  }, [])

  const handleTimeUp = useCallback(() => {
    setState(prev => ({ ...prev, timeLeft: 0, phase: 'gameover' }))
  }, [])

  useTimer({
    isRunning: state.phase === 'playing' && !state.showRoundClear,
    onTick: handleTick,
    onTimeUp: handleTimeUp,
  })

  const cleanupTimeouts = useCallback(() => {
    if (matchTimeoutRef.current !== null) {
      window.clearTimeout(matchTimeoutRef.current)
      matchTimeoutRef.current = null
    }
    if (clearFlashRef.current !== null) {
      window.clearTimeout(clearFlashRef.current)
      clearFlashRef.current = null
    }
  }, [])

  useEffect(() => {
    return cleanupTimeouts
  }, [cleanupTimeouts])

  const startGame = useCallback(() => {
    cleanupTimeouts()
    const round = 1
    const config = getRoundConfig(round)
    const cards = generateCards(config.pairs)

    setState({
      phase: 'playing',
      round,
      cards,
      selectedIds: [],
      matchedPairs: 0,
      totalPairs: config.pairs,
      timeLeft: config.time,
      totalTime: config.time,
      isLocked: false,
      completedRounds: 0,
      showRoundClear: false,
    })
  }, [cleanupTimeouts])

  const goToNextRound = useCallback(() => {
    setState(prev => {
      const nextRound = prev.round + 1
      const config = getRoundConfig(nextRound)
      const cards = generateCards(config.pairs)

      return {
        ...prev,
        phase: 'playing',
        round: nextRound,
        cards,
        selectedIds: [],
        matchedPairs: 0,
        totalPairs: config.pairs,
        timeLeft: config.time,
        totalTime: config.time,
        isLocked: false,
        completedRounds: prev.completedRounds + 1,
        showRoundClear: false,
      }
    })
  }, [])

  const handleCardClick = useCallback((cardId: string) => {
    setState(prev => {
      if (prev.phase !== 'playing' || prev.isLocked || prev.showRoundClear) return prev
      if (prev.selectedIds.includes(cardId)) return prev

      const clickedCard = prev.cards.find(c => c.id === cardId)
      if (!clickedCard || clickedCard.isMatched) return prev

      const newSelectedIds = [...prev.selectedIds, cardId]

      if (newSelectedIds.length === 1) {
        return { ...prev, selectedIds: newSelectedIds }
      }

      const [firstId, secondId] = newSelectedIds
      const firstCard = prev.cards.find(c => c.id === firstId)!
      const secondCard = prev.cards.find(c => c.id === secondId)!
      const isMatch = firstCard.matchKey === secondCard.matchKey

      if (isMatch) {
        const newMatched = prev.matchedPairs + 1
        const newCards = prev.cards.map(c =>
          c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c
        )
        const isRoundClear = newMatched >= prev.totalPairs

        if (isRoundClear) {
          matchTimeoutRef.current = window.setTimeout(() => {
            setState(p => ({ ...p, showRoundClear: true }))
            clearFlashRef.current = window.setTimeout(() => {
              goToNextRound()
            }, 1500)
          }, 600)
        }

        return {
          ...prev,
          cards: newCards,
          selectedIds: [],
          matchedPairs: newMatched,
          isLocked: false,
        }
      } else {
        matchTimeoutRef.current = window.setTimeout(() => {
          setState(p => ({ ...p, selectedIds: [], isLocked: false }))
        }, 600)

        return { ...prev, selectedIds: newSelectedIds, isLocked: true }
      }
    })
  }, [goToNextRound])

  const resetGame = useCallback(() => {
    cleanupTimeouts()
    setState(INITIAL_STATE)
  }, [cleanupTimeouts])

  return {
    state,
    startGame,
    handleCardClick,
    resetGame,
    currentConfig: state.round > 0 ? getRoundConfig(state.round) : null,
  }
}
