import type Lenis from 'lenis'

/** Instancia de Lenis (scroll suave) mientras la película 3D está activa en escritorio. */
let lenis: Lenis | null = null

export function registerLenis(instance: Lenis | null) {
  lenis = instance
}

/** Desplaza hasta un elemento; usa Lenis si está activo, o el scroll nativo si no. */
export function scrollToElement(el: HTMLElement, behavior: ScrollBehavior = 'smooth') {
  if (lenis) lenis.scrollTo(el, { offset: -8, duration: 1.4 })
  else el.scrollIntoView({ behavior, block: 'start' })
}

export function stopScroll(stop: boolean) {
  if (!lenis) return
  if (stop) lenis.stop()
  else lenis.start()
}
