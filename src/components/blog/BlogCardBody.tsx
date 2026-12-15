import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { TOPICS } from '@/data/blog'
import { BlogCover } from '@/components/blog/BlogCover'
import { cn } from '@/lib/cn'
import type { BlogCardProps } from '@/components/blog/card-class'

/** Contenido de la tarjeta de artículo (compartido por la versión estática y la animada). */
export function BlogCardBody({ post, featured }: Pick<BlogCardProps, 'post' | 'featured'>) {
  return (
    <>
      <div
        className={cn(
          'relative shrink-0 overflow-hidden bg-brand-100',
          featured ? 'aspect-[16/10] lg:aspect-auto lg:w-[52%]' : 'aspect-[16/10]',
        )}
      >
        <div className="size-full transition duration-700 ease-out group-hover:scale-[1.06]">
          <BlogCover post={post} eager={featured} />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-display text-xs font-medium text-brand-700 shadow-sm backdrop-blur">
          {TOPICS[post.topic].label}
        </span>
      </div>

      <div className={cn('flex flex-1 flex-col p-6', featured ? 'sm:p-8 lg:justify-center lg:p-10' : 'sm:p-7')}>
        {featured && (
          <p className="mb-3 font-display text-xs font-medium uppercase tracking-[0.18em] text-brand-600">
            Artículo destacado
          </p>
        )}
        <h3
          className={cn(
            'font-display font-semibold leading-snug tracking-tight text-ink',
            featured ? 'text-2xl sm:text-3xl' : 'text-xl',
          )}
        >
          <Link
            to={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </h3>
        <p
          className={cn(
            'mt-3 text-[15px] leading-relaxed text-ink-soft',
            featured ? 'line-clamp-5 lg:line-clamp-6' : 'line-clamp-4',
          )}
        >
          {post.excerpt}…
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-display text-sm font-medium text-brand-600 transition group-hover:gap-2.5 group-hover:text-brand-700">
          Leer más
          <ArrowUpRight
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </span>
      </div>
    </>
  )
}
