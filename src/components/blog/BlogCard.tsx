import { motion } from 'motion/react'
import { BlogCardBody } from '@/components/blog/BlogCardBody'
import { blogCardClass, type BlogCardProps } from '@/components/blog/card-class'

/** Versión animada (layout + salida) para el filtro del blog. */
export function BlogCard({ post, featured, className }: BlogCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={blogCardClass({ featured, className })}
    >
      <BlogCardBody post={post} featured={featured} />
    </motion.article>
  )
}
