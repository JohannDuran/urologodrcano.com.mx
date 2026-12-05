import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Props = {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
  invert?: boolean
  id?: string
}

export function SectionHeading({ eyebrow, title, lead, align = 'center', invert, id }: Props) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow && (
        <p
          className={cn(
            'mb-3 inline-flex items-center gap-2 font-display text-xs font-medium uppercase tracking-[0.18em]',
            invert ? 'text-brand-200' : 'text-brand-600',
          )}
        >
          <span className={cn('h-px w-6', invert ? 'bg-brand-300' : 'bg-brand-400')} aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          'text-balance font-display text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]',
          invert && 'text-white',
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', invert ? 'text-brand-100' : 'text-ink-soft')}>
          {lead}
        </p>
      )}
    </div>
  )
}
