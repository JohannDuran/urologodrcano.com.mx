import { Fragment } from 'react'
import { cn } from '@/lib/cn'

/** Convierte **negritas** del contenido en <strong>. */
export function RichText({ text, strongClassName }: { text: string; strongClassName?: string }) {
  const parts = text.split('**')
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className={cn('font-semibold text-ink', strongClassName)}>
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
