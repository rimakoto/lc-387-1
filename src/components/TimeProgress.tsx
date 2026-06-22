import React from 'react'

interface TimeProgressProps {
  timeLeft: number
  totalTime: number
}

export const TimeProgress: React.FC<TimeProgressProps> = ({ timeLeft, totalTime }) => {
  const percent = Math.max(0, Math.min(100, (timeLeft / totalTime) * 100))
  const isDanger = percent <= 25
  const isWarning = percent <= 50 && !isDanger

  const getBarGradient = () => {
    if (isDanger) {
      return 'linear-gradient(90deg, #FF4757 0%, #FF6B9D 100%)'
    }
    if (isWarning) {
      return 'linear-gradient(90deg, #FDCB6E 0%, #FF8C42 100%)'
    }
    return 'linear-gradient(90deg, #00CEC9 0%, #6C5CE7 100%)'
  }

  const formatTime = (seconds: number) => {
    const s = Math.ceil(seconds)
    return `${s}s`
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-white/70 font-sans">剩余时间</span>
        <span
          className={`text-xl font-bold font-display tabular-nums ${
            isDanger ? 'text-red-400 animate-danger_pulse' : isWarning ? 'text-orange-300' : 'text-neon-cyan'
          }`}
        >
          {formatTime(timeLeft)}
        </span>
      </div>

      <div
        className={`
          relative w-full h-4 rounded-full overflow-hidden
          bg-bg-dark3 border border-white/10
        `}
      >
        <div
          className={`absolute inset-0 rounded-full ${isDanger ? 'animate-danger_pulse' : ''}`}
          style={{
            opacity: 0.1,
            background: getBarGradient(),
          }}
        />

        <div
          className="h-full rounded-full transition-all duration-300 ease-out relative"
          style={{
            width: `${percent}%`,
            background: getBarGradient(),
            boxShadow: isDanger
              ? '0 0 15px rgba(255,71,87,0.6)'
              : isWarning
              ? '0 0 12px rgba(253,203,110,0.5)'
              : '0 0 12px rgba(0,206,201,0.5)',
          }}
        >
          <div
            className="absolute top-0 right-0 bottom-0 w-10 rounded-full"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4))',
            }}
          />
        </div>
      </div>
    </div>
  )
}
