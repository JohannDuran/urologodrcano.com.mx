import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { SECTIONS } from '@/film/data'

/** Índice de la portada: cada tarjeta abre una sección en su propia página. */
export function Hub() {
  return (
    <section id="secciones" aria-labelledby="secciones-titulo" className="hub">
      <div className="hub-inner">
        <h2 id="secciones-titulo" className="hub-title">
          Elige por dónde empezar
        </h2>
        <ul className="hub-grid">
          {SECTIONS.map((s, i) => (
            <li key={s.path}>
              <Link to={s.path} className="hub-card group" style={{ '--i': i } as React.CSSProperties}>
                <span className="hub-card-title">{s.title}</span>
                <span className="hub-card-text">{s.blurb}</span>
                <ArrowUpRight className="hub-card-arrow size-5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
