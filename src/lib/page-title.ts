import { useEffect } from 'react'

/** Pone el título de la pestaña mientras la página está abierta. */
export function usePageTitle(title: string) {
  useEffect(() => {
    const prev = document.title
    document.title = title
    return () => {
      document.title = prev
    }
  }, [title])
}
