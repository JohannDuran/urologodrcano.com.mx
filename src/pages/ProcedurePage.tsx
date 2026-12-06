import { ArrowRight, ChevronRight, MapPin, Phone, Plus, ShieldAlert } from 'lucide-react'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { ProcedureRow } from '@/components/procedures/ProcedureRow'
import { Plate } from '@/components/procedures/Plate'
import { BorderBeam } from '@/components/ui/BorderBeam'
import { WhatsAppButton } from '@/components/ui/Button'
import { Img } from '@/components/ui/Img'
import { CONTACT, DOCTOR } from '@/data/site'
import {
  GROUPS,
  PROCEDURES,
  PROCEDURES_DISCLAIMER,
  getProcedure,
  type Procedure,
} from '@/data/procedures'
import { NotFound } from '@/pages/NotFound'
import { cn } from '@/lib/cn'

const askMessage = (name: string) => `Hola Dr. Cano, me gustaría recibir información sobre: ${name}.`

/** Cambia título y descripción de la pestaña mientras se ve la página. */
function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const prevTitle = document.title
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const prevDesc = meta?.content
    document.title = title
    if (meta) meta.content = description
    return () => {
      document.title = prevTitle
      if (meta && prevDesc !== undefined) meta.content = prevDesc
    }
  }, [title, description])
}

type Section = { id: string; label: string }

/** Resalta en el índice la sección que se está leyendo. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  const key = ids.join('|')

  useEffect(() => {
    const els = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    if (!els.length) return
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-25% 0px -65% 0px' },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [key])

  return active
}

function SectionNav({ sections, active }: { sections: Section[]; active: string }) {
  return (
    <>
      {/* Escritorio: índice lateral fijo */}
      <nav aria-label="En esta página" className="sticky top-32 hidden self-start lg:block">
        <p className="font-display text-sm font-semibold text-ink">En esta página</p>
        <ul className="mt-3 space-y-0.5 border-l border-brand-100">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? 'true' : undefined}
                className={cn(
                  '-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors',
                  active === s.id
                    ? 'border-brand-500 font-medium text-brand-700'
                    : 'border-transparent text-ink-soft hover:border-brand-300 hover:text-brand-700',
                )}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Móvil: tira horizontal pegada bajo el encabezado */}
      <nav
        aria-label="En esta página"
        className="sticky top-[4.5rem] z-30 sm:top-20 -mx-4 border-b border-brand-100 bg-white/90 backdrop-blur-xl sm:-mx-6 lg:hidden"
      >
        <ul className="hide-scrollbar flex gap-2 overflow-x-auto px-4 py-2.5 sm:px-6">
          {sections.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? 'true' : undefined}
                className={cn(
                  'block rounded-full px-3.5 py-1.5 font-display text-sm transition-colors',
                  active === s.id ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-800 hover:bg-brand-100',
                )}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3.5 text-[17px] leading-8 text-ink-soft">
          <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-brand-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-32 border-t border-brand-100 py-10 first:border-t-0 first:pt-2 lg:scroll-mt-32">
      <h2 id={`${id}-t`} className="font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

export function ProcedurePage() {
  const { slug } = useParams()
  const p = getProcedure(slug)

  if (!p) return <NotFound />
  return <ProcedureContent key={p.slug} p={p} />
}

