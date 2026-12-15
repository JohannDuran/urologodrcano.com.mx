import { Gem, Microscope, ShieldCheck, Stethoscope, type LucideIcon } from 'lucide-react'
import { CONDITIONS } from '@/data/site'
import { WhatsAppButton } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Wave } from '@/components/ui/Wave'

const ICONS: Record<(typeof CONDITIONS.items)[number]['icon'], LucideIcon> = {
  gem: Gem,
  shield: ShieldCheck,
  microscope: Microscope,
  stethoscope: Stethoscope,
}

export function Conditions() {
  return (
    <section
      id="padecimientos"
      aria-labelledby="padecimientos-titulo"
      className="relative overflow-hidden bg-white py-16 pb-24 sm:py-20 sm:pb-28 lg:py-28 lg:pb-36"
    >
      <div aria-hidden className="absolute -left-40 top-10 size-96 rounded-full bg-brand-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="padecimientos-titulo"
            eyebrow="Especialidades"
            title={CONDITIONS.title}
            lead={CONDITIONS.lead}
          />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-6">
          {CONDITIONS.items.map((item, i) => {
            const Icon = ICONS[item.icon]
            return (
              <Reveal as="li" key={item.title} delay={(i % 2) * 0.1}>
                <article data-spot className="spot group relative flex h-full gap-5 overflow-hidden rounded-3xl bg-surface p-6 ring-1 ring-brand-100 transition duration-300 hover:bg-white hover:shadow-soft hover:ring-brand-300 sm:p-8">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-500 text-white shadow-glow transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="size-7" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                      <RichText text={item.text} />
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ul>

        <Reveal className="mt-10" delay={0.1}>
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-3xl bg-brand-950 px-6 py-8 text-center sm:px-10">
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{CONDITIONS.otherTitle}</h3>
            <WhatsAppButton
              variant="light"
              size="lg"
              message="Hola Dr. Cano, tengo un padecimiento urológico y me gustaría recibir más información."
            >
              {CONDITIONS.otherCta}
            </WhatsAppButton>
          </div>
        </Reveal>
      </div>
      <Wave className="text-brand-950" />
    </section>
  )
}
