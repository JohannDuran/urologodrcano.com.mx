import { BlogPreview } from '@/components/BlogPreview'
import { Conditions } from '@/components/Conditions'
import { Credentials } from '@/components/Credentials'
import { Doctor } from '@/components/Doctor'
import { Faq } from '@/components/Faq'
import { Hero } from '@/components/Hero'
import { Location } from '@/components/Location'
import { Surgeries } from '@/components/Surgeries'
import { Testimonials } from '@/components/Testimonials'
import { Urgent } from '@/components/Urgent'

export function Home() {
  return (
    <main id="contenido">
      <Hero />
      <Credentials />
      <Surgeries />
      <Conditions />
      <Doctor />
      <Testimonials />
      <BlogPreview />
      <Urgent />
      <Location />
      <Faq />
    </main>
  )
}
