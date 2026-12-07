import { MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { whatsappLink } from '@/data/site'

type CtaProps = {
  children: ReactNode
  message?: string
  variant?: 'primary' | 'light' | 'ghost'
  size?: 'md' | 'lg'
  className?: string
  icon?: boolean
}

const variants = {
  primary:
    'bg-brand-500 text-white shadow-glow hover:bg-brand-600 hover:-translate-y-0.5 active:translate-y-0',
  light: 'bg-white text-brand-700 shadow-soft hover:bg-brand-50 hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-white/60 text-brand-700 ring-1 ring-brand-200 backdrop-blur hover:bg-white hover:ring-brand-300',
}

/** Botón que abre WhatsApp (todos los CTA del sitio original apuntan ahí). */
export function WhatsAppButton({
  children,
  message = 'Hola Dr. Cano, me gustaría agendar una cita.',
  variant = 'primary',
  size = 'md',
  className,
  icon = true,
}: CtaProps) {
  return (
    <a
      href={whatsappLink(message)}
      data-magnet={size === 'lg' && variant !== 'ghost' ? '' : undefined}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 rounded-2xl font-display font-medium transition duration-200',
        size === 'lg' && variant !== 'ghost' && 'magnet shine',
        size === 'md' ? 'px-5 py-3 text-[15px]' : 'px-7 py-4 text-base',
        variants[variant],
        className,
      )}
    >
      {icon && <MessageCircle className="size-5 transition-transform group-hover:scale-110" aria-hidden />}
      {children}
    </a>
  )
}
