import { createElement, useCallback, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'article' | 'section'
}

/**
 * Un solo IntersectionObserver para todo el sitio. Al entrar en pantalla se añade
 * la clase `is-in` y el CSS (solo opacity + transform) hace la transición.
 * Sin librerías de animación: mucho más ligero que un observador por elemento.
 */
let io: IntersectionObserver | undefined

function observer() {
  io ??= new IntersectionObserver(
    (entries, o) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-in')
        o.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  return io
}

export function Reveal({ children, className, delay = 0, y = 24, as: Tag = 'div' }: RevealProps) {
  const ref = useCallback((el: HTMLElement | null) => {
    if (!el) return
    const o = observer()
    o.observe(el)
    return () => o.unobserve(el)
  }, [])

  return createElement(
    Tag,
    {
      ref,
      className: cn('reveal', className),
      style: { '--d': `${delay}s`, '--y': `${y}px` } as CSSProperties,
    },
    children,
  )
}
