import { Link } from 'react-router'

export function NotFound() {
  return (
    <main id="contenido" className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 text-center">
      {/* El servidor responde 200 en cualquier ruta: esto evita que se indexen las que no existen */}
      <meta name="robots" content="noindex" />
      <p className="font-display text-7xl font-semibold text-brand-500">404</p>
      <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">Esta página no existe</h1>
      <p className="mt-2 max-w-md text-ink-soft">Puede que el enlace haya cambiado. Vuelve al inicio o revisa el blog.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="rounded-2xl bg-brand-500 px-6 py-3 font-display font-medium text-white shadow-glow hover:bg-brand-600">
          Ir al inicio
        </Link>
        <Link to="/blog" className="rounded-2xl px-6 py-3 font-display font-medium text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50">
          Ver el blog
        </Link>
      </div>
    </main>
  )
}
