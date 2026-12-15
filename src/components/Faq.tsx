import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { cn } from '@/lib/cn'
import { FAQ, type FaqBlock } from '@/data/site'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { SectionHeading } from '@/components/ui/SectionHeading'

function Answer({ blocks }: { blocks: FaqBlock[] }) {
  return (
    <div className="space-y-3 text-[15px] leading-relaxed text-ink-soft sm:text-base">
      {blocks.map((b, i) =>
        b.type === 'p' ? (
          <p key={i}>
            <RichText text={b.text} />
          </p>
        ) : (
          <ul key={i} className="space-y-2">
            {b.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-400" />
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        ),
      )}
    </div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section
      id="faq"
      aria-labelledby="faq-titulo"
      className="cv-auto relative bg-white py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading id="faq-titulo" eyebrow="Resolvemos tus dudas" title={FAQ.title} lead={FAQ.lead} />
        </Reveal>

        <ul className="mt-10 space-y-3">
          {FAQ.items.map((item, i) => {
            const open = openIndex === i
            const panelId = `${baseId}-panel-${i}`
            const buttonId = `${baseId}-button-${i}`
            return (
              <Reveal as="li" key={item.q} delay={Math.min(i, 4) * 0.05} y={14}>
                <div
                  className={cn(
                    'overflow-hidden rounded-2xl ring-1 transition-colors duration-300',
                    open ? 'bg-brand-50/70 ring-brand-300' : 'bg-surface ring-brand-100 hover:ring-brand-200',
                  )}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-medium sm:px-6 sm:py-5 sm:text-lg"
                    >
                      <span>{item.q}</span>
                      <span
                        className={cn(
                          'flex size-8 shrink-0 items-center justify-center rounded-full transition duration-300',
                          open ? 'rotate-45 bg-brand-500 text-white' : 'bg-white text-brand-600 ring-1 ring-brand-200',
                        )}
                      >
                        <Plus className="size-4" aria-hidden />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      'grid transition-[grid-template-rows] duration-300 ease-out',
                      open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden" inert={!open}>
                      <div className="px-5 pb-6 sm:px-6">
                        <Answer blocks={item.a} />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
