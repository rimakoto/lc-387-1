import { useGameState } from '@/hooks/useGameState'
import { StartScreen } from '@/components/StartScreen'
import { StatusBar } from '@/components/StatusBar'
import { GameBoard } from '@/components/GameBoard'
import { GameOverScreen } from '@/components/GameOverScreen'

export default function App() {
  const { state, startGame, handleCardClick, resetGame } = useGameState()

  return (
    <div className="game-bg">
      <div className="floating-shape w-96 h-96 bg-neon-purple/30 -top-20 -left-20" style={{ animationDelay: '0s' }} />
      <div className="floating-shape w-80 h-80 bg-neon-cyan/20 top-1/2 -right-20" style={{ animationDelay: '-5s' }} />
      <div className="floating-shape w-64 h-64 bg-neon-pink/20 -bottom-20 left-1/3" style={{ animationDelay: '-10s' }} />

      <div className="relative z-10 min-h-screen flex flex-col">
        {state.phase === 'idle' && (
          <div className="flex-1 flex items-center justify-center">
            <StartScreen onStart={startGame} />
          </div>
        )}

        {state.phase === 'playing' && (
          <div className="flex-1 flex flex-col py-4 sm:py-6 px-4 sm:px-6 gap-6 sm:gap-8">
            <StatusBar
              round={state.round}
              matchedPairs={state.matchedPairs}
              totalPairs={state.totalPairs}
              timeLeft={state.timeLeft}
              totalTime={state.totalTime}
            />

            <div className="flex-1 flex items-center justify-center">
              <GameBoard
                round={state.round}
                cards={state.cards}
                selectedIds={state.selectedIds}
                onCardClick={handleCardClick}
              />
            </div>
          </div>
        )}

        {state.phase === 'gameover' && (
          <div className="flex-1 flex items-center justify-center">
            <GameOverScreen
              completedRounds={state.completedRounds}
              onRestart={startGame}
              onHome={resetGame}
            />
          </div>
        )}
      </div>

      {state.showRoundClear && (
        <>
          <div className="round-clear-flash" />
          <div className="round-clear-text">
            <div className="text-center">
              <div
                className="text-5xl sm:text-7xl md:text-8xl font-bold font-display mb-4 bg-gradient-to-r from-neon-yellow via-neon-pink to-neon-cyan bg-clip-text text-transparent"
                style={{ textShadow: '0 0 40px rgba(253,203,110,0.5)' }}
              >
                第 {state.round} 轮完成!
              </div>
              <div className="text-2xl sm:text-3xl font-display text-white/80">
                🎉 准备下一轮...
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
