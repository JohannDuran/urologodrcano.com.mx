import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WhatsAppFab } from '@/components/WhatsAppFab'
import { initPointerFx } from '@/lib/pointer-fx'

/** Al cambiar de ruta: sube al inicio, o baja al ancla (#id) si la URL la trae. */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Espera a que la página nueva se pinte antes de buscar el ancla
      const t = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => window.clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export function Layout() {
  useEffect(() => initPointerFx(), [])

  return (
    <>
      <ScrollManager />
      <Header />
      <Outlet />
      <Footer />
      <WhatsAppFab />
    </>
  )
}
