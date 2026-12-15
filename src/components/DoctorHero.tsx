import { ArrowRight, BadgeCheck, ChevronsDown, GraduationCap, MapPin, ShieldCheck, Star } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { WhatsAppButton } from '@/components/ui/Button'
import { ABOUT, CONTACT, DOCTOR, HERO, IMAGES, LOCATION } from '@/data/site'

const d = (s: number) => ({ '--d': `${s}s` }) as CSSProperties

/**
 * Portada: solo la información del doctor (sin 3D).
 * Mobile first: retrato arriba y datos abajo; en escritorio, datos a la izquierda y retrato a la derecha.
 * Usa el mismo fondo oscuro que la película 3D para que el paso a la siguiente sección sea continuo.
 */
export function DoctorHero() {
  return (
    <section id="inicio" aria-labelledby="doctor-hero-titulo" className="dh">
      <div aria-hidden className="dh-glow" />

      <div className="dh-grid">
        {/* Retrato */}
        <figure className="dh-photo dh-in" style={d(0.05)}>
          <div className="dh-frame">
            <img
              src={IMAGES.doctor.src}
              srcSet={`${IMAGES.doctor.srcSm} 520w, ${IMAGES.doctor.src} 960w, ${IMAGES.doctor.srcLg} 1400w`}
              sizes="(min-width: 64rem) 38rem, (min-width: 40rem) 30rem, 92vw"
              width={IMAGES.doctor.width}
              height={IMAGES.doctor.height}
              alt={IMAGES.doctor.alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="dh-img"
            />
          </div>

          <div className="dh-chip dh-chip-rating">
            <span className="flex" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span>
              <strong>{LOCATION.rating}</strong> · {LOCATION.reviews} reseñas en Google
            </span>
          </div>
        </figure>

        {/* Información */}
        <div className="dh-copy">
          <p className="dh-eyebrow dh-in" style={d(0.15)}>
            <BadgeCheck className="size-4 shrink-0" aria-hidden />
            {DOCTOR.title}
          </p>

          <h1 id="doctor-hero-titulo" className="dh-title dh-in" style={d(0.22)}>
            {DOCTOR.name}
          </h1>
          <p className="dh-sub dh-in" style={d(0.3)}>
            Urología · Cirugía de Mínima Invasión
          </p>

          <ul className="dh-creds">
            <li className="dh-in" style={d(0.38)}>
              <ShieldCheck className="dh-cred-icon" aria-hidden />
              <span>{ABOUT.credentials[1]}</span>
            </li>
            <li className="dh-in" style={d(0.44)}>
              <GraduationCap className="dh-cred-icon" aria-hidden />
              <span>{ABOUT.credentials[0]}</span>
            </li>
            <li className="dh-in" style={d(0.5)}>
              <MapPin className="dh-cred-icon" aria-hidden />
              <span>{CONTACT.offices.map((o) => o.name).join(' · ')}</span>
            </li>
          </ul>

          <div className="dh-cta dh-in" style={d(0.58)}>
            <WhatsAppButton size="lg" className="w-full sm:w-auto">
              {HERO.cta}
            </WhatsAppButton>
            <Link to="/doctor" className="dh-link group">
              Conocer al doctor
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      <a href="#presentacion" className="dh-cue">
        <span>Conoce la clínica</span>
        <ChevronsDown className="size-5" aria-hidden />
      </a>
    </section>
  )
}
