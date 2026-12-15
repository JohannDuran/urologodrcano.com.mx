import { DoctorHero } from '@/components/DoctorHero'
import { Hub } from '@/components/Hub'
import { Insurers } from '@/components/Insurers'
import { Film } from '@/film/Film'

/** Portada: información del doctor, luego la escena 3D de bienvenida y el índice de secciones. */
export function Home() {
  return (
    <main id="contenido">
      <DoctorHero />
      <Film chapter="hero" />
      <Hub />
      <Insurers />
    </main>
  )
}
