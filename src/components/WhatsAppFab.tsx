import { MessageCircle, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useConsulta } from '@/components/ConsultaProvider'
import { FOOTER } from '@/data/site'

/** Botón flotante de WhatsApp: abre el formulario de consulta, que arma el mensaje. */
export function WhatsAppFab() {
  const [bubble, setBubble] = useState(false)
  const consulta = useConsulta()

  useEffect(() => {
    const show = window.setTimeout(() => setBubble(true), 4500)
    return () => window.clearTimeout(show)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {bubble && (
        <div
          role="status"
          className="wa-bubble reveal is-in relative max-w-[15rem] rounded-2xl rounded-br-md bg-white py-3 pl-4 pr-9 text-sm text-ink shadow-soft ring-1 ring-brand-100"
          style={{ '--y': '10px' } as React.CSSProperties}
        >
          {FOOTER.fab}
          <button
            type="button"
            aria-label="Cerrar mensaje"
            onClick={() => setBubble(false)}
            className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full text-ink-soft hover:bg-brand-50"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}

      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setBubble(false)
          consulta?.open()
        }}
        aria-label="Escribir por WhatsApp"
        className="relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] transition hover:scale-105 active:scale-95"
      >
        <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" />
        <MessageCircle className="relative size-7" />
      </button>
    </div>
  )
}
