import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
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

  const show = (slug: string | null) => onFocus(slug ? (PROCEDURE_PARTS[slug] ?? []) : [])
  const active = hover ?? picked
  const meta = PROCEDURE_META.find((p) => p.slug === active)
  const group = meta ? GROUPS.find((g) => g.id === meta.groupId) : undefined

  return (
    <div className="sel">
      <div className="sel-panel" data-lenis-prevent>
        <h2 className="sel-title">Elige tu procedimiento</h2>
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
                        if (e.pointerType !== 'mouse') return
                        setHover(p.slug)
                        show(p.slug)
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType !== 'mouse') return
                        setHover(null)
                        show(picked)
                      }}
                      onFocus={() => show(p.slug)}
                      onBlur={() => show(picked)}
                      onClick={() => {
                        setPicked(p.slug)
                        show(p.slug)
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

        <div className="sel-info" aria-live="polite">
          {meta ? (
            <>
              <p className="sel-info-name">{meta.name}</p>
              <p className="sel-info-text">{meta.tagline}</p>
              <Link to={procedurePath(meta.slug)} className="sel-link group">
                Ver información completa
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              {group && <span className="sr-only">{group.title}</span>}
            </>
          ) : (
            <p className={cn('sel-info-text', 'sel-info-empty')}>Aquí verás la explicación de cada procedimiento.</p>
          )}
        </div>
      </div>
    </div>
  )
}
