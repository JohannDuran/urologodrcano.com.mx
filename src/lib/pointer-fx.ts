/**
 * Efectos de puntero con UN solo listener para todo el sitio (delegación de eventos).
 *  - data-spot     → luz que sigue al cursor (--mx, --my)
 *  - data-tilt     → inclinación 3D suave (--rx, --ry) y brillo (--gx, --gy)
 *  - data-magnet   → el botón se acerca un poco al cursor (--tx, --ty)
 *  - data-parallax → profundidad por capas (--px, --py entre -1 y 1)
 * Solo escribe variables CSS (nada de layout) y limita el trabajo a 1 vez por frame.
 * Se desactiva en pantallas táctiles.
 */
type El = HTMLElement

export function initPointerFx() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  let raf = 0
  let last: PointerEvent | null = null
  let tiltEl: El | null = null
  let magnetEl: El | null = null
  let parallaxEl: El | null = null

  const clear = (el: El | null, props: string[]) => {
    if (!el) return
    for (const p of props) el.style.removeProperty(p)
    el.removeAttribute('data-active')
  }
  const TILT = ['--rx', '--ry', '--gx', '--gy']
  const MAGNET = ['--tx', '--ty']
  const PARALLAX = ['--px', '--py']

  const flush = () => {
    raf = 0
    const e = last
    if (!e) return
    const target = e.target instanceof Element ? e.target : null

    // Luz que sigue al cursor (también en los contenedores padre)
    let spot = target?.closest<El>('[data-spot]') ?? null
    while (spot) {
      const r = spot.getBoundingClientRect()
      spot.style.setProperty('--mx', `${e.clientX - r.left}px`)
      spot.style.setProperty('--my', `${e.clientY - r.top}px`)
      spot = spot.parentElement?.closest<El>('[data-spot]') ?? null
    }

    // Profundidad por capas
    const par = target?.closest<El>('[data-parallax]') ?? null
    if (par !== parallaxEl) clear(parallaxEl, PARALLAX)
    parallaxEl = par
    if (par) {
      const r = par.getBoundingClientRect()
      par.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
      par.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
    }

    // Inclinación 3D
    const tilt = target?.closest<El>('[data-tilt]') ?? null
    if (tilt !== tiltEl) clear(tiltEl, TILT)
    tiltEl = tilt
    if (tilt) {
      const max = Number(tilt.dataset.tilt) || 6
      const r = tilt.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      tilt.style.setProperty('--rx', `${((0.5 - y) * max * 2).toFixed(2)}deg`)
      tilt.style.setProperty('--ry', `${((x - 0.5) * max * 2).toFixed(2)}deg`)
      tilt.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
      tilt.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
      tilt.setAttribute('data-active', '')
    }

    // Imán suave para botones
    const mag = target?.closest<El>('[data-magnet]') ?? null
    if (mag !== magnetEl) clear(magnetEl, MAGNET)
    magnetEl = mag
    if (mag) {
      const r = mag.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      mag.style.setProperty('--tx', `${(dx * 0.18).toFixed(1)}px`)
      mag.style.setProperty('--ty', `${(dy * 0.28).toFixed(1)}px`)
    }
  }

  const onMove = (e: PointerEvent) => {
    last = e
    if (!raf) raf = requestAnimationFrame(flush)
  }
  const onOut = (e: MouseEvent) => {
    if (e.relatedTarget) return
    clear(tiltEl, TILT)
    clear(magnetEl, MAGNET)
    clear(parallaxEl, PARALLAX)
    tiltEl = magnetEl = parallaxEl = null
  }

  document.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('mouseout', onOut)
  return () => {
    document.removeEventListener('pointermove', onMove)
    document.removeEventListener('mouseout', onOut)
    if (raf) cancelAnimationFrame(raf)
  }
}
