import type { ReactNode } from 'react'
import { PageEnd } from '@/components/PageEnd'
import { Film } from '@/film/Film'
import type { ChapterId } from '@/film/data'
import { DOCTOR } from '@/data/site'
import { usePageTitle } from '@/lib/page-title'

/** Página de una sección con escena 3D: la película muestra solo su capítulo. */
export function FilmPage({ chapter, title, children }: { chapter: ChapterId; title: string; children?: ReactNode }) {
  usePageTitle(`${title} | ${DOCTOR.name}`)
  return (
    <main id="contenido" className="film-page">
      <Film chapter={chapter} />
      {children}
      <PageEnd />
    </main>
  )
}
