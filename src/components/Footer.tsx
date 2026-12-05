import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { CONTACT, FOOTER, IMAGES } from '@/data/site'
import { Img } from '@/components/ui/Img'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100">
      <div aria-hidden className="absolute -top-32 left-1/2 size-96 -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3">
            <Img
              src={IMAGES.logo.src}
              fallback={IMAGES.logo.fallback}
              alt="Dr. Vicente E. Cano Pérez"
              className="h-10 w-auto"
            />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-200">
            Urología avanzada y cirugía de mínima invasión en Mérida, Yucatán. Atención humana, honesta y empática.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              to="/procedimientos"
              className="group inline-flex items-center gap-2 font-display text-sm font-medium text-white hover:text-brand-200"
            >
              Ver procedimientos
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 font-display text-sm font-medium text-white hover:text-brand-200"
            >
              Leer el blog
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-white">
            <a href={CONTACT.officesMap} target="_blank" rel="noopener noreferrer" className="hover:text-brand-200">
              Dirección
            </a>
          </h4>
          <ol className="mt-4 space-y-3 text-sm">
            {CONTACT.offices.map((o, i) => (
              <li key={o.name} className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden />
                <span>
                  <span className="mr-1 text-brand-300">{i + 1}.</span>
                  <span className="font-medium text-white">{o.name}</span> — {o.detail}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-white">Llámanos</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={CONTACT.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Phone className="size-4 text-brand-300" aria-hidden />
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white"
              >
                <MessageCircle className="size-4 text-brand-300" aria-hidden />
                Escríbenos por WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-brand-300 sm:px-6 lg:px-8">
          {FOOTER.copyright}
        </p>
      </div>
    </footer>
  )
}
