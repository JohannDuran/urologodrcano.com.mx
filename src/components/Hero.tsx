import { motion, useReducedMotion } from 'motion/react'
import { BadgeCheck, Star } from 'lucide-react'
import { DOCTOR, HERO, IMAGES, LOCATION } from '@/data/site'
import { Img } from '@/components/ui/Img'
import { BorderBeam } from '@/components/ui/BorderBeam'
import { WhatsAppButton } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section id="inicio" className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      {/* Fondo: gradiente + orbes difusos */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-brand-50/60 to-surface" />
      <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-[28rem] rounded-full bg-brand-300/40 blur-3xl" />
      <div aria-hidden className="absolute -left-32 top-1/2 -z-10 size-[26rem] rounded-full bg-indigo-300/30 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:pb-24">
        <div>
          <motion.p
            {...fade(0)}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 font-display text-[11px] font-medium uppercase tracking-[0.14em] text-brand-700 ring-1 ring-brand-200 backdrop-blur sm:text-xs"
          >
            <BadgeCheck className="size-4 text-brand-500" aria-hidden />
            {DOCTOR.eyebrow}
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="font-display text-[2.35rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]"
          >
            Clínica de{' '}
            <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-500 bg-clip-text text-transparent">
              Urología Avanzada
            </span>{' '}
            en Mérida
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {HERO.intro}
          </motion.p>

          <motion.ol {...fade(0.24)} className="mt-6 space-y-3">
            {HERO.pillars.map((item, i) => (
              <li key={item} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-500 font-display text-sm font-semibold text-white shadow-glow">
                  {i + 1}
                </span>
                <span className="text-[15px] leading-relaxed text-ink sm:text-base">{item}</span>
              </li>
            ))}
          </motion.ol>

          <motion.div {...fade(0.32)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton size="lg" className="w-full sm:w-auto">
              {HERO.cta}
            </WhatsAppButton>
            <div className="flex items-center gap-2.5 px-1 text-sm text-ink-soft">
              <span className="flex" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </span>
              <span>
                <strong className="font-semibold text-ink">{LOCATION.rating}</strong> en Google · {LOCATION.reviews} reseñas
              </span>
            </div>
          </motion.div>
        </div>

        {/* Imagen principal */}
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, scale: 0.94 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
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
            <BorderBeam />
          </div>

          <div className="absolute -bottom-5 left-4 right-4 flex flex-col gap-2 sm:left-auto sm:right-6 sm:w-72">
            <Reveal delay={0.5} y={12}>
              <div className="animate-float rounded-2xl bg-white p-4 shadow-soft ring-1 ring-brand-100">
                <p className="font-display text-xs font-medium uppercase tracking-wider text-brand-600">Certificación</p>
                <p className="mt-1 text-sm leading-snug text-ink">
                  Consejo Nacional de Urología A.C. <span className="font-semibold">No. 1324</span>
                </p>
              </div>
            </Reveal>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
