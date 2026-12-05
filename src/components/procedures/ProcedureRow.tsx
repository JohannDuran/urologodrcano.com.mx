import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Plate } from '@/components/procedures/Plate'
import { procedurePath, type Procedure } from '@/data/procedures'

/** Fila de lista: miniatura de la lámina, nombre, resumen y flecha. */
export function ProcedureRow({ p }: { p: Procedure }) {
  return (
    <li>
      <Link
        to={procedurePath(p.slug)}
        className="group grid grid-cols-[5.5rem_1fr_auto] items-center gap-4 rounded-2xl p-3 transition hover:bg-white hover:shadow-soft sm:grid-cols-[7rem_1fr_auto] sm:gap-6"
      >
        <span className="block overflow-hidden rounded-xl bg-brand-50 ring-1 ring-brand-100">
          <Plate id={p.plate} label="" compact className="scale-125" />
        </span>
        <span>
          <span className="block font-display text-lg font-semibold">{p.name}</span>
          <span className="mt-0.5 block text-[15px] leading-snug text-ink-soft">{p.tagline}</span>
        </span>
        <ArrowRight aria-hidden className="size-5 text-brand-500 transition-transform group-hover:translate-x-1" />
      </Link>
    </li>
  )
}
