import { Clock, HeartPulse, Star } from 'lucide-react'
import { URGENT } from '@/data/site'
import { BorderBeam } from '@/components/ui/BorderBeam'
import { WhatsAppButton } from '@/components/ui/Button'
import { CountUp } from '@/components/ui/CountUp'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { useLive } from '@/lib/live'

const STATS = [
  { icon: HeartPulse, node: <CountUp to={10} prefix="+" />, label: 'años de experiencia' },
  { icon: Clock, node: <span>24/7</span>, label: 'atención de urgencias' },
  { icon: Star, node: <CountUp to={5} decimals={1} />, label: 'calificación en Google' },
]

export function Urgent() {
  const live = useLive<HTMLElement>()
  return (
    <section ref={live} data-live aria-labelledby="urgencias-titulo" className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-6 py-12 text-white shadow-soft sm:px-12 sm:py-16">
          <div aria-hidden className="absolute -right-20 -top-24 size-80 rounded-full bg-brand-400/30 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 -left-16 size-72 rounded-full bg-indigo-400/20 blur-3xl" />
          <svg aria-hidden viewBox="0 0 2880 112" preserveAspectRatio="none" className="flow-wave fill-white/[0.06]">
            <path d="M0 56c120-40 240-40 360 0s240 40 360 0 240-40 360 0 240 40 360 0 240-40 360 0 240 40 360 0 240-40 360 0 240 40 360 0V112H0Z" />
          </svg>

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <h2 id="urgencias-titulo" className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                {URGENT.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-100 sm:text-lg">
                <RichText text={URGENT.text} strongClassName="text-white" />
              </p>
              <WhatsAppButton
                variant="light"
                size="lg"
                className="mt-8 w-full sm:w-auto"
                message="Hola Dr. Cano, necesito agendar una cita."
              >
                {URGENT.cta}
              </WhatsAppButton>
            </div>

            <ul className="grid grid-cols-3 gap-3 sm:gap-4">
              {STATS.map(({ icon: Icon, node, label }) => (
                <li
                  key={label}
                  data-spot
                  className="spot flex flex-col items-center rounded-2xl bg-white/10 px-2 py-5 text-center ring-1 ring-white/15 backdrop-blur sm:px-4 sm:py-6"
                >
                  <Icon className="mb-2 size-5 text-brand-200" aria-hidden />
                  <span className="font-display text-2xl font-semibold tabular-nums sm:text-3xl">{node}</span>
                  <span className="mt-1 text-[11px] leading-tight text-brand-100 sm:text-xs">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <BorderBeam size={300} duration={12} colorTo="#e2b9f9" />
        </div>
      </Reveal>
    </section>
  )
}
