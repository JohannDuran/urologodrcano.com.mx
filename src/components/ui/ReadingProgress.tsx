import { motion, useScroll, useSpring } from 'motion/react'

/** Barra de progreso de lectura bajo el encabezado. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[55] h-1 origin-left bg-gradient-to-r from-brand-400 via-brand-500 to-indigo-500"
    />
  )
}
