import { useState, type ImgHTMLAttributes } from 'react'

type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  /** Ruta local (public/images). */
  src: string
  /** URL del sitio original: se usa si el archivo local aún no existe. */
  fallback?: string
}

/**
 * Imagen con respaldo. Si el archivo local no está en `public/images`
 * (todavía no corriste `pnpm assets`), carga la imagen original del sitio.
 */
export function Img({ src, fallback, alt, loading = 'lazy', decoding = 'async', ...rest }: ImgProps) {
  const [current, setCurrent] = useState(src)

  return (
    <img
      {...rest}
      src={current}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={() => {
        if (fallback && current !== fallback) setCurrent(fallback)
      }}
    />
  )
}
