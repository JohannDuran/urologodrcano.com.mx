import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { BackButton } from '@/components/BackButton'
import { Canonical } from '@/components/Canonical'
import { ConsultaProvider } from '@/components/ConsultaProvider'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WhatsAppFab } from '@/components/WhatsAppFab'
import { initPointerFx } from '@/lib/pointer-fx'
import { scrollToElement } from '@/lib/scroll'

/** Al cambiar de ruta: sube al inicio, o baja al ancla (#id) si la URL la trae. */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Espera a que la página nueva se pinte antes de buscar el ancla
      const t = window.setTimeout(() => {
        const el = document.getElementById(id)
        if (el) scrollToElement(el)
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
    <ConsultaProvider>
      <ScrollManager />
      <Canonical />
      <Header />
      <Outlet />
      <Footer />
      <BackButton />
      <WhatsAppFab />
    </ConsultaProvider>
  )
}
