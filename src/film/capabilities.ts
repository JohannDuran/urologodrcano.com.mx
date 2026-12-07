/** ¿Conviene ejecutar la película 3D? (movimiento reducido, ahorro de datos…) */
export function canRunFilm() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
  if (nav.connection?.saveData) return false
  return true
}
