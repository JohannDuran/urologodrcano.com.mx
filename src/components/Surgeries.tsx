import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { SURGERIES } from '@/data/site'
import { procedurePath } from '@/data/procedures-meta'
import { Img } from '@/components/ui/Img'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Wave } from '@/components/ui/Wave'

export function Surgeries() {
  return (
    <section id="cirugias" aria-labelledby="cirugias-titulo" className="relative py-16 pb-24 sm:py-20 sm:pb-28 lg:py-28 lg:pb-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="cirugias-titulo"
            eyebrow="Mínima invasión"
            title={SURGERIES.title}
          />
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-base leading-relaxed text-ink-soft sm:text-lg">
          {SURGERIES.lead.map((p) => (
            <p key={p}>
              <RichText text={p} />
            </p>
          ))}
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {SURGERIES.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.1}>
              <article data-spot className="spot group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1.5 hover:ring-brand-300">
                <div className="relative aspect-[3/2] overflow-hidden bg-brand-100">
                  <Img
                    src={item.image.src}
                    fallback={item.image.fallback}
                    alt={item.alt}
                    width={960}
                    height={640}
                    className="size-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-950/40 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/90 font-display text-sm font-semibold text-brand-700 backdrop-blur">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">
                    <RichText text={item.text} />
                  </p>
                  <Link
                    to={procedurePath(item.slug)}
                    className="mt-6 inline-flex items-center gap-1.5 font-display text-[15px] font-medium text-brand-600 transition group-hover:text-brand-700"
                  >
                    Más información
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
      <Wave className="text-white" />
    </section>
  )
}
