import { useCallback, useState, type ReactNode } from 'react'

/**
 * No monta a sus hijos hasta que están cerca de la pantalla. Junto con React.lazy,
 * el código de la sección ni se descarga hasta que hace falta.
 */
export function Defer({ children, minHeight = '40rem' }: { children: ReactNode; minHeight?: string }) {
  const [show, setShow] = useState(false)
  const ref = useCallback((el: HTMLDivElement | null) => {
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShow(true)
        io.disconnect()
      },
      { rootMargin: '900px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (show) return <>{children}</>
  return <div ref={ref} aria-hidden style={{ minHeight }} />
}
