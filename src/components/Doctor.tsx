import { GraduationCap, Quote, ShieldCheck } from 'lucide-react'
import { ABOUT, DOCTOR } from '@/data/site'
import { BorderBeam } from '@/components/ui/BorderBeam'
import { Reveal } from '@/components/ui/Reveal'
import { useLive } from '@/lib/live'

export function Doctor() {
  const live = useLive<HTMLElement>()
  return (
    <section id="doctor" ref={live} data-live aria-labelledby="doctor-titulo" className="relative py-16 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16 lg:px-8">
        {/* Tarjeta del doctor */}
        <Reveal>
          <div data-tilt="5" className="tilt relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 p-8 text-white shadow-soft sm:p-10">
            <div aria-hidden className="glare" />
            <div aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full bg-brand-500/40 blur-3xl" />
            <div aria-hidden className="absolute -bottom-20 -left-10 size-64 rounded-full bg-indigo-500/30 blur-3xl" />

            <div className="relative flex flex-col gap-8">
              <div className="relative flex size-20 items-center justify-center rounded-3xl bg-white/10 font-display text-3xl font-semibold ring-1 ring-white/25 backdrop-blur">
                <span aria-hidden className="ring-spin" />
                VC
              </div>
              <div>
                <p className="font-display text-2xl font-semibold sm:text-3xl">{DOCTOR.name}</p>
                <p className="mt-1 text-brand-100">{DOCTOR.title}</p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
                <ShieldCheck className="size-6 shrink-0 text-brand-200" aria-hidden />
                <p className="text-sm leading-snug text-brand-50">{ABOUT.credentials[1]}</p>
              </div>
            </div>
            <BorderBeam size={260} duration={10} colorTo="#e2b9f9" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 id="doctor-titulo" className="text-balance font-display text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
            {ABOUT.title}
          </h2>

          <div className="mt-6 flex gap-4">
            <div className="mt-1 flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
              <GraduationCap className="size-6" aria-hidden />
            </div>
            <p className="text-base leading-relaxed text-ink-soft sm:text-lg">{ABOUT.credentials[0]}</p>
          </div>

          <figure className="relative mt-8 rounded-3xl border border-brand-200 bg-white p-6 shadow-soft sm:p-8">
            <Quote aria-hidden className="absolute -top-4 left-6 size-9 rounded-full bg-brand-500 p-2 text-white" />
            <blockquote className="font-display text-lg leading-relaxed text-brand-800 sm:text-xl">
              {ABOUT.quote}
            </blockquote>
            <figcaption className="mt-5 border-t border-brand-100 pt-4">
              <span className="block font-display font-semibold">{DOCTOR.name}</span>
              <span className="text-sm text-ink-soft">{DOCTOR.title}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