function ProcedureContent({ p }: { p: Procedure }) {
  const group = GROUPS.find((g) => g.id === p.groupId)!
  const related = useMemo(
    () => p.related.map((s) => PROCEDURES.find((x) => x.slug === s)).filter((x): x is Procedure => !!x),
    [p],
  )

  usePageMeta(`${p.name} en Mérida | ${DOCTOR.name}`, p.metaDescription)

  const sections: Section[] = [
    { id: 'que-es', label: 'Qué es' },
    { id: 'cuando', label: 'Cuándo se recomienda' },
    { id: 'como-se-realiza', label: 'Cómo se realiza' },
    { id: 'despues', label: 'Después del procedimiento' },
    { id: 'riesgos', label: 'Riesgos' },
    { id: 'preguntas', label: 'Preguntas frecuentes' },
  ]
  const active = useActiveSection(sections.map((s) => s.id))
  const message = askMessage(p.name)

  return (
    <main id="contenido">
      {/* ------------------------------ Encabezado ------------------------------ */}
      <header className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-surface pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:items-center lg:gap-16 lg:px-8">
          <div>
            <nav aria-label="Ruta" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-ink-soft">
              <Link to="/" className="hover:text-brand-700">
                Inicio
              </Link>
              <ChevronRight className="size-3.5 text-brand-300" aria-hidden />
              <Link to="/procedimientos" className="hover:text-brand-700">
                Procedimientos
              </Link>
              <ChevronRight className="size-3.5 text-brand-300" aria-hidden />
              <span aria-current="page">{group.title}</span>
            </nav>

            <h1 className="text-balance font-display text-[2rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.1rem]">
              {p.name}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">{p.tagline}</p>

            <dl className="mt-8 grid max-w-xl gap-x-6 gap-y-5 sm:grid-cols-3">
              {p.facts.map((f) => (
                <div key={f.label} className="border-l-2 border-brand-300 pl-4">
                  <dt className="text-sm text-ink-soft">{f.label}</dt>
                  <dd className="mt-0.5 font-display text-[15px] font-medium leading-snug text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap gap-3">
              <WhatsAppButton size="lg" message={message} className="w-full sm:w-auto">
                Consultar por WhatsApp
              </WhatsAppButton>
              <a
                href="#como-se-realiza"
                className="inline-flex w-full items-center justify-center rounded-2xl px-6 py-4 font-display font-medium text-brand-700 ring-1 ring-brand-200 transition hover:bg-white hover:ring-brand-300 sm:w-auto"
              >
                Ver cómo se realiza
              </a>
            </div>
          </div>

          <figure>
            <div className="relative overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-brand-100">
              <Plate id={p.plate} label={`Ilustración esquemática: ${p.name}`} />
            </div>
            <figcaption className="mt-5">
              <ol className="space-y-2.5">
                {p.key.map((k, i) => (
                  <li key={k} className="flex items-center gap-3 text-[15px] text-ink">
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
              <p className="mt-3 text-sm text-ink-soft">Ilustración esquemática, no es una imagen clínica.</p>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* -------------------------------- Contenido ------------------------------- */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16 lg:px-8 xl:grid-cols-[13rem_minmax(0,42rem)_17rem] xl:gap-14">
        <SectionNav sections={sections} active={active} />

        <div className="max-w-2xl pb-14 pt-8 lg:pt-4">
          <Block id="que-es" title="¿Qué es y para qué sirve?">
            <div className="space-y-5 text-[17px] leading-8 text-ink-soft">
              {p.what.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            {p.photo && (
              <figure className="mt-8 overflow-hidden rounded-3xl bg-white ring-1 ring-brand-100">
                <Img
                  src={p.photo.image.src}
                  fallback={p.photo.image.fallback}
                  alt={p.photo.alt}
                  width={960}
                  height={640}
                  className="aspect-[3/2] w-full object-cover"
                />
                <figcaption className="px-5 py-3 text-sm text-ink-soft">{p.photo.caption}</figcaption>
              </figure>
            )}
          </Block>

          <Block id="cuando" title="¿Cuándo se recomienda?">
            <Bullets items={p.when} />
          </Block>

          <Block id="como-se-realiza" title="¿Cómo se realiza?">
            <ol className="relative">
              {p.steps.map((s, i) => (
                <li key={s.title} className="relative pb-8 pl-14 last:pb-0">
                  {i < p.steps.length - 1 && (
                    <span aria-hidden className="absolute left-[1.0625rem] top-9 h-[calc(100%-2.25rem)] w-px bg-brand-200" />
                  )}
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 flex size-9 items-center justify-center rounded-full bg-brand-500 font-display text-[15px] font-semibold text-white shadow-glow"
                  >
                    {i + 1}
                  </span>
                  <h3 className="pt-1 font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-[17px] leading-8 text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="despues" title="Después del procedimiento">
            <Bullets items={p.recovery} />

            <aside className="mt-9 rounded-2xl border-l-4 border-brand-500 bg-white p-5 shadow-soft sm:p-6">
              <p className="flex items-center gap-2.5 font-display text-lg font-semibold">
                <ShieldAlert className="size-5 text-brand-600" aria-hidden />
                Contáctanos de inmediato si notas
              </p>
              <ul className="mt-3 space-y-1.5 text-[16px] leading-7 text-ink-soft">
                {p.alert.map((a) => (
                  <li key={a} className="flex gap-3">
                    <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-ink" />
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-ink-soft">Atendemos urgencias 24/7.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <WhatsAppButton message={`Hola Dr. Cano, tuve un procedimiento (${p.name}) y necesito ayuda.`}>
                  Escribir por WhatsApp
                </WhatsAppButton>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-display text-[15px] font-medium text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-50"
                >
                  <Phone className="size-4" aria-hidden />
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </aside>
          </Block>

          <Block id="riesgos" title="Riesgos y qué esperar">
            <p className="mb-5 text-[17px] leading-8 text-ink-soft">
              Toda cirugía tiene riesgos. Estos son los más relevantes en este procedimiento, y los revisamos contigo
              antes de que decidas.
            </p>
            <Bullets items={p.risks} />
          </Block>

          <Block id="preguntas" title="Preguntas frecuentes">
            <div className="divide-y divide-brand-100 border-y border-brand-100">
              {p.faq.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-[17px] font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus
                      aria-hidden
                      className="size-5 shrink-0 text-brand-500 transition-transform duration-200 group-open:rotate-45"
                    />
                  </summary>
                  <p className="pb-5 pr-8 text-[17px] leading-8 text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-brand-50 p-5 text-[15px] leading-relaxed text-ink-soft ring-1 ring-brand-100">
              <p>{PROCEDURES_DISCLAIMER}</p>
              <p className="mt-3">
                Fuentes:{' '}
                {p.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && ' · '}
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand-700 underline decoration-brand-300 underline-offset-2 hover:decoration-brand-600"
                    >
                      {s.label}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </Block>
        </div>

        {/* Atajo de contacto, solo en pantallas anchas */}
        <aside aria-label="Contacto" className="sticky top-32 mt-4 hidden self-start xl:block">
          <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-soft">
            <p className="font-display text-lg font-semibold leading-snug">¿Dudas sobre este procedimiento?</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              Escríbele al Dr. Cano. Te respondemos por WhatsApp.
            </p>
            <WhatsAppButton className="mt-4 w-full" message={message}>
              Consultar ahora
            </WhatsAppButton>
            <a
              href={CONTACT.phoneHref}
              className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-800"
            >
              <Phone className="size-4" aria-hidden />
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </aside>
      </div>

      {/* ------------------------------- Invitación ------------------------------- */}
      <section aria-labelledby="cta-proc" className="px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 p-8 text-white shadow-soft sm:p-12">
          <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-brand-500/40 blur-3xl" />
          <div className="relative grid gap-10 md:grid-cols-[1.25fr_1fr] md:items-center">
            <div>
              <h2 id="cta-proc" className="text-balance font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Cuéntale tu caso al Dr. Cano
              </h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-brand-100">
                Cada paciente es distinto. Escríbenos tus síntomas o comparte tus estudios y te orientamos sobre qué
                tratamiento conviene en tu caso.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <WhatsAppButton size="lg" variant="light" message={message}>
                  Agendar una cita
                </WhatsAppButton>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 rounded-2xl px-6 py-4 font-display font-medium text-white ring-1 ring-white/30 transition hover:bg-white/10"
                >
                  <Phone className="size-4" aria-hidden />
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
            <ul className="space-y-4 text-[15px] text-brand-100">
              {CONTACT.offices.map((o) => (
                <li key={o.name} className="flex gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brand-200" aria-hidden />
                  <span>
                    <span className="block font-display font-medium text-white">{o.name}</span>
                    {o.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <BorderBeam size={280} duration={12} colorTo="#e2b9f9" />
        </div>
      </section>

      {/* -------------------------------- Relacionados ---------------------------- */}
      <section aria-labelledby="otros-proc" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="otros-proc" className="font-display text-2xl font-semibold sm:text-3xl">
            Otros procedimientos
          </h2>
          <Link
            to="/procedimientos"
            className="group inline-flex items-center gap-1.5 font-display text-[15px] font-medium text-brand-700 hover:text-brand-800"
          >
            Ver todos
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
        <ul className="mt-6 grid gap-2 lg:grid-cols-2">
          {related.map((r) => (
            <ProcedureRow key={r.slug} p={r} />
          ))}
        </ul>
      </section>
    </main>
  )
}
