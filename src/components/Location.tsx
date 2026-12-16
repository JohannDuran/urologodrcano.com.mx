import { Building2, MapPin, MessageCircle, Navigation, Phone, Star } from 'lucide-react'
import { CONTACT, LOCATION } from '@/data/site'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Location() {
  return (
    <section id="ubicacion" aria-labelledby="ubicacion-titulo" className="cv-auto relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading id="ubicacion-titulo" eyebrow="Consultorios" title={LOCATION.title} />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="flex flex-col gap-4">
            {/* Calificación de Google */}
            <div className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-brand-100">
              <p className="font-display font-semibold">{LOCATION.ratingName}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="font-display text-2xl font-semibold">{LOCATION.rating}</span>
                <span className="flex" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-5 fill-amber-400 text-amber-400" />
                  ))}
                </span>
                <a
                  href={CONTACT.mapsCid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-brand-600 underline-offset-4 hover:underline"
                >
                  ({LOCATION.reviews} reseñas)
                </a>
              </div>
              <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-ink-soft">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden />
                {LOCATION.address}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={CONTACT.mapsCid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-sm font-medium text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-50"
                >
                  Abrir en Maps
                </a>
              </div>
            </div>

            {/* Consultorios */}
            <ol className="space-y-3">
              {CONTACT.offices.map((office, i) => (
                <li
                  key={office.name}
                  className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-brand-100 sm:flex-row sm:items-center"
                >
                  <div className="flex flex-1 gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-100 font-display font-semibold text-brand-700">
                      {i + 1}
                    </span>
                    <div>
                      <p className="flex items-center gap-2 font-display font-semibold">
                        <Building2 className="size-4 text-brand-500" aria-hidden />
                        {office.name}
                      </p>
                      <p className="mt-0.5 text-sm text-ink-soft">{office.detail}</p>
                    </div>
                  </div>
                  <a
                    href={office.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Cómo llegar a ${office.name}`}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-3 font-display text-sm font-medium text-white transition hover:bg-brand-600 sm:py-2.5"
                  >
                    <Navigation className="size-4" aria-hidden />
                    Cómo llegar
                  </a>
                </li>
              ))}
            </ol>

            {/* Llámanos */}
            <div className="flex flex-col gap-3 rounded-3xl bg-brand-950 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-sm uppercase tracking-wider text-brand-200">Llámanos</p>
                <a href={CONTACT.phoneHref} className="mt-1 inline-flex items-center gap-2 font-display text-xl font-semibold">
                  <Phone className="size-5 text-brand-300" aria-hidden />
                  {CONTACT.phoneDisplay}
                </a>
              </div>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-display text-sm font-medium text-brand-700 transition hover:bg-brand-50"
              >
                <MessageCircle className="size-4" aria-hidden />
                WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full min-h-[22rem] overflow-hidden rounded-3xl bg-brand-100 shadow-soft ring-1 ring-brand-100 lg:min-h-full">
              <iframe
                title="Mapa del consultorio del Dr. Vicente E. Cano Pérez en Mérida"
                src={CONTACT.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="size-full min-h-[22rem] border-0 lg:min-h-[32rem]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
