import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { GROUPS, PROCEDURE_META, procedurePath } from '@/data/procedures-meta'
import { cn } from '@/lib/cn'
import { PROCEDURE_PARTS, type PartId } from './data'

type Props = {
  /** Avisa a la escena 3D qué piezas debe iluminar. */
  onFocus: (parts: PartId[]) => void
}

/** Selector con hover: al pasar el mouse (o tocar) se ilumina la pieza del modelo 3D. */
export function Selector({ onFocus }: Props) {
  const [hover, setHover] = useState<string | null>(null)
  const [picked, setPicked] = useState<string | null>(null)

  const active = hover ?? picked

  useEffect(() => {
    onFocus(active ? (PROCEDURE_PARTS[active] ?? []) : [])
  }, [active, onFocus])

  return (
    <div className="sel">
      {/* La vista previa se quita al salir del panel, no de cada botón: así no parpadea
          al cruzar los huecos y se puede llegar al enlace de la explicación. */}
      <div
        className="sel-panel"
        data-lenis-prevent
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setHover(null)
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setHover(null)
        }}
      >
        <h1 className="sel-title">Elige tu procedimiento</h1>
        <p className="sel-hint">Pasa el cursor o toca uno y mira qué parte del cuerpo interviene.</p>

        <div className="sel-groups" role="group" aria-label="Procedimientos">
          {GROUPS.map((g) => {
            const items = PROCEDURE_META.filter((p) => p.groupId === g.id)
            if (!items.length) return null
            return (
              <div key={g.id} className="sel-group">
                <p className="sel-group-title">{g.title}</p>
                <div className="sel-chips">
                  {items.map((p) => (
                    <button
                      key={p.slug}
                      type="button"
                      aria-pressed={picked === p.slug}
                      data-on={active === p.slug ? '' : undefined}
                      className="sel-chip"
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse') setHover(p.slug)
                      }}
                      onFocus={() => setHover(p.slug)}
                      onClick={() => {
                        setPicked(p.slug)
                        setHover(null)
                      }}
                    >
                      {p.menuLabel}
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Todas las explicaciones ocupan la misma celda: el cuadro mide siempre lo que la más
            larga y la lista no se mueve bajo el cursor. */}
        <div className="sel-info" aria-live="polite">
          <p className={cn('sel-info-item', 'sel-info-text', 'sel-info-empty')} data-on={active ? undefined : ''}>
            Aquí verás la explicación de cada procedimiento.
          </p>
          {PROCEDURE_META.map((p) => (
            <div key={p.slug} className="sel-info-item" data-on={active === p.slug ? '' : undefined}>
              <p className="sel-info-name">{p.name}</p>
              <p className="sel-info-text">{p.tagline}</p>
              <Link to={procedurePath(p.slug)} className="sel-link group">
                Ver información completa
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <span className="sr-only">{GROUPS.find((g) => g.id === p.groupId)?.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
