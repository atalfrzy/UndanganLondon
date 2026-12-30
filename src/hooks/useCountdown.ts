import { useEffect, useState } from 'react'
import { getCountdown, type CountdownValue } from '../lib/utils'

/** Hitung mundur yang akurat terhadap jam sistem (tidak drift). */
export function useCountdown(targetISO: string): CountdownValue {
  const [value, setValue] = useState<CountdownValue>(() => getCountdown(targetISO))

  useEffect(() => {
    const tick = () => {
      const next = getCountdown(targetISO)
      setValue((prev) =>
        prev.days === next.days &&
        prev.hours === next.hours &&
        prev.minutes === next.minutes &&
        prev.seconds === next.seconds &&
        prev.isDone === next.isDone
          ? prev
          : next,
      )
    }
    let id: number | undefined
    const sync = () => {
      window.clearInterval(id)
      if (!document.hidden) {
        tick()
        id = window.setInterval(tick, 1000)
      }
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [targetISO])

  return value
}
