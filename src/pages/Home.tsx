import { BlogPreview } from '@/components/BlogPreview'
import { Credentials } from '@/components/Credentials'
import { Doctor } from '@/components/Doctor'
import { Faq } from '@/components/Faq'
import { Location } from '@/components/Location'
import { Testimonials } from '@/components/Testimonials'
import { Urgent } from '@/components/Urgent'
import { Film } from '@/film/Film'

/**
 * Portada: primero la película 3D (inicio, enfoque, cirugía, padecimientos y selector)
 * y debajo las secciones informativas en claro.
 */
export function Home() {
  return (
    <main id="contenido">
      <Film />
      <Credentials />
      <Doctor />
      <Testimonials />
      <BlogPreview />
      <Urgent />
      <Location />
      <Faq />
    </main>
  )
}
