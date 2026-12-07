import { Hub } from '@/components/Hub'
import { Film } from '@/film/Film'

/** Portada corta: escena 3D de bienvenida y el índice de secciones. */
export function Home() {
  return (
    <main id="contenido">
      <Film chapter="hero" />
      <Hub />
    </main>
  )
}
