import { MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { whatsappLink } from '@/data/site'
import { useConsulta } from '@/components/ConsultaProvider'

type CtaProps = {
  children: ReactNode
  /** Mensaje directo a WhatsApp, sin formulario. Solo para urgencias o ayuda inmediata. */
  message?: string
  /** Tema que se agrega al formulario de consulta (p. ej. el procedimiento). */
  about?: string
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

/** Botón de contacto: abre el formulario de consulta, o WhatsApp directo si trae `message`. */
export function WhatsAppButton({
  children,
  message,
  about,
  variant = 'primary',
  size = 'md',
  className,
  icon = true,
}: CtaProps) {
  const consulta = useConsulta()
  const classes = cn(
    'group inline-flex items-center justify-center gap-2.5 rounded-2xl font-display font-medium transition duration-200',
    size === 'lg' && variant !== 'ghost' && 'magnet shine',
    size === 'md' ? 'px-5 py-3 text-[15px]' : 'px-7 py-4 text-base',
    variants[variant],
    className,
  )
  const content = (
    <>
      {icon && <MessageCircle className="size-5 transition-transform group-hover:scale-110" aria-hidden />}
      {children}
    </>
  )
  const magnet = size === 'lg' && variant !== 'ghost' ? '' : undefined

  // Sin mensaje propio: abre el formulario de consulta (que arma el mensaje de WhatsApp)
  if (!message && consulta) {
    return (
      <button type="button" data-magnet={magnet} aria-haspopup="dialog" onClick={() => consulta.open(about)} className={classes}>
        {content}
      </button>
    )
  }

  return (
    <a
      href={whatsappLink(message ?? 'Hola Dr. Cano, me gustaría agendar una cita.')}
      data-magnet={magnet}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      {content}
    </a>
  )
}
