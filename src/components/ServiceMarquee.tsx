import { Link } from 'react-router'
import { Droplet } from 'lucide-react'
import { PROCEDURE_META, procedurePath } from '@/data/procedures-meta'
import { useLive } from '@/lib/live'

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {PROCEDURE_META.map((p) => (
        <li key={p.slug}>
          <Link
            to={procedurePath(p.slug)}
            tabIndex={hidden ? -1 : undefined}
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 font-display text-sm font-medium text-brand-800 shadow-soft ring-1 ring-brand-100 transition hover:-translate-y-0.5 hover:bg-brand-500 hover:text-white hover:ring-brand-500 sm:text-[15px]"
          >
            <Droplet className="size-3.5 fill-brand-300 text-brand-400 transition group-hover:fill-white group-hover:text-white" aria-hidden />
            {p.menuLabel}
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Cinta infinita con los procedimientos: lleva a cada página y se detiene al pasar el cursor. */
export function ServiceMarquee() {
  const live = useLive<HTMLElement>()
  return (
    <section ref={live} data-live aria-label="Procedimientos que realizamos" className="relative -mt-2 pb-12 pt-2 sm:pb-14">
      <div className="marquee">
        <div className="marquee-track">
          <Group />
          <Group hidden />
        </div>
      </div>
    </section>
  )
}
