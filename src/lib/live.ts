import { useCallback } from 'react'

/**
 * Marca como "en pantalla" (data-live-on) las secciones con data-live.
 * El CSS solo anima mientras la sección se ve: fuera de pantalla no gasta nada.
 */
let io: IntersectionObserver | undefined

function observer() {
  io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.target.toggleAttribute('data-live-on', e.isIntersecting)
    },
    { rootMargin: '120px' },
  )
  return io
}

export function useLive<T extends HTMLElement>() {
  return useCallback((el: T | null) => {
    if (!el) return
    const o = observer()
    o.observe(el)
    return () => o.unobserve(el)
  }, [])
}
