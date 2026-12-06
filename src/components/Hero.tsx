import { Link } from 'react-router'
import { ArrowRight, BadgeCheck, ShieldCheck, Star } from 'lucide-react'
import { DOCTOR, HERO, IMAGES, LOCATION } from '@/data/site'
import { useLive } from '@/lib/live'
import { Img } from '@/components/ui/Img'
import { BorderBeam } from '@/components/ui/BorderBeam'
import { WhatsAppButton } from '@/components/ui/Button'
import { Wave } from '@/components/ui/Wave'

/** Cada palabra sube desde una máscara; las marcadas con `flow` llevan el degradado que fluye. */
const HEADLINE = [
  { w: 'Clínica' },
  { w: 'de' },
  { w: 'Urología', flow: true },
  { w: 'Avanzada', flow: true },
  { w: 'en' },
  { w: 'Mérida' },
]

export function Hero() {
  const live = useLive<HTMLElement>()

  return (
    <section
      id="inicio"
      ref={live}
      data-live
      data-spot
      data-parallax
      className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Fondo en capas: degradado + aurora + puntos + luz del cursor */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-brand-50/70 to-surface" />
      <div aria-hidden className="aurora -z-10">
        <i className="-right-[10vw] -top-[12vh] size-[min(60rem,95vw)] bg-[radial-gradient(closest-side,rgb(206_140_244/0.55),transparent)]" />
        <i className="-left-[18vw] top-[30%] size-[min(48rem,85vw)] bg-[radial-gradient(closest-side,rgb(129_140_248/0.38),transparent)]" />
        <i className="bottom-[-18vh] left-[28%] size-[min(40rem,80vw)] bg-[radial-gradient(closest-side,rgb(181_90_238/0.3),transparent)]" />
      </div>
      <div aria-hidden className="hero-dots -z-10" />
      <div aria-hidden className="hero-light -z-10" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:pb-28">
        <div>
          <p className="reveal is-in mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 font-display text-xs font-medium text-brand-700 ring-1 ring-brand-200 backdrop-blur sm:text-sm">
            <BadgeCheck className="size-4 text-brand-500" aria-hidden />
            {DOCTOR.eyebrow}
          </p>

          <h1 className="font-display text-[2.35rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            {HEADLINE.map(({ w, flow }, i) => (
              <span key={w}>
                <span className="word" style={{ '--i': i } as React.CSSProperties}>
                  <span className={flow ? 'text-flow' : undefined}>{w}</span>
                </span>{' '}
              </span>
            ))}
          </h1>

          <p className="reveal is-in mt-6 max-w-xl text-base leading-relaxed text-ink-soft [--d:0.55s] sm:text-lg">
            {HERO.intro}
          </p>

          <ol className="mt-6 space-y-3">
            {HERO.pillars.map((item, i) => (
              <li
                key={item}
                className="reveal is-in flex items-start gap-3.5"
                style={{ '--d': `${0.7 + i * 0.12}s`, '--y': '14px' } as React.CSSProperties}
              >
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-500 font-display text-sm font-semibold text-white shadow-glow">
                  {i + 1}
                </span>
                <span className="text-[15px] leading-relaxed text-ink sm:text-base">{item}</span>
              </li>
            ))}
          </ol>

          <div
            className="reveal is-in mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ '--d': '1.1s' } as React.CSSProperties}
          >
            <WhatsAppButton size="lg" className="w-full sm:w-auto">
              {HERO.cta}
            </WhatsAppButton>
            <Link
              to="/procedimientos"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-display text-base font-medium text-brand-700 ring-1 ring-brand-200 backdrop-blur transition hover:bg-white hover:ring-brand-400"
            >
              Ver procedimientos
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>

          <div
            className="reveal is-in mt-6 flex items-center gap-2.5 px-1 text-sm text-ink-soft"
            style={{ '--d': '1.25s' } as React.CSSProperties}
          >
            <span className="flex" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span>
              <strong className="font-semibold text-ink">{LOCATION.rating}</strong> en Google · {LOCATION.reviews} reseñas
            </span>
          </div>
        </div>

        {/* Imagen principal: inclinación 3D, brillo que sigue al cursor y chips en capas */}
        <div
          className="reveal is-in relative mx-auto w-full max-w-xl pb-6 lg:max-w-none"
          style={{ '--d': '0.25s', '--y': '30px' } as React.CSSProperties}
        >
          <div className="depth" style={{ '--depth': 10 } as React.CSSProperties}>
            <div data-tilt="6" className="tilt relative">
              <div className="relative overflow-hidden rounded-[2rem] bg-brand-900 shadow-soft ring-1 ring-brand-200/60">
                <Img
                  src={IMAGES.hero.src}
                  fallback={IMAGES.hero.fallback}
                  alt="Cirugía urológica de mínima invasión en Mérida"
                  loading="eager"
                  fetchPriority="high"
                  width={1000}
                  height={668}
                  className="aspect-[4/3] w-full object-cover sm:aspect-[3/2]"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-950/50 via-transparent to-transparent" />
                <div aria-hidden className="glare" />
                <BorderBeam />
              </div>
            </div>
          </div>

          <div
            className="depth absolute -left-2 top-8 hidden sm:block lg:-left-8"
            style={{ '--depth': -26 } as React.CSSProperties}
          >
            <div className="animate-float rounded-2xl bg-white/95 px-4 py-3 shadow-soft ring-1 ring-brand-100 backdrop-blur [animation-delay:-2s]">
              <div className="flex items-center gap-2">
                <span className="flex" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </span>
                <span className="font-display text-sm font-semibold">{LOCATION.rating}</span>
              </div>
              <p className="mt-0.5 text-xs text-ink-soft">{LOCATION.reviews} reseñas en Google</p>
            </div>
          </div>

          <div
            className="depth absolute -right-1 top-4 hidden sm:block lg:-right-6"
            style={{ '--depth': 30 } as React.CSSProperties}
          >
            <div className="animate-float flex items-center gap-2.5 rounded-full bg-brand-950/90 py-2 pl-3 pr-4 text-white shadow-soft backdrop-blur [animation-delay:-4s]">
              <span className="relative flex size-2.5 items-center justify-center rounded-full bg-emerald-400 beacon" aria-hidden />
              <span className="font-display text-sm font-medium">Urgencias 24/7</span>
            </div>
          </div>

          <div
            className="depth absolute -bottom-1 left-4 right-4 sm:left-auto sm:right-6 sm:w-72"
            style={{ '--depth': 18 } as React.CSSProperties}
          >
            <div className="animate-float flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-brand-100">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand-500" aria-hidden />
              <div>
                <p className="font-display text-sm font-semibold text-brand-700">Certificación</p>
                <p className="mt-0.5 text-sm leading-snug text-ink">
                  Consejo Nacional de Urología A.C. <span className="font-semibold">No. 1324</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Wave className="text-surface" />
    </section>
  )
}
