import { ArrowRight, ChevronsDown, Cpu, HeartHandshake, Siren, Star, Stethoscope, type LucideIcon } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { WhatsAppButton } from '@/components/ui/Button'
import { RichText } from '@/components/ui/RichText'
import { DOCTOR, HERO, LOCATION, CONDITIONS, SURGERIES } from '@/data/site'
import { procedurePath } from '@/data/procedures-meta'
import { cn } from '@/lib/cn'
import { canRunFilm } from './capabilities'
import { APPROACH, BUILD_ORDER, CHAPTERS, type PartId } from './data'
import type { FilmEngine } from './engine'
import { Selector } from './Selector'

const HERO_INTRO = HERO.intro.split(' Para lograrlo')[0]
const APPROACH_ICONS: LucideIcon[] = [HeartHandshake, Stethoscope, Cpu, Siren]

/**
 * Película de scroll: un escenario 3D fijo (canvas) y capítulos de texto encima.
 * Mobile first: en pantallas angostas el modelo va arriba y el texto abajo (pantalla dividida).
 * Si no hay WebGL, el usuario pide menos movimiento o ahorra datos, se muestra la versión estática
 * con el mismo contenido (sin descargar Three.js).
 */
export function Film() {
  const rootRef = useRef<HTMLElement>(null)
  const engineRef = useRef<FilmEngine | null>(null)
  const [live, setLive] = useState(canRunFilm)
  const [ready, setReady] = useState(false)
  const [chapter, setChapter] = useState(0)
  const [inView, setInView] = useState(true)

  // Carga el motor 3D cuando el navegador está libre (no bloquea el primer pintado)
  useEffect(() => {
    if (!live) return
    let cancelled = false
    let engine: FilmEngine | null = null
    const start = () => {
      import('./engine')
        .then(({ startFilm }) => {
          const root = rootRef.current
          if (cancelled || !root) return
          engine = startFilm(root, {
            onChapter: setChapter,
            onFail: () => setLive(false),
            onReady: () => setReady(true),
          })
          if (engine) engineRef.current = engine
          else setLive(false)
        })
        .catch(() => {
          if (!cancelled) setLive(false)
        })
    }
    const hasIdle = typeof window.requestIdleCallback === 'function'
    const idle = hasIdle ? window.requestIdleCallback(start, { timeout: 900 }) : window.setTimeout(start, 250)
    return () => {
      cancelled = true
      if (hasIdle) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      engine?.destroy()
      engineRef.current = null
      setReady(false)
    }
  }, [live])

  // El HUD solo se muestra mientras la película está en pantalla
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.02 })
    io.observe(root)
    return () => io.disconnect()
  }, [])

  // Avisa al resto de la página (botón de WhatsApp) que la película está en pantalla
  useEffect(() => {
    const el = document.documentElement
    if (live && inView) el.dataset.film = 'on'
    else delete el.dataset.film
    return () => {
      delete el.dataset.film
    }
  }, [live, inView])

  const onFocus = useCallback((parts: PartId[]) => engineRef.current?.setFocus(parts), [])

  const hudOn = live && ready && inView && chapter > 0

  return (
    <section
      id="inicio"
      ref={rootRef}
      data-film
      data-live={live ? '' : undefined}
      data-ready={ready ? '' : undefined}
      aria-label="Presentación de la clínica"
      className="film"
    >
      <a href="#certificaciones" className="film-skip">
        Saltar presentación
      </a>

      {/* Escenario 3D fijo */}
      <div data-stage aria-hidden className="film-stage">
        <canvas data-canvas className="film-canvas" />
        <div className="film-glow" />
        <div className="film-vignette" />
        <div data-iris className="film-iris" />
      </div>

      <div className="film-chapters">
        {/* ------------------------------------------------ 0 · Inicio */}
        <article data-ch="hero" id="hero" className="ch ch-hero">
          <div className="ch-sticky">
            <div data-win="-1 0.55 0.14" className="hero-copy">
              <p className="hero-eyebrow">{DOCTOR.eyebrow}</p>
              <h1 className="hero-title">{HERO.title}</h1>
              <p className="hero-lead">{HERO_INTRO}</p>
              <div className="hero-cta">
                <WhatsAppButton size="lg" variant="primary" className="hero-btn">
                  {HERO.cta}
                </WhatsAppButton>
                <a href="#enfoque" className="hero-link group">
                  Cómo trabajamos
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </a>
              </div>
              <p className="hero-rating">
                <Star className="size-4 fill-amber-300 text-amber-300" aria-hidden />
                <span>
                  <strong>{LOCATION.rating}</strong> en Google · {LOCATION.reviews} reseñas
                </span>
              </p>
            </div>
            <div data-win="-1 0.3 0.1" aria-hidden className="hero-cue">
              <ChevronsDown className="size-5" />
              <span>Desliza</span>
            </div>
          </div>
        </article>

        {/* ------------------------------------------------ 1 · Pantalla dividida */}
        <article data-ch="enfoque" id="enfoque" className="ch ch-enfoque" aria-labelledby="enfoque-titulo">
          <div className="ch-sticky">
            <div className="split">
              <div className="split-head">
                <h2 id="enfoque-titulo" className="split-title">
                  Nuestro enfoque
                </h2>
                <p className="split-count" aria-hidden>
                  <span className="split-n">
                    <span className="split-col" style={{ '--c': 0 } as CSSProperties}>
                      <i>1</i>
                      <i>2</i>
                      <i>3</i>
                      <i>4</i>
                    </span>
                  </span>
                  <span>/ {APPROACH.length}</span>
                </p>
              </div>
              <div className="split-view">
                <ul data-track className="split-track">
                  {APPROACH.map((c, i) => (
                    <li key={c.title} data-card className="card" data-on={i === 0 ? '' : undefined}>
                      <span className="card-icon" aria-hidden>
                        {(() => {
                          const Icon = APPROACH_ICONS[i]
                          return <Icon className="size-5" />
                        })()}
                      </span>
                      <h3 className="card-title">{c.title}</h3>
                      <p className="card-text">{c.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>

        {/* ------------------------------------------------ 2 · Portal + láser */}
        <article data-ch="cirugia" id="cirugia" className="ch ch-cirugia" aria-labelledby="cirugia-titulo">
          <div className="ch-sticky">
            <div data-win="-1 0.2 0.06" className="cap cap-lead">
              <h2 id="cirugia-titulo" className="cap-title">
                {SURGERIES.title}
              </h2>
              <p className="cap-text">
                <RichText text={SURGERIES.lead[0]} strongClassName="text-white" />
              </p>
              <p className="cap-hint">
                <ChevronsDown className="size-4" aria-hidden /> Sigue bajando: entramos al riñón
              </p>
            </div>

            {SURGERIES.items.map((s, i) => {
              const start = [0.3, 0.52, 0.74][i]
              const end = [0.52, 0.74, 0.94][i]
              return (
                <div key={s.slug} data-win={`${start} ${end} 0.05`} className="cap">
                  <h3 className="cap-title cap-title-sm">{s.title}</h3>
                  <p className="cap-text">
                    <RichText text={s.text} strongClassName="text-white" />
                  </p>
                  <Link to={procedurePath(s.slug)} className="cap-link group">
                    Más información
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                </div>
              )
            })}
          </div>
        </article>

        {/* ------------------------------------------------ 3 · Se construye (time-lapse) */}
        <article data-ch="padecimientos" id="padecimientos" className="ch ch-padecimientos" aria-labelledby="padecimientos-titulo">
          <div className="ch-sticky">
            <div data-win="-1 0.11 0.05" className="cap cap-lead">
              <h2 id="padecimientos-titulo" className="cap-title">
                {CONDITIONS.title}
              </h2>
              <p className="cap-text">{CONDITIONS.lead}</p>
            </div>

            {BUILD_ORDER.map((c, i) => {
              const start = [0.13, 0.33, 0.52, 0.72][i]
              const end = [0.33, 0.52, 0.72, 0.97][i]
              return (
                <div key={c.title} data-win={`${start} ${end} 0.05`} className="cap">
                  <h3 className="cap-title cap-title-sm">{c.title}</h3>
                  <p className="cap-text">
                    <RichText text={c.text} strongClassName="text-white" />
                  </p>
                </div>
              )
            })}
          </div>
        </article>

        {/* ------------------------------------------------ 4 · Selector con hover */}
        <article data-ch="selector" id="procedimientos-3d" className="ch ch-selector" aria-label="Elige tu procedimiento">
          <div className="ch-sticky">
            <Selector onFocus={onFocus} />
          </div>
        </article>
      </div>

      {/* HUD: contador de capítulo + riel de progreso */}
      <div aria-hidden className={cn('film-hud', hudOn && 'is-on')}>
        <p className="hud-chip">
          <span className="hud-n">
            <span className="hud-col" style={{ '--i': Math.max(0, chapter - 1) } as CSSProperties}>
              <i>1</i>
              <i>2</i>
              <i>3</i>
              <i>4</i>
            </span>
          </span>
          <span className="hud-of">/ 4</span>
          <span className="hud-label">{CHAPTERS[Math.max(0, Math.min(chapter, CHAPTERS.length - 1))].label}</span>
        </p>
      </div>
      <div aria-hidden className={cn('film-rail', hudOn && 'is-on')}>
        <i />
      </div>

    </section>
  )
}
