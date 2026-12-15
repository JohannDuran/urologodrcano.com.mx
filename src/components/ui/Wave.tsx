import { cn } from '@/lib/cn'

/**
 * Borde ondulado entre secciones. Se coloca al final de una sección y toma el color
 * de la siguiente con `text-*` (usa currentColor), así el corte no queda recto y plano.
 */
export function Wave({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={cn('pointer-events-none absolute inset-x-0 bottom-0 block h-8 w-full fill-current sm:h-14', className)}
    >
      <path d="M0 80V46c120 20 240 28 360 20 160-11 260-52 420-54 190-2 280 38 420 40 100 1 170-14 240-30v58H0Z" />
    </svg>
  )
}
