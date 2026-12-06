import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  to: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Contador animado (requestAnimationFrame) que arranca al verse en pantalla. */
export function CountUp({ to, decimals = 0, prefix = '', suffix = '', duration = 1.6, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(() => (typeof window !== 'undefined' && reduceMotion() ? to : 0))

  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion()) return
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (now: number) => {
          const p = Math.max(0, Math.min((now - t0) / (duration * 1000), 1))
          setValue(to * (1 - Math.pow(1 - p, 4)))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  )
}
