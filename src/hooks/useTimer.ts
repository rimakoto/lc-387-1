import { useEffect, useRef, useCallback } from 'react'

interface UseTimerOptions {
  isRunning: boolean
  onTick: (remaining: number) => void
  onTimeUp: () => void
  interval?: number
}

export function useTimer({ isRunning, onTick, onTimeUp, interval = 1000 }: UseTimerOptions) {
  const timerRef = useRef<number | null>(null)
  const lastTickRef = useRef<number>(0)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!isRunning) {
      clearTimer()
      return
    }

    lastTickRef.current = Date.now()

    timerRef.current = window.setInterval(() => {
      const now = Date.now()
      const elapsed = Math.floor((now - lastTickRef.current) / interval)

      if (elapsed >= 1) {
        lastTickRef.current = now
        onTick(interval / 1000)
      }
    }, Math.min(interval, 100))

    return clearTimer
  }, [isRunning, onTick, interval, clearTimer])

  return { clearTimer }
}
