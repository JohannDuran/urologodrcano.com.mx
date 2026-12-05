import { Activity, Droplets, Microscope, ShieldPlus, Stethoscope, type LucideIcon } from 'lucide-react'
import { postImage, type Post, type TopicId } from '@/data/blog'
import { Img } from '@/components/ui/Img'
import { cn } from '@/lib/cn'

const ICONS: Record<TopicId, LucideIcon> = {
  prostata: ShieldPlus,
  rinon: Droplets,
  procedimientos: Microscope,
  andrologia: Activity,
  consulta: Stethoscope,
}

const GRADIENTS: Record<TopicId, string> = {
  prostata: 'from-brand-700 via-brand-500 to-indigo-500',
  rinon: 'from-brand-800 via-brand-600 to-fuchsia-500',
  procedimientos: 'from-indigo-700 via-brand-600 to-brand-400',
  andrologia: 'from-brand-600 via-brand-500 to-sky-500',
  consulta: 'from-brand-900 via-brand-600 to-brand-300',
}

/**
 * Portada de un artículo: la imagen original si existe; si la entrada original
 * no tenía imagen, una portada de marca con el ícono del tema.
 */
export function BlogCover({
  post,
  className,
  eager,
}: {
  post: Post
  className?: string
  eager?: boolean
}) {
  const img = postImage(post)

  if (img) {
    return (
      <Img
        src={img.src}
        fallback={img.fallback}
        alt={img.alt}
        loading={eager ? 'eager' : 'lazy'}
        className={cn('size-full object-cover', className)}
      />
    )
  }

  const Icon = ICONS[post.topic]
  return (
    <div
      role="img"
      aria-label={post.title}
      className={cn('relative size-full overflow-hidden bg-gradient-to-br', GRADIENTS[post.topic], className)}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]"
      />
      <div aria-hidden className="absolute -right-10 -top-10 size-48 rounded-full bg-white/15 blur-2xl" />
      <Icon aria-hidden className="absolute -bottom-6 -right-4 size-40 text-white/20" strokeWidth={1.25} />
      <div className="absolute bottom-4 left-4 flex size-12 items-center justify-center rounded-2xl bg-white/20 text-white ring-1 ring-white/40 backdrop-blur">
        <Icon className="size-6" aria-hidden />
      </div>
    </div>
  )
}
