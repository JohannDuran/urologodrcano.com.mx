import type { ReactNode } from 'react'
import { PageEnd } from '@/components/PageEnd'
import { DOCTOR } from '@/data/site'
import { usePageTitle } from '@/lib/page-title'

/** Página de una sección informativa: banda oscura (mismo estilo de la película) y contenido debajo. */
export function InfoPage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  usePageTitle(`${title} | ${DOCTOR.name}`)
  return (
    <main id="contenido">
      <header className="infoband">
        <div className="infoband-inner">
          <h1 className="infoband-title">{title}</h1>
          <p className="infoband-lead">{lead}</p>
        </div>
      </header>
      <div className="infosheet">{children}</div>
      <PageEnd />
    </main>
  )
}
