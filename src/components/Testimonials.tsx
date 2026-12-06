import { Star } from 'lucide-react'
import { TESTIMONIALS } from '@/data/site'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

function Stars() {
  return (
    <div className="flex items-center gap-2" role="img" aria-label="Calificación: 5 de 5">
      <span className="flex" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-[18px] fill-amber-400 text-amber-400" />
        ))}
      </span>
      <span className="font-display text-sm font-medium text-ink-soft">5/5</span>
    </div>
  )
}

export function Testimonials() {
  return (
    <section
      id="testimonios"
      aria-labelledby="testimonios-titulo"
      className="cv-auto relative overflow-hidden bg-gradient-to-b from-brand-50 to-surface py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="testimonios-titulo"
            eyebrow={TESTIMONIALS.eyebrow}
            title={TESTIMONIALS.title}
            lead={TESTIMONIALS.lead}
          />
        </Reveal>

        {/* Móvil: carrusel con scroll-snap · Escritorio: cuadrícula */}
        <ul className="hide-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {TESTIMONIALS.items.map((t, i) => (
            <Reveal
              as="li"
              key={t.who}
              delay={i * 0.1}
              className="w-[85%] shrink-0 snap-center sm:w-[60%] md:w-auto"
            >
              <figure data-spot className="spot relative flex h-full flex-col rounded-3xl bg-white p-6 shadow-soft ring-1 ring-brand-100 sm:p-8">
                <span aria-hidden className="absolute right-6 top-3 font-display text-7xl leading-none text-brand-100">
                  “
                </span>
                <Stars />
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink sm:text-base">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-brand-100 pt-5">
                  <span className="flex size-10 items-center justify-center rounded-full bg-brand-100 font-display text-sm font-semibold text-brand-700">
                    P
                  </span>
                  <span className="text-sm font-medium text-ink-soft">{t.who}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
