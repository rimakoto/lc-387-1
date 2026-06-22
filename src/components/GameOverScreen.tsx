import React from 'react'
import { Trophy, RotateCcw, Star, Sparkles } from 'lucide-react'

interface GameOverScreenProps {
  completedRounds: number
  onRestart: () => void
  onHome: () => void
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({
  completedRounds,
  onRestart,
  onHome,
}) => {
  const getTitle = () => {
    if (completedRounds === 0) return '再接再厉！'
    if (completedRounds <= 2) return '不错的开始！'
    if (completedRounds <= 5) return '表现出色！'
    if (completedRounds <= 8) return '太厉害了！'
    return '传奇玩家！'
  }

  const getMessage = () => {
    if (completedRounds === 0) return '多熟悉一下符号，下次会更好！'
    if (completedRounds <= 2) return '继续练习，你正在进步！'
    if (completedRounds <= 5) return '你的眼力和反应都很棒！'
    if (completedRounds <= 8) return '惊人的观察力，继续挑战吧！'
    return '你就是最强符号猎手！无人能敌！'
  }

  const stars = Math.min(5, Math.max(1, Math.ceil(completedRounds / 2)))

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-8 sm:py-12 text-center">
      <div
        className="relative inline-block mb-8 animate-bounce_in"
        style={{ animationDelay: '0.1s' }}
      >
        <div className="absolute inset-0 bg-neon-yellow/30 blur-3xl rounded-full scale-150" />
        <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-neon-yellow to-orange-400 flex items-center justify-center shadow-neon-yellow">
          <Trophy className="w-12 h-12 sm:w-16 sm:h-16 text-white" strokeWidth={2} />
        </div>
      </div>

      <div className="mb-8 animate-bounce_in" style={{ animationDelay: '0.2s' }}>
        <h2 className="text-4xl sm:text-5xl font-bold font-display text-white mb-3">
          游戏结束
        </h2>
        <p className="text-xl sm:text-2xl font-display text-neon-yellow">{getTitle()}</p>
      </div>

      <div
        className="bg-bg-dark2/60 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/10 mb-8 animate-bounce_in shadow-2xl"
        style={{ animationDelay: '0.3s' }}
      >
        <div className="mb-6">
          <div className="flex items-center justify-center gap-1 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-7 h-7 sm:w-9 sm:h-9 transition-all duration-500 ${
                  i < stars
                    ? 'text-neon-yellow fill-neon-yellow drop-shadow-[0_0_8px_rgba(253,203,110,0.6)]'
                    : 'text-white/20'
                }`}
                style={{ animationDelay: `${0.5 + i * 0.1}s` }}
                strokeWidth={2}
              />
            ))}
          </div>
          <p className="text-white/50 text-sm font-sans">评级</p>
        </div>

        <div className="mb-6">
          <p className="text-sm text-white/50 uppercase tracking-wider mb-2 font-sans">完成轮次</p>
          <div className="relative inline-block">
            <Sparkles className="absolute -top-3 -left-6 w-8 h-8 text-neon-cyan animate-pulse" strokeWidth={2} />
            <span className="text-7xl sm:text-8xl font-bold font-display bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-pink bg-clip-text text-transparent tabular-nums">
              {completedRounds}
            </span>
            <Sparkles className="absolute -top-3 -right-6 w-8 h-8 text-neon-pink animate-pulse" strokeWidth={2} />
          </div>
        </div>

        <p className="text-white/70 font-sans text-base sm:text-lg leading-relaxed">
          {getMessage()}
        </p>
      </div>

      <div
        className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-bounce_in"
        style={{ animationDelay: '0.4s' }}
      >
        <button
          onClick={onRestart}
          className="
            group relative w-full sm:w-auto px-10 py-5
            rounded-full
            bg-gradient-to-r from-neon-purple to-neon-cyan
            text-white text-xl font-bold font-display
            shadow-neon
            transform transition-all duration-300
            hover:scale-105 hover:shadow-neon-cyan
            active:scale-95
            flex items-center justify-center gap-3
          "
        >
          <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" strokeWidth={2} />
          再来一局
        </button>

        <button
          onClick={onHome}
          className="
            w-full sm:w-auto px-10 py-5
            rounded-full
            bg-bg-dark3/60 border border-white/20
            text-white/80 text-xl font-bold font-display
            transform transition-all duration-300
            hover:bg-white/10 hover:scale-105
            active:scale-95
            flex items-center justify-center gap-3
          "
        >
          返回首页
        </button>
      </div>
    </div>
  )
}
