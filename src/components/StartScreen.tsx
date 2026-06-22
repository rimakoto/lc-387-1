import React from 'react'
import { Play, MousePointer2, Clock, Zap } from 'lucide-react'

interface StartScreenProps {
  onStart: () => void
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const rules = [
    {
      icon: <MousePointer2 className="w-8 h-8" strokeWidth={2} />,
      title: '点击配对',
      desc: '找到两张相同的符号卡片，先后点击配对',
      color: 'text-neon-cyan',
      bg: 'from-neon-cyan/20 to-neon-cyan/5',
      border: 'border-neon-cyan/30',
    },
    {
      icon: <Clock className="w-8 h-8" strokeWidth={2} />,
      title: '限时挑战',
      desc: '在限定时间内消除所有配对，超时游戏结束',
      color: 'text-neon-pink',
      bg: 'from-neon-pink/20 to-neon-pink/5',
      border: 'border-neon-pink/30',
    },
    {
      icon: <Zap className="w-8 h-8" strokeWidth={2} />,
      title: '逐轮提速',
      desc: '全部消除进入下一轮，时间越来越紧张',
      color: 'text-neon-yellow',
      bg: 'from-neon-yellow/20 to-neon-yellow/5',
      border: 'border-neon-yellow/30',
    },
  ]

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <div className="text-center mb-10 sm:mb-14">
        <div className="inline-block animate-float">
          <h1
            className="text-5xl sm:text-7xl md:text-8xl font-bold font-display mb-4 bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-pink bg-clip-text text-transparent"
            style={{
              textShadow: '0 0 60px rgba(108,92,231,0.4)',
              filter: 'drop-shadow(0 0 30px rgba(0,206,201,0.3))',
            }}
          >
            符号速配
          </h1>
        </div>
        <p className="text-lg sm:text-xl text-white/60 font-medium font-sans tracking-wide">
          Neon Match · 找相同符号速配游戏
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-14">
        {rules.map((rule, i) => (
          <div
            key={i}
            className={`
              relative p-5 sm:p-6 rounded-2xl
              bg-gradient-to-br ${rule.bg}
              border ${rule.border}
              backdrop-blur-sm
              transform transition-all duration-300
              hover:scale-105 hover:-translate-y-1
              animate-bounce_in
            `}
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div className={`${rule.color} mb-4`}>{rule.icon}</div>
            <h3 className={`text-lg sm:text-xl font-bold font-display ${rule.color} mb-2`}>
              {rule.title}
            </h3>
            <p className="text-sm sm:text-base text-white/60 font-sans leading-relaxed">
              {rule.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-5">
        <button
          onClick={onStart}
          className="
            group relative px-12 sm:px-16 py-5 sm:py-6
            rounded-full
            bg-gradient-to-r from-neon-purple to-neon-cyan
            text-white text-xl sm:text-2xl font-bold font-display
            shadow-neon
            animate-pulse_glow
            transform transition-all duration-300
            hover:scale-110 hover:shadow-neon-cyan
            active:scale-95
            overflow-hidden
          "
        >
          <span
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
              animation: 'shimmer 2s ease-in-out infinite',
            }}
          />
          <span className="relative flex items-center gap-3">
            <Play className="w-6 h-6 sm:w-8 sm:h-8" fill="currentColor" strokeWidth={2} />
            开始游戏
          </span>
        </button>

        <div className="flex items-center gap-2 text-white/40 text-sm font-sans">
          <div className="flex -space-x-2">
            {['🌟', '🎯', '💎', '🔥'].map((s, i) => (
              <span
                key={i}
                className="w-8 h-8 rounded-full bg-bg-dark3/80 border border-white/10 flex items-center justify-center text-base"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {s}
              </span>
            ))}
          </div>
          <span>32 种精美符号等你挑战</span>
        </div>
      </div>
    </div>
  )
}
