import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { SITE_URL } from '@/data/routes'

/**
 * URL oficial (canonical y og:url) de la página abierta.
 * No va fija en index.html: ese archivo se sirve en todas las rutas y las marcaría como copias del inicio.
 */
export function Canonical() {
  const { pathname } = useLocation()

  useEffect(() => {
    const href = SITE_URL + (pathname.replace(/\/+$/, '') || '/')

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.append(link)
    }
    link.href = href
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', href)
  }, [pathname])

  return null
}
