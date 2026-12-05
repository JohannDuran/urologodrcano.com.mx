import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'

type BorderBeamProps = {
  className?: string
  size?: number
  duration?: number
  delay?: number
  borderWidth?: number
  colorFrom?: string
  colorTo?: string
}

/**
 * Haz de luz que recorre el borde del contenedor padre (debe ser `relative`).
 * Adaptado de VengeanceUI (MIT) — ver `.border-beam` en index.css.
 */
export function BorderBeam({
  className,
  size = 220,
  duration = 8,
  delay = 0,
  borderWidth = 2,
  colorFrom = '#ffffff',
  colorTo = '#b55aee',
}: BorderBeamProps) {
  return (
    <div
      aria-hidden
      className={cn('border-beam', className)}
      style={
        {
          '--beam-size': size,
          '--beam-duration': duration,
          '--beam-delay': delay,
          '--beam-width': borderWidth,
          '--beam-from': colorFrom,
          '--beam-to': colorTo,
        } as CSSProperties
      }
    />
  )
}
