import { createContext, lazy, Suspense, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

const ConsultaModal = lazy(() => import('@/components/ConsultaModal'))

type Ctx = {
  /** Abre el formulario; `about` es el tema que veía la persona (p. ej. un procedimiento) y se agrega al mensaje. */
  open: (about?: string) => void
}
const ConsultaContext = createContext<Ctx | null>(null)

/** Permite abrir el formulario de consulta desde cualquier botón de "Agendar". */
export function ConsultaProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const [about, setAbout] = useState<string>()
  const open = useCallback((topic?: string) => {
    setAbout(topic)
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])
  const value = useMemo(() => ({ open }), [open])

  return (
    <ConsultaContext.Provider value={value}>
      {children}
      {isOpen && (
        <Suspense fallback={null}>
          <ConsultaModal about={about} onClose={close} />
        </Suspense>
      )}
    </ConsultaContext.Provider>
  )
}

/** Devuelve `null` fuera del proveedor (el botón vuelve a abrir WhatsApp directo). */
// eslint-disable-next-line react-refresh/only-export-components
export function useConsulta() {
  return useContext(ConsultaContext)
}
