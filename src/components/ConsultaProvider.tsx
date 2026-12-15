import { createContext, lazy, Suspense, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

const ConsultaModal = lazy(() => import('@/components/ConsultaModal'))

type Ctx = { open: () => void }
const ConsultaContext = createContext<Ctx | null>(null)

/** Permite abrir el formulario de consulta desde cualquier botón de "Agendar". */
export function ConsultaProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const open = useCallback(() => setOpen(true), [])
  const value = useMemo(() => ({ open }), [open])

  return (
    <ConsultaContext.Provider value={value}>
      {children}
      {isOpen && (
        <Suspense fallback={null}>
          <ConsultaModal onClose={() => setOpen(false)} />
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
