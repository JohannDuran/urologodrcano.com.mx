import { ArrowUpRight, BadgeCheck, ClipboardCheck, Clock, ShieldCheck, Stethoscope } from 'lucide-react'
import type { CSSProperties } from 'react'
import { useConsulta } from '@/components/ConsultaProvider'
import { INSURERS, whatsappLink } from '@/data/site'

const PERK_ICONS = [Stethoscope, ClipboardCheck, Clock]

/**
 * Aseguradoras con las que trabaja el doctor: encabezado centrado, mosaico de logos
 * (cada tarjeta con los colores de su marca) que cierra con una tarjeta de contacto,
 * y una fila de beneficios.
 */
export function Insurers() {
  const consulta = useConsulta()
  return (
    <section id="aseguradoras" aria-labelledby="aseguradoras-titulo" className="ins">
      <div aria-hidden className="ins-bg" />
      <div className="ins-inner">
        <header className="ins-head">
          <p className="ins-eyebrow">
            <ShieldCheck className="size-4" aria-hidden />
            {INSURERS.eyebrow}
          </p>
          <h2 id="aseguradoras-titulo" className="ins-title">
            {INSURERS.title} <span className="ins-accent">{INSURERS.titleAccent}</span>
          </h2>
          <p className="ins-lead">{INSURERS.lead}</p>
        </header>

        <ul className="ins-grid" aria-label="Aseguradoras con convenio">
          {INSURERS.items.map((it, i) => (
            <li
              key={it.name}
              data-spot
              className="ins-tile"
              style={{ '--i': i, '--c1': it.colors[0], '--c2': it.colors[1] } as CSSProperties}
            >
              <span className="ins-check" aria-hidden>
                <BadgeCheck className="size-3.5" />
              </span>
              <img src={it.logo} alt={it.name} loading="lazy" decoding="async" className="ins-logo" />
              <span className="ins-name">{'short' in it ? it.short : it.name}</span>
            </li>
          ))}
          <li className="ins-tile ins-tile-cta" style={{ '--i': INSURERS.items.length } as CSSProperties}>
            {consulta ? (
              <button type="button" className="ins-cta" aria-haspopup="dialog" onClick={() => consulta.open()}>
                <CtaContent />
              </button>
            ) : (
              // Fuera del proveedor del formulario: abre WhatsApp directo
              <a
                className="ins-cta"
                href={whatsappLink('Hola Dr. Cano, quiero saber si trabajan con mi aseguradora.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CtaContent />
              </a>
            )}
          </li>
        </ul>

        <ul className="ins-perks">
          {INSURERS.perks.map((p, i) => {
            const Icon = PERK_ICONS[i]
            return (
              <li key={p.title} className="ins-perk">
                <span className="ins-perk-icon">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <strong>{p.title}</strong>
                  <span>{p.text}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function CtaContent() {
  return (
    <>
      <span className="ins-cta-kicker">¿No ves la tuya?</span>
      <span className="ins-cta-title">Pregunta por tu seguro</span>
      <span className="ins-cta-go" aria-hidden>
        <ArrowUpRight className="size-5" />
      </span>
    </>
  )
}
