import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { POSTS } from '@/data/blog'
import { BlogCardLite } from '@/components/blog/BlogCardLite'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

/** Últimas entradas del blog en la portada. */
export function BlogPreview() {
  return (
    <section id="blog" aria-labelledby="blog-titulo" className="cv-auto bg-white py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="blog-titulo"
            eyebrow="Blog"
            title="Resuelve tus dudas antes de tu consulta"
            lead="Artículos del Dr. Cano sobre síntomas, estudios y procedimientos urológicos."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {POSTS.slice(0, 3).map((post) => (
            <BlogCardLite key={post.slug} post={post} />
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <Link
            to="/blog"
            className="group inline-flex items-center gap-2 rounded-2xl bg-brand-950 px-6 py-3.5 font-display font-medium text-white transition hover:bg-brand-800"
          >
            Ver todos los artículos
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
