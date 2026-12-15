import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { GROUPS, PROCEDURE_META, procedurePath } from '@/data/procedures-meta'
import { Plate } from '@/components/procedures/Plate'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Wave } from '@/components/ui/Wave'
import { cn } from '@/lib/cn'

/**
 * Explorador interactivo: eliges un procedimiento y ves su ilustración con los
 * puntos numerados. Cada cambio vuelve a lanzar la animación de los marcadores.
 */
export function ProcedureExplorer() {
  const [slug, setSlug] = useState(PROCEDURE_META[0].slug)
  const current = PROCEDURE_META.find((p) => p.slug === slug) ?? PROCEDURE_META[0]

  const pick = (s: string) => () => setSlug(s)
  const itemClass = (s: string) =>
    cn(
      'whitespace-nowrap rounded-xl px-4 py-2.5 text-left font-display text-[15px] font-medium transition lg:w-full lg:whitespace-normal',
      s === slug
        ? 'bg-white text-brand-900 shadow-glow'
        : 'text-brand-100 ring-1 ring-white/15 hover:bg-white/10 hover:text-white lg:ring-0',
    )

  return (
    <section
      id="explorar"
      aria-labelledby="explorar-titulo"
      className="relative overflow-hidden bg-brand-950 pb-28 pt-20 text-white sm:pb-32 lg:pb-40 lg:pt-28"
    >
      <div aria-hidden className="absolute -left-40 top-0 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(152_34_230/0.35),transparent)]" />
      <div aria-hidden className="absolute -right-40 bottom-0 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.25),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="explorar-titulo"
            invert
            title="Mira cómo funciona cada procedimiento"
            lead="Elige uno y revisa su ilustración paso a paso. Después puedes abrir la información completa."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,19rem)_1fr] lg:gap-12">
          {/* Móvil y tableta: tiras que se desplazan · Escritorio: lista agrupada */}
          <div className="hide-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:hidden">
            {PROCEDURE_META.map((p) => (
              <button
                key={p.slug}
                type="button"
                aria-pressed={p.slug === slug}
                onClick={pick(p.slug)}
                className={cn(itemClass(p.slug), 'snap-start')}
              >
                {p.menuLabel}
              </button>
            ))}
          </div>

          <div className="hidden space-y-6 lg:block">
            {GROUPS.map((g) => {
              const items = PROCEDURE_META.filter((p) => p.groupId === g.id)
              if (!items.length) return null
              return (
                <div key={g.id}>
                  <p className="mb-2 px-4 font-display text-sm font-semibold text-brand-300">{g.title}</p>
                  <ul className="space-y-1">
                    {items.map((p) => (
                      <li key={p.slug}>
                        <button
                          type="button"
                          aria-pressed={p.slug === slug}
                          onClick={pick(p.slug)}
                          onPointerEnter={pick(p.slug)}
                          onFocus={pick(p.slug)}
                          className={itemClass(p.slug)}
                        >
                          {p.menuLabel}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          <div className="lg:sticky lg:top-32 lg:self-start">
            <div key={current.slug} className="swap-in overflow-hidden rounded-[2rem] bg-white p-4 text-ink shadow-soft sm:p-6">
              <Plate
                id={current.plate}
                label={`Ilustración esquemática: ${current.name}`}
                className="mx-auto max-w-[30rem]"
              />
              <div className="mt-5 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">{current.name}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{current.tagline}</p>
                  <ol className="mt-4 space-y-2">
                    {current.key.map((k, i) => (
                      <li key={k} className="flex items-center gap-3 text-sm text-ink">
                        <span
                          aria-hidden
                          className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink font-display text-xs font-semibold text-white"
                        >
                          {i + 1}
                        </span>
                        {k}
                      </li>
                    ))}
                  </ol>
                </div>
                <Link
                  to={procedurePath(current.slug)}
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-500 px-5 py-3 font-display text-[15px] font-medium text-white shadow-glow transition hover:bg-brand-600"
                >
                  Ver información completa
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
              <p className="mt-4 text-xs text-ink-soft">Ilustración esquemática, no es una imagen clínica.</p>
            </div>
          </div>
        </div>
      </div>

      <Wave className="text-surface" />
    </section>
  )
}
