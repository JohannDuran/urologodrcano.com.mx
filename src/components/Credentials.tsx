import { HERO, IMAGES } from '@/data/site'
import { Img } from '@/components/ui/Img'
import { Reveal } from '@/components/ui/Reveal'

export function Credentials() {
  return (
    <section id="certificaciones" aria-label="Certificaciones" className="relative scroll-mt-24 pb-16 pt-14 sm:pt-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-display text-lg font-semibold text-brand-700">
            {HERO.recognizedBy}
          </p>
        </Reveal>

        <ul className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {IMAGES.certs.map((cert, i) => (
            <Reveal as="li" key={cert.src} delay={i * 0.08} y={16}>
              <div data-spot className="spot group flex aspect-square items-center justify-center rounded-3xl bg-white p-5 shadow-soft ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1 hover:ring-brand-300 sm:p-6">
                <Img
                  src={cert.src}
                  fallback={cert.fallback}
                  alt={cert.alt}
                  width={150}
                  height={150}
                  className="max-h-full w-auto object-contain opacity-90 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
