import { BlogCardBody } from '@/components/blog/BlogCardBody'
import { blogCardClass, type BlogCardProps } from '@/components/blog/card-class'

/** Versión ligera (sin librería de animación) para portada y artículos relacionados. */
export function BlogCardLite({ post, featured, className }: BlogCardProps) {
  return (
    <article
      data-spot
      className={blogCardClass({ featured, className: ['spot', className].filter(Boolean).join(' ') })}
    >
      <BlogCardBody post={post} featured={featured} />
    </article>
  )
}
