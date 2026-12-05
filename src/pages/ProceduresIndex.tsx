import { ChevronRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router'
import { ProcedureRow } from '@/components/procedures/ProcedureRow'
import { WhatsAppButton } from '@/components/ui/Button'
import { DOCTOR } from '@/data/site'
import { GROUPS, PROCEDURES, PROCEDURES_DISCLAIMER } from '@/data/procedures'

export function ProceduresIndex() {
  useEffect(() => {
    const prev = document.title
    document.title = `Procedimientos urológicos en Mérida | ${DOCTOR.name}`
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <main id="contenido">
      <header className="bg-gradient-to-b from-brand-50 via-white to-surface pb-10 pt-28 sm:pt-32 lg:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Ruta" className="mb-5 flex items-center gap-1.5 text-sm text-ink-soft">
            <Link to="/" className="hover:text-brand-700">
              Inicio
            </Link>
            <ChevronRight className="size-3.5 text-brand-300" aria-hidden />
            <span aria-current="page">Procedimientos</span>
          </nav>
          <h1 className="max-w-3xl text-balance font-display text-[2rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.1rem]">
            Procedimientos urológicos en Mérida
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            Explica con calma qué es cada cirugía, cuándo se recomienda, cómo se realiza y cómo es la recuperación.
            Elige un procedimiento para ver el detalle.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:space-y-16 lg:px-8 lg:py-16">
        {GROUPS.map((g) => {
          const items = PROCEDURES.filter((p) => p.groupId === g.id)
          return (
            <section key={g.id} aria-labelledby={`g-${g.id}`} className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2 id={`g-${g.id}`} className="font-display text-2xl font-semibold tracking-tight">
                  {g.title}
                </h2>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{g.blurb}</p>
              </div>
              <ul className="mt-4 grid gap-2 lg:mt-0">
                {items.map((p) => (
                  <ProcedureRow key={p.slug} p={p} />
                ))}
              </ul>
            </section>
          )
        })}

        <div className="flex flex-col items-start gap-5 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-brand-100 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <h2 className="font-display text-xl font-semibold">¿No encuentras tu caso?</h2>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{PROCEDURES_DISCLAIMER}</p>
          </div>
          <WhatsAppButton message="Hola Dr. Cano, me gustaría recibir información sobre un procedimiento urológico.">
            Escribirnos por WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </main>
  )
}
