import React from 'react'
import { Target, Trophy, Layers } from 'lucide-react'
import { TimeProgress } from './TimeProgress'

interface StatusBarProps {
  round: number
  matchedPairs: number
  totalPairs: number
  timeLeft: number
  totalTime: number
}

export const StatusBar: React.FC<StatusBarProps> = ({
  round,
  matchedPairs,
  totalPairs,
  timeLeft,
  totalTime,
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="bg-bg-dark2/60 backdrop-blur-md rounded-3xl p-4 sm:p-6 border border-white/10 shadow-2xl">
        <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-5">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Layers className="w-4 h-4 text-neon-purple" strokeWidth={2.5} />
              <span className="text-xs font-medium text-white/50 uppercase tracking-wider font-sans">
                轮次
              </span>
            </div>
            <div className="text-3xl sm:text-4xl font-bold font-display text-white tabular-nums">
              {round}
            </div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Trophy className="w-4 h-4 text-neon-yellow" strokeWidth={2.5} />
              <span className="text-xs font-medium text-white/50 uppercase tracking-wider font-sans">
                进度
              </span>
            </div>
            <div className="text-3xl sm:text-4xl font-bold font-display text-neon-yellow tabular-nums">
              {matchedPairs}
              <span className="text-lg text-white/40"> / {totalPairs}</span>
            </div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Target className="w-4 h-4 text-neon-cyan" strokeWidth={2.5} />
              <span className="text-xs font-medium text-white/50 uppercase tracking-wider font-sans">
                总数
              </span>
            </div>
            <div className="text-3xl sm:text-4xl font-bold font-display text-neon-cyan tabular-nums">
              {totalPairs * 2}
            </div>
          </div>
        </div>

        <TimeProgress timeLeft={timeLeft} totalTime={totalTime} />
      </div>
    </div>
  )
}
