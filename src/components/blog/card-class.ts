import type { Post } from '@/data/blog'
import { cn } from '@/lib/cn'

export type BlogCardProps = {
  post: Post
  featured?: boolean
  className?: string
}

export function blogCardClass({ featured, className }: Pick<BlogCardProps, 'featured' | 'className'>) {
  return cn(
    'group relative flex overflow-hidden rounded-3xl bg-white ring-1 ring-brand-100 transition-shadow duration-300 hover:shadow-soft hover:ring-brand-300',
    featured ? 'flex-col lg:flex-row' : 'flex-col',
    className,
  )
}
