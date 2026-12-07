import { ArrowLeft } from 'lucide-react'
import { Link, useLocation } from 'react-router'

/** Botón fijo para volver a la portada desde cualquier otra página (así nunca hay un scroll sin fin). */
export function BackButton() {
  const { pathname } = useLocation()
  if (pathname === '/') return null
  return (
    <Link to="/" className="back-btn group" aria-label="Volver al inicio">
      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
      Volver al inicio
    </Link>
  )
}
