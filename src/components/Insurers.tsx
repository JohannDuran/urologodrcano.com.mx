import { BadgeCheck, ShieldCheck } from 'lucide-react'
import type { CSSProperties } from 'react'
import { WhatsAppButton } from '@/components/ui/Button'
import { INSURERS } from '@/data/site'

/** Franja de la portada con las aseguradoras con las que trabaja el doctor (logo y colores de cada una). */
export function Insurers() {
  return (
    <section id="aseguradoras" aria-labelledby="aseguradoras-titulo" className="insurers">
      <div className="insurers-inner">
        <div className="insurers-copy">
          <p className="insurers-eyebrow">
            <ShieldCheck className="size-4" aria-hidden />
            {INSURERS.eyebrow}
          </p>
          <h2 id="aseguradoras-titulo" className="insurers-title">
            {INSURERS.title}
          </h2>
          <p className="insurers-lead">{INSURERS.lead}</p>
          <ul className="insurers-perks">
            <li>
              <BadgeCheck className="size-5" aria-hidden /> Consulta y cirugía con tu póliza
            </li>
            <li>
              <BadgeCheck className="size-5" aria-hidden /> Te orientamos con los trámites
            </li>
          </ul>
        </div>

        <ul className="insurers-grid" aria-label="Aseguradoras">
          {INSURERS.items.map((it, i) => (
            <li
              key={it.name}
              className="insurers-card"
              style={{ '--i': i, '--c1': it.colors[0], '--c2': it.colors[1] } as CSSProperties}
            >
              {it.logo ? (
                <img src={it.logo} alt={it.name} loading="lazy" decoding="async" className="insurers-logo" />
              ) : (
                <span className="insurers-wordmark">{it.name}</span>
              )}
              <span className="insurers-name">{'short' in it ? it.short : it.name}</span>
            </li>
          ))}
        </ul>

        <div className="insurers-cta">
          <p>{INSURERS.note}</p>
          <WhatsAppButton variant="primary">Preguntar por mi seguro</WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
