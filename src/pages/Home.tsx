import { lazy, Suspense } from 'react'
import { BlogPreview } from '@/components/BlogPreview'
import { Conditions } from '@/components/Conditions'
import { Credentials } from '@/components/Credentials'
import { Doctor } from '@/components/Doctor'
import { Faq } from '@/components/Faq'
import { Hero } from '@/components/Hero'
import { Location } from '@/components/Location'
import { ServiceMarquee } from '@/components/ServiceMarquee'
import { Surgeries } from '@/components/Surgeries'
import { Testimonials } from '@/components/Testimonials'
import { Urgent } from '@/components/Urgent'
import { Defer } from '@/components/ui/Defer'

// Se descarga solo al acercarse a la sección
const ProcedureExplorer = lazy(() =>
  import('@/components/ProcedureExplorer').then((m) => ({ default: m.ProcedureExplorer })),
)

export function Home() {
  return (
    <main id="contenido">
      <Hero />
      <ServiceMarquee />
      <Credentials />
      <Surgeries />
      <Conditions />
      <Defer minHeight="52rem">
        <Suspense fallback={<div style={{ minHeight: '52rem' }} />}>
          <ProcedureExplorer />
        </Suspense>
      </Defer>
      <Doctor />
      <Testimonials />
      <BlogPreview />
      <Urgent />
      <Location />
      <Faq />
    </main>
  )
}
