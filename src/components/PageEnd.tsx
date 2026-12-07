import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { nextSection } from '@/film/data'

/** Cierre de cada página: volver al inicio o pasar a la siguiente sección. */
export function PageEnd() {
  const { pathname } = useLocation()
  const next = nextSection(pathname)
  return (
    <nav id="fin-pagina" aria-label="Seguir navegando" className="pageend">
      <Link to="/" className="pageend-back group">
        <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1" aria-hidden />
        Volver al inicio
      </Link>
      {next && (
        <Link to={next.path} className="pageend-next group">
          <span className="pageend-kicker">Siguiente</span>
          <span className="pageend-name">
            {next.title}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
        </Link>
      )}
    </nav>
  )
}
