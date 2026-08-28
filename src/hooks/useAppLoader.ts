import { useEffect, useState } from 'react'

export function useAppLoader(minDuration = 2200) {
  const [progress, setProgress] = useState(0)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const startedAt = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - startedAt) / minDuration)
      const eased = 1 - (1 - t) ** 3
      const next = Math.round(eased * 100)
      setProgress(next)

      if (t < 1) {
        frame = requestAnimationFrame(tick)
        return
      }

      setProgress(100)
      window.setTimeout(() => setIsReady(true), 320)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [minDuration])

  return { progress, isReady }
}
